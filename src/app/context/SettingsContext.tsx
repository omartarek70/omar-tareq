"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Lang = "en" | "ar";
type Theme = "light" | "dark";

const ar: Record<string, string> = {
  /* nav + shared */
  "Home":"الرئيسية","Products":"المنتجات","Categories":"الأقسام","Brands":"الماركات","Sign In":"تسجيل الدخول","My Orders":"طلباتي","Logout":"تسجيل الخروج","Wishlist":"المفضلة","Account":"الحساب","Menu":"القائمة","Shopping Cart":"سلة التسوق",
  /* home */
  "New arrivals every week":"وصل حديثًا كل أسبوع",
  "Everything you need,":"كل ما تحتاجه،","delivered":"يوصلك","fast.":"بسرعة.",
  "Shop electronics, fashion, home and more from trusted brands, with fast delivery and easy returns.":"تسوّق الإلكترونيات والأزياء والمنزل والمزيد من ماركات موثوقة، مع توصيل سريع وإرجاع سهل.",
  "Shop now":"تسوّق الآن","Browse categories":"تصفّح الأقسام",
  "Avg rating":"متوسط التقييم","Delivery":"التوصيل","30 min":"٣٠ دقيقة",
  "Fast delivery":"توصيل سريع","Same-day in your city":"في نفس اليوم داخل مدينتك",
  "Secure checkout":"دفع آمن","Your payment stays safe":"بياناتك في أمان",
  "Easy returns":"إرجاع سهل","14 days, no questions":"١٤ يومًا بدون أسئلة",
  "Friendly support":"دعم ودود","Here when you need us":"معاك وقت ما تحتاج",
  /* catalog */
  "Shop by Category":"تسوّق حسب القسم","All":"الكل","Search products…":"ابحث عن منتج…","Showing":"عرض","products":"منتج",
  "Top rated":"الأعلى تقييمًا","Best selling":"الأكثر مبيعًا","Price: low to high":"السعر: من الأقل للأعلى","Price: high to low":"السعر: من الأعلى للأقل","Newest":"الأحدث",
  "Quick Add":"أضف للسلة","Added":"تمت الإضافة","Popular":"رائج","Added to cart":"تمت الإضافة للسلة","Please sign in first":"سجّل دخولك أولًا","Failed to add":"فشلت الإضافة","No results for":"لا نتائج لـ",
  "Our Products":"منتجاتنا","Our Brands":"ماركاتنا",
  /* wishlist */
  "Added to wishlist":"تمت الإضافة للمفضلة","Removed from wishlist":"تمت الإزالة من المفضلة",
  "Saved items":"منتجات محفوظة","Your wishlist is empty":"قائمة المفضلة فاضية","Tap the heart on any product to save it here.":"دوس على القلب في أي منتج وهتلاقيه هنا.","Remove":"إزالة","Move to cart":"انقلها للسلة","Saved":"محفوظ",
  /* cart */
  "Login to see your cart":"سجّل دخولك لرؤية السلة","Login to checkout":"سجّل دخولك لإتمام الشراء",
  "Your Cart":"سلتك","items":"منتجات","Clear All":"مسح الكل","Your cart is empty":"سلتك فاضية","Add some products to get started!":"أضف بعض المنتجات للبدء!","Browse Products":"تصفّح المنتجات",
  "each":"للقطعة","Order Summary":"ملخص الطلب","Subtotal":"المجموع الفرعي","Discount":"الخصم","Shipping":"الشحن","Free":"مجاني","Tax (14%)":"الضريبة (١٤٪)","Total":"الإجمالي","Proceed to Checkout":"إتمام الشراء","Continue Shopping":"متابعة التسوق","Free delivery on all orders!":"توصيل مجاني لكل الطلبات!",
  "Cart cleared":"تم مسح السلة","Removed":"تمت الإزالة",
  /* login */
  "Welcome back":"أهلًا بعودتك","Sign in to continue shopping":"سجّل دخولك لمتابعة التسوق","Email":"البريد الإلكتروني","Password":"كلمة المرور","Forgot?":"نسيتها؟","Signing in…":"جارٍ الدخول…","Demo account":"حساب تجريبي","demo account":"حساب تجريبي","Don't have an account?":"ماعندكش حساب؟","Create one":"أنشئ حسابًا",
  "Your style, delivered. Premium picks from trusted brands.":"أسلوبك يوصلك. اختيارات مميزة من ماركات موثوقة.",
  "Email is required":"لازم تكتب الإيميل","Invalid email":"الإيميل مش صحيح","At least 6 characters":"٦ حروف على الأقل","Invalid credentials":"بيانات الدخول مش صحيحة","Network error":"مشكلة في الاتصال، جرّب تاني","Welcome":"أهلًا",
  /* register */
  "Create account":"إنشاء حساب","Start your shopping journey today":"ابدأ التسوق معانا النهاردة",
  "Join thousands of happy shoppers getting their favorites delivered daily.":"انضم لآلاف العملاء اللي بيستلموا طلباتهم كل يوم.",
  "Create your account":"اعمل حسابك","Browse products":"تصفّح المنتجات","Get it delivered fast":"استلم طلبك بسرعة",
  "Full Name":"الاسم بالكامل","Phone Number":"رقم الموبايل","Confirm Password":"تأكيد كلمة المرور",
  "Min 3 characters":"٣ حروف على الأقل","Valid email required":"اكتب إيميل صحيح","Min 6 characters":"٦ حروف على الأقل","Passwords don't match":"كلمتا المرور مش متطابقتين","Valid Egyptian phone required":"رقم موبايل مصري صحيح مطلوب",
  "Repeat":"أعد كتابتها","Min 6 chars":"٦ حروف على الأقل","Create Account →":"إنشاء الحساب ←","Creating…":"جارٍ الإنشاء…",
  "By signing up you agree to our":"بالتسجيل أنت موافق على","Terms":"الشروط","Privacy":"الخصوصية","and":"و",
  "Already have an account?":"عندك حساب بالفعل؟","Sign in →":"سجّل الدخول ←",
  "Account created! Sign in now":"تم إنشاء الحساب! سجّل دخولك الآن","Registration failed":"فشل إنشاء الحساب",
  /* checkout */
  "Checkout":"إتمام الشراء","Shipping Address":"عنوان الشحن","Street / Details":"الشارع / التفاصيل","City":"المدينة","Phone":"الموبايل",
  "Payment Method":"طريقة الدفع","Cash on Delivery":"الدفع عند الاستلام","Pay when you receive":"ادفع لما يوصلك","Credit / Debit Card":"بطاقة ائتمان / خصم","Secure online payment":"دفع إلكتروني آمن",
  "Place Order →":"تأكيد الطلب ←","Pay Online →":"الدفع أونلاين ←","Placing Order…":"جارٍ تنفيذ الطلب…","Back to cart":"رجوع للسلة",
  "Enter full address (min 10 chars)":"اكتب العنوان كامل (١٠ حروف على الأقل)","City is required":"اكتب المدينة",
  "Cart is empty!":"السلة فاضية!","Order placed!":"تم تنفيذ الطلب!","Checkout failed":"فشل إتمام الطلب",
  "Card payments open a secure payment page from your bank.":"الدفع بالبطاقة بيفتح صفحة دفع آمنة من البنك.",
  "You will pay when the order arrives at your door.":"هتدفع لما الطلب يوصل لبابك.",
  /* orders */
  "Login to view orders":"سجّل دخولك لرؤية طلباتك","No orders yet":"مفيش طلبات لحد دلوقتي","Start shopping to see your orders here.":"ابدأ التسوق وهتلاقي طلباتك هنا.",
  "Shop Now →":"تسوّق الآن ←","Order":"طلب","Paid":"مدفوع","Unpaid":"غير مدفوع","Delivered":"تم التسليم","Pending":"قيد التنفيذ",
  "Cash":"كاش","Card":"بطاقة","Order details":"تفاصيل الطلب","Hide details":"إخفاء التفاصيل",
  "Payment method":"طريقة الدفع","Order date":"تاريخ الطلب","Order again":"اطلب تاني",
  "An error occurred while loading orders. Please refresh.":"حصلت مشكلة في تحميل الطلبات. جرّب تحديث الصفحة.",
  /* product detail */
  "reviews":"تقييم","Brand":"الماركة","Stock":"المخزون","Sold":"تم بيع","Category":"القسم","Out of Stock":"غير متوفر","units":"قطعة","orders":"طلب",
  "Add to Cart":"أضف للسلة","Adding…":"جارٍ الإضافة…","Added to Cart!":"تمت الإضافة للسلة!","Product not found":"المنتج غير موجود","Back to Home":"رجوع للرئيسية","Related Products":"منتجات مشابهة",
  "Quantity":"الكمية","Buy now":"اشترِ الآن","In stock":"متوفر","Only":"متبقي","left":"قطعة",
  "Free delivery on all orders":"توصيل مجاني لكل الطلبات","14-day easy returns":"إرجاع سهل خلال ١٤ يومًا","Cash on delivery available":"الدفع عند الاستلام متاح",
  "Delivery & returns":"التوصيل والإرجاع",
  /* footer */
  "Shop":"تسوّق","Company":"الشركة","Support":"الدعم","About us":"من نحن","Contact":"تواصل معنا","Shipping & returns":"الشحن والإرجاع","FAQ":"أسئلة شائعة","All rights reserved.":"كل الحقوق محفوظة.",
  "We deliver electronics, fashion and home essentials from trusted brands, fast.":"بنوصّل الإلكترونيات والأزياء ومستلزمات البيت من ماركات موثوقة، بسرعة.",
  "Pay cash on delivery or by card.":"ادفع كاش عند الاستلام أو بالبطاقة.","Dark mode":"الوضع الداكن","Light mode":"الوضع الفاتح","Language":"اللغة",
};

const Ctx = createContext<{lang:Lang;theme:Theme;t:(s:string)=>string;toggleLang:()=>void;toggleTheme:()=>void}>({lang:"en",theme:"light",t:s=>s,toggleLang:()=>{},toggleTheme:()=>{}});

export function SettingsProvider({children}:{children:ReactNode}) {
  const [lang,setLang]=useState<Lang>("en");
  const [theme,setTheme]=useState<Theme>("light");
  useEffect(()=>{
    const l=localStorage.getItem("lang") as Lang|null, th=localStorage.getItem("theme") as Theme|null;
    if(l==="ar"||l==="en") setLang(l);
    if(th==="dark"||th==="light") setTheme(th);
    else setTheme(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
    const mq=window.matchMedia("(prefers-color-scheme: dark)");
    const on=(e:MediaQueryListEvent)=>{ const s=localStorage.getItem("theme"); if(s!=="dark"&&s!=="light") setTheme(e.matches?"dark":"light"); };
    mq.addEventListener("change",on);
    return ()=>mq.removeEventListener("change",on);
  },[]);
  useEffect(()=>{
    const h=document.documentElement;
    h.lang=lang; h.dir=lang==="ar"?"rtl":"ltr"; h.dataset.theme=theme;
    localStorage.setItem("lang",lang);
  },[lang,theme]);
  const t=(s:string)=>lang==="ar"?(ar[s]??s):s;
  return <Ctx.Provider value={{lang,theme,t,toggleLang:()=>setLang(l=>l==="en"?"ar":"en"),toggleTheme:()=>setTheme(x=>{const n=x==="light"?"dark":"light"; try{localStorage.setItem("theme",n);}catch{} return n;})}}>{children}</Ctx.Provider>;
}
export const useSettings=()=>useContext(Ctx);
