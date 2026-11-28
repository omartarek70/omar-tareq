"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ToastProvider";
import { useSettings } from "@/context/SettingsContext";
import { Order } from "@/types";
import Link from "next/link";
import { Banknote, CreditCard, Lock, Package, ChevronDown, MapPin, RotateCcw, Receipt } from "lucide-react";
const API = "https://ecommerce.routemisr.com/api/v1";

export default function OrdersPage() {
  const { token,user,isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { t, lang } = useSettings();
  const cur = lang === "ar" ? "ج.م" : "EGP";
  const [orders,setOrders]=useState<Order[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError] = useState<string|null>(null);
  const [openId,setOpenId]=useState<string|null>(null);
  const [reordering,setReordering]=useState<string|null>(null);

  useEffect(()=>{
    if(!isAuthenticated || !user || !token) {
      setLoading(false);
      return;
    }

    const url = `${API}/orders/user/${user._id}`;

    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (res)=>{
        if(!res.ok) throw new Error(`Orders API status ${res.status}`);
        const data = await res.json();

        let list = [] as any;
        if (Array.isArray(data)) list = data;
        else if (Array.isArray(data.data)) list = data.data;
        else if (Array.isArray(data.orders)) list = data.orders;

        if (!Array.isArray(list)) throw new Error("Unsupported orders response format");

        setOrders(list);
      })
      .catch((err)=>{
        console.error("Failed to load orders", err);
        setError(t("An error occurred while loading orders. Please refresh."));
        setOrders([]);
      })
      .finally(()=>setLoading(false));
  },[isAuthenticated,user,token]);

  async function reorder(ord: Order) {
    setReordering(ord._id);
    for (const item of ord.cartItems ?? []) {
      const id = typeof item.product === "object" ? item.product?._id : null;
      if (!id) continue;
      for (let i = 0; i < (item.count || 1); i++) await addToCart(id);
    }
    setReordering(null);
    showToast(t("Added to cart"));
  }

  if(!isAuthenticated) return (
    <div className="gate">
      <Lock size={52} strokeWidth={1.4}/>
      <h2 className="gate-title">{t("Login to view orders")}</h2>
      <Link href="/login" className="btn-primary" style={{width:"auto",padding:"12px 32px",textDecoration:"none",display:"inline-flex",borderRadius:14}}>{t("Sign In")}</Link>
    </div>
  );

  const fmtDate = (d: string) => new Date(d).toLocaleDateString(lang==="ar"?"ar-EG":"en-US",{year:"numeric",month:"long",day:"numeric"});

  return (
    <>
      <style>{`
        .orders-page{max-width:900px;margin:0 auto;padding:52px 52px 80px;}
        .orders-h1{font-family:var(--font-display);font-size:2.4rem;font-weight:700;font-style:italic;margin-bottom:36px;color:var(--text);}
        .order-card{background:var(--white);border:1.5px solid var(--border);border-radius:22px;padding:26px;margin-bottom:18px;box-shadow:var(--shadow-sm);animation:fadeUp 0.4s ease both;transition:box-shadow 0.25s;}
        .order-card:hover{box-shadow:var(--shadow-md);}
        .ord-top{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:18px;}
        .ord-id{font-family:var(--font-display);font-weight:700;font-size:1rem;color:var(--text);}
        .ord-date{color:var(--muted);font-size:0.8rem;margin-top:2px;font-weight:500;}
        .stat-bdg{padding:5px 14px;border-radius:20px;font-size:0.76rem;font-weight:800;letter-spacing:0.03em;}
        .stat-paid{background:var(--g100);border:1.5px solid var(--g200);color:var(--g700);}
        .stat-unpaid{background:#fef3c7;border:1.5px solid #fde68a;color:#b45309;}
        .stat-deliv{background:#dbeafe;border:1.5px solid #bfdbfe;color:#1d4ed8;}
        .stat-pending{background:var(--bg2);border:1.5px solid var(--border);color:var(--text2);}
        .ord-imgs{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;}
        .ord-imgs::-webkit-scrollbar{display:none;}
        .ord-img-box{width:58px;height:58px;background:var(--bg2);border-radius:12px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;border:1.5px solid var(--border);}
        .ord-img-box img{max-width:48px;max-height:48px;object-fit:contain;}
        .ord-bot{display:flex;align-items:center;justify-content:space-between;margin-top:18px;padding-top:18px;border-top:1.5px solid var(--border);flex-wrap:wrap;gap:10px;}
        .ord-total{font-family:var(--font-display);font-weight:700;font-size:1.15rem;color:var(--g700);}
        .ord-meta{color:var(--muted);font-size:0.82rem;font-weight:600;display:flex;align-items:center;gap:6px;}
        .ord-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
        .ord-link{background:none;border:none;color:var(--g600);font-family:var(--font-body);font-size:0.83rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;padding:6px 2px;}
        .ord-link:hover{color:var(--g700);text-decoration:underline;}
        .ord-link:disabled{opacity:.5;cursor:wait;}
        .ord-details{margin-top:16px;border-top:1.5px dashed var(--border);padding-top:18px;display:grid;grid-template-columns:1fr 1fr;gap:18px;animation:fadeUp .3s ease both;}
        .det-h{font-size:0.72rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:8px;display:flex;align-items:center;gap:6px;}
        .det-v{font-size:0.9rem;font-weight:600;color:var(--text2);line-height:1.7;}
        .det-items{grid-column:1/-1;display:flex;flex-direction:column;gap:8px;}
        .det-item{display:flex;justify-content:space-between;gap:12px;font-size:0.87rem;color:var(--text2);font-weight:600;}
        .skel-ord{background:var(--white);border:1.5px solid var(--border);border-radius:22px;padding:26px;margin-bottom:18px;box-shadow:var(--shadow-sm);}
        .skel-l{background:linear-gradient(90deg,#f3e9eb 25%,#faf5f6 50%,#f3e9eb 75%);background-size:200% 100%;animation:shimmer 1.5s infinite;border-radius:8px;}
        @media(max-width:600px){.orders-page{padding:28px 18px 60px;}.ord-details{grid-template-columns:1fr;}}
      `}</style>

      <div className="orders-page">
        <h1 className="orders-h1">{t("My Orders")}</h1>
        {error && (
          <div style={{ marginBottom: 20, color: "#b91c1c", fontWeight: 700 }}>
            {error}
          </div>
        )}
        {loading ? Array(3).fill(0).map((_,i)=>(
          <div className="skel-ord" key={i}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:18}}>
              <div className="skel-l" style={{width:160,height:18}}/>
              <div className="skel-l" style={{width:80,height:18}}/>
            </div>
            <div style={{display:"flex",gap:10}}>
              {[1,2,3].map(j=><div key={j} className="skel-l" style={{width:58,height:58,borderRadius:12,flexShrink:0}}/>)}
            </div>
          </div>
        )) : orders.length===0 ? (
          <div className="gate" style={{minHeight:"auto",padding:"70px 20px"}}>
            <Package size={56} strokeWidth={1.3}/>
            <h2 className="gate-title">{t("No orders yet")}</h2>
            <p style={{color:"var(--muted)",marginBottom:8}}>{t("Start shopping to see your orders here.")}</p>
            <Link href="/" className="btn-primary" style={{width:"auto",padding:"12px 28px",textDecoration:"none",display:"inline-flex",borderRadius:14}}>{t("Shop Now →")}</Link>
          </div>
        ) : orders.map((ord,i)=>(
          <div className="order-card" key={ord._id} style={{animationDelay:`${i*80}ms`}}>
            <div className="ord-top">
              <div>
                <div className="ord-id">{t("Order")} <span dir="ltr">#{ord._id.slice(-8).toUpperCase()}</span></div>
                <div className="ord-date">{fmtDate(ord.createdAt)}</div>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                <span className={`stat-bdg ${ord.isPaid?"stat-paid":"stat-unpaid"}`}>{ord.isPaid?`✓ ${t("Paid")}`:`• ${t("Unpaid")}`}</span>
                <span className={`stat-bdg ${ord.isDelivered?"stat-deliv":"stat-pending"}`}>{ord.isDelivered?`✓ ${t("Delivered")}`:`• ${t("Pending")}`}</span>
              </div>
            </div>
            <div className="ord-imgs">
              {ord.cartItems?.map((item, k)=>{
                const product = item.product && typeof item.product === "object" ? item.product : null;
                const title = product?.title || "Product";
                const imageSrc = product?.imageCover || "/placeholder-58.png";
                return (
                  <div className="ord-img-box" key={item._id ?? k} title={title}>
                    <img src={imageSrc} alt={title}/>
                  </div>
                );
              })}
            </div>
            <div className="ord-bot">
              <div className="ord-total">{ord.totalOrderPrice} {cur}</div>
              <div className="ord-meta">
                {ord.paymentMethodType==="card"?<CreditCard size={14}/>:<Banknote size={14}/>}
                {ord.paymentMethodType==="card"?t("Card"):t("Cash")} · {ord.cartItems?.length??0} {t("items")}
              </div>
            </div>
            <div className="ord-actions">
              <button className="ord-link" onClick={()=>setOpenId(openId===ord._id?null:ord._id)}>
                <Receipt size={14}/>{openId===ord._id?t("Hide details"):t("Order details")}
                <ChevronDown size={14} style={{transform:openId===ord._id?"rotate(180deg)":"none",transition:"transform .25s"}}/>
              </button>
              <button className="ord-link" onClick={()=>reorder(ord)} disabled={reordering===ord._id}>
                <RotateCcw size={14}/>{reordering===ord._id?t("Adding…"):t("Order again")}
              </button>
            </div>
            {openId===ord._id && (
              <div className="ord-details">
                <div>
                  <div className="det-h"><MapPin size={13}/>{t("Shipping Address")}</div>
                  <div className="det-v">
                    {ord.shippingAddress?.details}<br/>
                    {ord.shippingAddress?.city}<br/>
                    <span dir="ltr">{ord.shippingAddress?.phone}</span>
                  </div>
                </div>
                <div>
                  <div className="det-h"><CreditCard size={13}/>{t("Payment method")}</div>
                  <div className="det-v">
                    {ord.paymentMethodType==="card"?t("Credit / Debit Card"):t("Cash on Delivery")}<br/>
                    {ord.isPaid?t("Paid"):t("Unpaid")}
                  </div>
                </div>
                <div className="det-items">
                  <div className="det-h"><Package size={13}/>{t("Products")}</div>
                  {ord.cartItems?.map((item, k)=>{
                    const product = item.product && typeof item.product === "object" ? item.product : null;
                    return (
                      <div className="det-item" key={item._id ?? k}>
                        <span>{product?.title || "Product"} ×{item.count}</span>
                        <span style={{whiteSpace:"nowrap"}}>{(item.price||0)*(item.count||1)} {cur}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
