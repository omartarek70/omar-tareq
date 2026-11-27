"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Lang = "en" | "ar";
type Theme = "light" | "dark";

const ar: Record<string, string> = {
  "Home":"الرئيسية","Products":"المنتجات","Categories":"الأقسام","Brands":"الماركات","Sign In":"تسجيل الدخول","My Orders":"طلباتي","Logout":"تسجيل الخروج",
  "New arrivals every week":"وصل حديثًا كل أسبوع",
  "Everything you need,":"كل ما تحتاجه،","delivered":"يوصلك","fast.":"بسرعة.",
  "Shop electronics, fashion, home and more from trusted brands, with fast delivery and easy returns.":"تسوّق الإلكترونيات والأزياء والمنزل والمزيد من ماركات موثوقة، مع توصيل سريع وإرجاع سهل.",
  "Shop now":"تسوّق الآن","Browse categories":"تصفّح الأقسام",
  "Avg rating":"متوسط التقييم","Delivery":"التوصيل","30 min":"٣٠ دقيقة",
  "Fast delivery":"توصيل سريع","Same-day in your city":"في نفس اليوم داخل مدينتك",
  "Secure checkout":"دفع آمن","Your payment stays safe":"بياناتك في أمان",
  "Easy returns":"إرجاع سهل","14 days, no questions":"١٤ يومًا بدون أسئلة",
  "Friendly support":"دعم ودود","Here when you need us":"معاك وقت ما تحتاج",
  "Shop by Category":"تسوّق حسب القسم","All":"الكل","Search products…":"ابحث عن منتج…","Showing":"عرض","products":"منتج",
  "Top rated":"الأعلى تقييمًا","Best selling":"الأكثر مبيعًا","Price: low to high":"السعر: من الأقل للأعلى","Price: high to low":"السعر: من الأعلى للأقل","Newest":"الأحدث",
  "Quick Add":"أضف للسلة","Added":"تمت الإضافة","Popular":"رائج","Added to cart":"تمت الإضافة للسلة","Please sign in first":"سجّل دخولك أولًا","Failed to add":"فشلت الإضافة","No results for":"لا نتائج لـ",
  "Our Products":"منتجاتنا","Our Brands":"ماركاتنا",
  "Login to see your cart":"سجّل دخولك لرؤية السلة","Login to checkout":"سجّل دخولك لإتمام الشراء",
  "Your Cart":"سلتك","items":"منتجات","Clear All":"مسح الكل","Your cart is empty":"سلتك فاضية","Add some products to get started!":"أضف بعض المنتجات للبدء!","Browse Products":"تصفّح المنتجات",
  "each":"للقطعة","Order Summary":"ملخص الطلب","Subtotal":"المجموع الفرعي","Discount":"الخصم","Shipping":"الشحن","Free":"مجاني","Tax (14%)":"الضريبة (١٤٪)","Total":"الإجمالي","Proceed to Checkout":"إتمام الشراء","Continue Shopping":"متابعة التسوق","Free delivery on all orders!":"توصيل مجاني لكل الطلبات!",
  "Welcome back":"أهلًا بعودتك","Sign in to continue shopping":"سجّل دخولك لمتابعة التسوق","Email":"البريد الإلكتروني","Password":"كلمة المرور","Forgot?":"نسيتها؟","Signing in…":"جارٍ الدخول…","demo account":"حساب تجريبي","Don't have an account?":"ماعندكش حساب؟","Create one":"أنشئ حسابًا",
  "Your style, delivered. Premium picks from trusted brands.":"أسلوبك يوصلك. اختيارات مميزة من ماركات موثوقة.",
  "Dark mode":"الوضع الداكن","Light mode":"الوضع الفاتح","Language":"اللغة",
};
const Ctx = createContext<{lang:Lang;theme:Theme;t:(s:string)=>string;toggleLang:()=>void;toggleTheme:()=>void}>({lang:"en",theme:"light",t:s=>s,toggleLang:()=>{},toggleTheme:()=>{}});

export function SettingsProvider({children}:{children:ReactNode}) {
  const [lang,setLang]=useState<Lang>("en");
  const [theme,setTheme]=useState<Theme>("light");
  useEffect(()=>{
    const l=localStorage.getItem("lang") as Lang|null, th=localStorage.getItem("theme") as Theme|null;
    if(l==="ar"||l==="en") setLang(l);
    if(th==="dark"||th==="light") setTheme(th);
  },[]);
  useEffect(()=>{
    const h=document.documentElement;
    h.lang=lang; h.dir=lang==="ar"?"rtl":"ltr"; h.dataset.theme=theme;
    localStorage.setItem("lang",lang); localStorage.setItem("theme",theme);
  },[lang,theme]);
  const t=(s:string)=>lang==="ar"?(ar[s]??s):s;
  return <Ctx.Provider value={{lang,theme,t,toggleLang:()=>setLang(l=>l==="en"?"ar":"en"),toggleTheme:()=>setTheme(x=>x==="light"?"dark":"light")}}>{children}</Ctx.Provider>;
}
export const useSettings=()=>useContext(Ctx);
