"use client";
import { Suspense, useState, useEffect, useCallback, useRef, ReactNode, MouseEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Product, Category } from "@/types";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ToastProvider";
import { useSettings } from "@/context/SettingsContext";
import { useWishlist } from "@/context/WishlistContext";
import { ShoppingCart, Heart, Search, Flame, Check } from "lucide-react";

const API = "https://ecommerce.routemisr.com/api/v1";

/* ── useInView ── */
function useInView(threshold=0.12):[React.RefObject<HTMLDivElement|null>,boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e])=>{ if(e.isIntersecting){setVisible(true);obs.disconnect();} },{threshold});
    if(ref.current) obs.observe(ref.current);
    return ()=>obs.disconnect();
  },[threshold]);
  return [ref,visible];
}

/* ── Reveal wrapper ── */
function Reveal({children,delay=0,from="bottom"}:{children:ReactNode;delay?:number;from?:"bottom"|"left"|"right"}) {
  const [ref,visible] = useInView();
  const map = { bottom:"translateY(36px)", left:"translateX(-36px)", right:"translateX(36px)" };
  return (
    <div ref={ref} style={{
      opacity: visible?1:0,
      transform: visible?"none":map[from],
      transition:`opacity 0.65s ease ${delay}ms, transform 0.65s cubic-bezier(.22,1,.36,1) ${delay}ms`
    }}>{children}</div>
  );
}

/* ── Magnetic btn ── */
function MagBtn({children,className,onClick,disabled,style}:{children:ReactNode;className?:string;onClick?:(e:MouseEvent<HTMLButtonElement>)=>void;disabled?:boolean;style?:React.CSSProperties}) {
  const r = useRef<HTMLButtonElement>(null);
  const move=(e:MouseEvent<HTMLButtonElement>)=>{
    if(!r.current)return;
    const b=r.current.getBoundingClientRect();
    r.current.style.transform=`translate(${((e.clientX-b.left)/b.width-0.5)*8}px,${((e.clientY-b.top)/b.height-0.5)*8}px) scale(1.03)`;
  };
  const leave=()=>{ if(r.current) r.current.style.transform="translate(0,0) scale(1)"; };
  return <button ref={r} className={className} onClick={onClick} disabled={disabled} style={{transition:"transform 0.3s cubic-bezier(.22,1,.36,1)",...style}} onMouseMove={move} onMouseLeave={leave}>{children}</button>;
}

/* ── Skeleton ── */
function Skel({w="100%",h=16,r=10}:{w?:string|number;h?:number;r?:number}) {
  return <div style={{width:w,height:h,borderRadius:r,background:"linear-gradient(90deg,#f3e9eb 25%,#faf5f6 50%,#f3e9eb 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}} />;
}

/* ── Decorative blob ── */
function Blob({style}:{style?:React.CSSProperties}) {
  return <div style={{borderRadius:"60% 40% 30% 70% / 60% 30% 70% 40%",animation:"borderDance 8s ease-in-out infinite",...style}} />;
}

/* ── Product Card ── */
function ProductCard({product,delay=0}:{product:Product;delay?:number}) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { t, lang } = useSettings();
  const { has, toggle } = useWishlist();
  const [adding,setAdding]=useState(false);
  const [added,setAdded]=useState(false);
  const [ripple,setRipple]=useState<{x:number;y:number}|null>(null);

  async function handleAdd(e:MouseEvent<HTMLButtonElement>) {
    const rect=e.currentTarget.getBoundingClientRect();
    setRipple({x:e.clientX-rect.left,y:e.clientY-rect.top});
    setTimeout(()=>setRipple(null),700);
    const tok=typeof window!=="undefined"?localStorage.getItem("token"):null;
    if(!tok){showToast(t("Please sign in first"),"warn");return;}
    setAdding(true);
    const ok=await addToCart(product._id);
    if(ok){showToast(t("Added to cart"));setAdded(true);setTimeout(()=>setAdded(false),2200);}
    else showToast(t("Failed to add"),"error");
    setAdding(false);
  }

  const pad=product.priceAfterDiscount??0;
  const hasDisc=pad>0&&pad<product.price;
  const disc=hasDisc?Math.round(((product.price-pad)/product.price)*100):null;
  const stars=Math.round(product.ratingsAverage||0);
  const liked=has(product._id);

  return (
    <Reveal delay={delay}>
      <div className="pcard">
        <div className="pcard-top">
          <img src={product.imageCover} alt={product.title} className="pcard-img" loading="lazy" />
          <div className="pcard-top-overlay"/>
          <div className="pcard-badges">
            {disc && <span className="pbadge red">-{disc}%</span>}
            {product.ratingsQuantity>100 && <span className="pbadge gold"><Flame size={13}/> {t("Popular")}</span>}
          </div>
          <button aria-label={t("Wishlist")} className={`heart-btn ${liked?"liked":""}`} onClick={()=>{toggle(product);showToast(liked?t("Removed from wishlist"):t("Added to wishlist"),liked?"info":"success");}}>
            <Heart size={16} fill={liked?"currentColor":"none"}/>
          </button>
          <div className="pcard-hover-bar">
            <MagBtn className={`quick-add ${added?"done":""}`} onClick={handleAdd} disabled={adding}>
              {adding?<span className="spinner-white"/>:added?t("Added"):t("Quick Add")}
            </MagBtn>
          </div>
        </div>
        <div className="pcard-body">
          <span className="pcard-cat">{product.category?.name}</span>
          <h3 className="pcard-title">{product.title}</h3>
          <div className="pcard-stars">
            {Array.from({length:5}).map((_,i)=>(
              <span key={i} style={{color:i<stars?"#5a1224":"#e6d3d7",fontSize:"0.78rem",transition:`color 0.2s ${i*50}ms`}}>★</span>
            ))}
            <span className="pcard-rating-val">{product.ratingsAverage?.toFixed(1)}</span>
            <span className="pcard-rating-cnt">({product.ratingsQuantity})</span>
          </div>
          <div className="pcard-foot">
            <div>
              <div className="pcard-price">{hasDisc?product.priceAfterDiscount!:product.price}<span style={{fontSize:"0.68rem",fontWeight:600,marginInlineStart:3}}>{lang==="ar"?"ج.م":"EGP"}</span></div>
              {hasDisc&&<div className="pcard-old">{product.price} {lang==="ar"?"ج.م":"EGP"}</div>}
            </div>
            <MagBtn className={`cart-btn ${added?"done":""}`} onClick={handleAdd} disabled={adding} aria-label="Add to cart" style={{position:"relative",overflow:"hidden"}}>
              {ripple&&<span className="btn-ripple" style={{left:ripple.x,top:ripple.y}}/>}
              {adding?<span className="spinner-white"/>:added?<Check size={16}/>:<ShoppingCart size={16}/>}
            </MagBtn>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Main page ── */
function CatalogInner() {
  const { t } = useSettings();
  const searchParams = useSearchParams();
  const [products,setProducts]=useState<Product[]>([]);
  const [categories,setCategories]=useState<Category[]>([]);
  const [loading,setLoading]=useState(true);
  const [catLoading,setCatLoading]=useState(true);
  const [activeCategory,setActiveCategory]=useState("all");
  const [activeBrand,setActiveBrand]=useState("all");
  const [search,setSearch]=useState("");
  const [sort,setSort]=useState("-ratingsAverage");
  const [page,setPage]=useState(1);
  const [totalPages,setTotalPages]=useState(1);

  useEffect(() => {
    const cat = searchParams.get("category") || "all";
    const brand = searchParams.get("brand") || "all";
    setActiveCategory(cat);
    setActiveBrand(brand);
  }, [searchParams]);

  useEffect(()=>{
    fetch(`${API}/categories`).then(r=>r.json()).then(d=>{setCategories(d.data??[]);setCatLoading(false);}).catch(()=>setCatLoading(false));
  },[]);

  const fetchProducts = useCallback(()=>{
    setLoading(true);
    const c=activeCategory!=="all"?`&category=${activeCategory}`:"";
    const b=activeBrand!=="all"?`&brand=${activeBrand}`:"";
    const s=search?`&keyword=${search}`:"";
    fetch(`${API}/products?limit=12&page=${page}&sort=${sort}${c}${b}${s}`)
      .then(r=>r.json()).then(d=>{ setProducts(d.data??[]); setTotalPages(d.metadata?.numberOfPages??1); setLoading(false); })
      .catch(()=>setLoading(false));
  },[activeCategory,activeBrand,page,sort,search]);

  useEffect(()=>{ fetchProducts(); },[fetchProducts]);
  useEffect(()=>{ setPage(1); },[activeCategory,activeBrand,search,sort]);

  const filtered=products.filter(p=>p.price>0);

  return (
    <>
      {/* ── PRODUCTS ── */}
      <div className="section" id="shop">
        {/* Categories */}
        <Reveal>
          <div className="section-head">
            <div className="section-title"><span className="title-line"/>{t("Shop by Category")}</div>
          </div>
        </Reveal>
        <div className="cats-row">
          <button className={`cat-chip ${activeCategory==="all"?"active":""}`} onClick={()=>{setActiveCategory("all"); setActiveBrand("all");}}>{t("All")}</button>
          {catLoading ? Array(7).fill(0).map((_,i)=><div className="cat-skel" key={i}/>) :
            categories.map(c=>(
              <button key={c._id} className={`cat-chip ${activeCategory===c._id?"active":""}`} onClick={()=>{setActiveCategory(c._id); setActiveBrand("all");}}>{c.name}</button>
            ))}
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <div className="search-bar">
            <span className="search-icon"><Search size={16}/></span>
            <input placeholder={t("Search products…")} value={search} onChange={e=>setSearch(e.target.value)}/>
          </div>
          <span className="results-note">{t("Showing")} <b>{filtered.length}</b> {t("products")}</span>
          <select className="sort-sel" value={sort} onChange={e=>setSort(e.target.value)}>
            <option value="-ratingsAverage">{t("Top rated")}</option>
            <option value="-sold">{t("Best selling")}</option>
            <option value="price">{t("Price: low to high")}</option>
            <option value="-price">{t("Price: high to low")}</option>
            <option value="-createdAt">{t("Newest")}</option>
          </select>
        </div>

        {/* Grid */}
        <div className="pgrid">
          {loading
            ? Array(12).fill(0).map((_,i)=>(
                <div className="skel-card" key={i}>
                  <div className="skel-img"/>
                  <div className="skel-b"><Skel h={10} w="48%"/><Skel h={14}/><Skel h={11} w="60%"/><Skel h={38} r={12}/></div>
                </div>
              ))
            : filtered.length===0
            ? <div className="empty"><Search size={44} style={{margin:"0 auto 14px",display:"block",opacity:.4}}/><p>{t("No results for")} "<b>{search}</b>"</p></div>
            : filtered.map((p,i)=><ProductCard key={p._id} product={p} delay={(i%12)*50}/>)
          }
        </div>

        {/* Pagination */}
        {!loading && totalPages>1 && (
          <div className="pager">
            <button className="pg-btn" onClick={()=>setPage(p=>p-1)} disabled={page===1}>‹</button>
            {Array.from({length:totalPages},(_,i)=>i+1)
              .filter(p=>p===1||p===totalPages||Math.abs(p-page)<=2)
              .reduce<(number|string)[]>((acc,p,i,arr)=>{ if(i>0&&(arr[i-1] as number)!==p-1) acc.push("..."); acc.push(p); return acc; },[])
              .map((p,i)=>p==="..."
                ? <span key={`d${i}`} style={{color:"var(--muted)",padding:"0 4px"}}>…</span>
                : <button key={p} className={`pg-btn ${page===p?"active":""}`} onClick={()=>setPage(p as number)}>{p}</button>
              )}
            <button className="pg-btn" onClick={()=>setPage(p=>p+1)} disabled={page===totalPages}>›</button>
          </div>
        )}
      </div>
    </>
  );
}

export default function Catalog() {
  return (
    <Suspense fallback={null}>
      <CatalogInner />
    </Suspense>
  );
}
