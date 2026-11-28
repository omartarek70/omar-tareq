"use client";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ToastProvider";
import { useSettings } from "@/context/SettingsContext";
import { Heart, ShoppingCart, X, Star } from "lucide-react";

export default function WishlistPage() {
  const { items, remove, count } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { t, lang } = useSettings();
  const cur = lang === "ar" ? "ج.م" : "EGP";

  async function moveToCart(id: string) {
    const tok = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!tok) { showToast(t("Please sign in first"), "warn"); return; }
    const ok = await addToCart(id);
    if (ok) { showToast(t("Added to cart")); remove(id); }
    else showToast(t("Failed to add"), "error");
  }

  return (
    <>
      <style>{`
        .wl-page{max-width:1100px;margin:0 auto;padding:52px 52px 80px;min-height:60vh;}
        .wl-head{display:flex;align-items:center;gap:14px;margin-bottom:32px;flex-wrap:wrap;}
        .wl-h1{font-family:var(--font-display);font-size:2.4rem;font-weight:700;font-style:italic;color:var(--text);}
        .wl-badge{background:var(--g100);border:1.5px solid var(--g200);color:var(--g700);padding:6px 16px;border-radius:20px;font-size:0.85rem;font-weight:700;}
        .wl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px;}
        .wl-card{background:var(--white);border:1.5px solid var(--border);border-radius:20px;overflow:hidden;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;transition:box-shadow .25s,transform .25s;}
        .wl-card:hover{box-shadow:var(--shadow-md);transform:translateY(-3px);}
        .wl-img{height:170px;background:var(--bg2);display:flex;align-items:center;justify-content:center;position:relative;}
        .wl-img img{max-height:140px;max-width:80%;object-fit:contain;}
        .wl-x{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;background:var(--white);border:1.5px solid var(--border);color:var(--muted);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;}
        .wl-x:hover{color:var(--red);border-color:#fca5a5;}
        .wl-body{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1;}
        .wl-cat{font-size:0.7rem;font-weight:800;color:var(--g600);text-transform:uppercase;letter-spacing:.07em;}
        .wl-name{font-size:0.9rem;font-weight:700;color:var(--text);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-decoration:none;}
        .wl-name:hover{color:var(--g600);}
        .wl-rate{display:flex;align-items:center;gap:4px;color:#c9a227;font-size:0.78rem;font-weight:700;}
        .wl-rate span{color:var(--muted);font-weight:600;}
        .wl-price{font-family:var(--font-display);font-weight:700;font-size:1.1rem;color:var(--g700);margin-top:auto;}
        .wl-add{display:flex;align-items:center;justify-content:center;gap:8px;background:var(--g500);color:#fff;border:none;padding:11px;border-radius:12px;font-family:var(--font-body);font-weight:800;font-size:0.85rem;cursor:pointer;transition:all .25s;margin-top:10px;}
        .wl-add:hover{background:var(--g700);transform:translateY(-1px);}
        [dir="rtl"] .wl-x{right:auto;left:10px;}
        @media(max-width:600px){.wl-page{padding:28px 18px 60px;}.wl-h1{font-size:1.9rem;}.wl-grid{grid-template-columns:repeat(2,1fr);gap:12px;}.wl-img{height:130px;}.wl-img img{max-height:105px;}}
      `}</style>
      <div className="wl-page">
        <div className="wl-head">
          <h1 className="wl-h1">{t("Wishlist")}</h1>
          {count>0&&<span className="wl-badge">{count} {t("Saved items")}</span>}
        </div>
        {items.length===0 ? (
          <div className="gate" style={{minHeight:"auto",padding:"70px 20px"}}>
            <Heart size={56} strokeWidth={1.3}/>
            <h2 className="gate-title">{t("Your wishlist is empty")}</h2>
            <p style={{color:"var(--muted)",marginBottom:8}}>{t("Tap the heart on any product to save it here.")}</p>
            <Link href="/products" className="btn-primary" style={{width:"auto",padding:"12px 28px",textDecoration:"none",display:"inline-flex",borderRadius:14}}>{t("Browse Products")}</Link>
          </div>
        ) : (
          <div className="wl-grid">
            {items.map(p=>{
              const pad = p.priceAfterDiscount ?? 0;
              const price = pad>0 && pad<p.price ? pad : p.price;
              return (
                <div className="wl-card" key={p._id}>
                  <div className="wl-img">
                    <img src={p.imageCover} alt={p.title}/>
                    <button className="wl-x" aria-label={t("Remove")} onClick={()=>{remove(p._id);showToast(t("Removed from wishlist"),"info");}}><X size={14}/></button>
                  </div>
                  <div className="wl-body">
                    <span className="wl-cat">{p.category?.name}</span>
                    <Link href={`/products/${p._id}`} className="wl-name">{p.title}</Link>
                    <div className="wl-rate"><Star size={12} fill="currentColor"/>{p.ratingsAverage?.toFixed(1)} <span>({p.ratingsQuantity})</span></div>
                    <div className="wl-price">{price} {cur}</div>
                    <button className="wl-add" onClick={()=>moveToCart(p._id)}><ShoppingCart size={15}/>{t("Move to cart")}</button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
