"use client";
import Link from "next/link";
import { ShoppingBag, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

export default function Footer() {
  const { t, lang } = useSettings();
  const year = new Date().getFullYear();

  return (
    <>
      <style>{`
        .ft{background:linear-gradient(160deg,#3a0a17,#1b0409);color:rgba(255,255,255,.78);margin-top:72px;padding:56px 52px 26px;}
        .ft-inner{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:36px;}
        .ft-brand{display:flex;align-items:center;gap:10px;color:#fff;font-family:var(--font-display);font-size:1.35rem;font-weight:700;font-style:italic;margin-bottom:14px;}
        .ft-logo{width:36px;height:36px;border-radius:10px;background:rgba(255,255,255,.12);border:1px solid rgba(201,169,110,.45);display:flex;align-items:center;justify-content:center;color:#f3e6c8;}
        .ft-about{font-size:0.86rem;line-height:1.75;max-width:300px;}
        .ft-h{color:#f3e6c8;font-size:0.78rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin-bottom:16px;}
        .ft-col{display:flex;flex-direction:column;gap:10px;}
        .ft-col a{color:rgba(255,255,255,.72);text-decoration:none;font-size:0.88rem;font-weight:500;transition:color .2s;}
        .ft-col a:hover{color:#fff;}
        .ft-item{display:flex;align-items:center;gap:9px;font-size:0.86rem;font-weight:600;}
        .ft-item svg{color:#c9a96e;flex-shrink:0;}
        .ft-bar{max-width:1100px;margin:38px auto 0;padding-top:20px;border-top:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;font-size:0.8rem;color:rgba(255,255,255,.55);}
        .ft-pay{display:flex;gap:8px;align-items:center;font-weight:600;}
        .ft-chip{border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:4px 10px;font-size:0.72rem;font-weight:700;letter-spacing:.04em;}
        [data-theme="dark"] .ft{background:linear-gradient(160deg,#160709,#0c0305);border-top:1px solid #2c161d;}
        @media(max-width:860px){.ft{padding:44px 22px 22px;}.ft-inner{grid-template-columns:1fr 1fr;gap:28px;}.ft-about{max-width:none;}}
        @media(max-width:520px){.ft-inner{grid-template-columns:1fr;}}
      `}</style>
      <footer className="ft">
        <div className="ft-inner">
          <div>
            <div className="ft-brand"><span className="ft-logo"><ShoppingBag size={18}/></span>Fresh<span style={{color:"#c9a96e"}}>Cart</span></div>
            <p className="ft-about">{t("We deliver electronics, fashion and home essentials from trusted brands, fast.")}</p>
          </div>
          <div>
            <div className="ft-h">{t("Shop")}</div>
            <div className="ft-col">
              <Link href="/products">{t("Products")}</Link>
              <Link href="/categories">{t("Categories")}</Link>
              <Link href="/brands">{t("Brands")}</Link>
              <Link href="/wishlist">{t("Wishlist")}</Link>
            </div>
          </div>
          <div>
            <div className="ft-h">{t("Account")}</div>
            <div className="ft-col">
              <Link href="/login">{t("Sign In")}</Link>
              <Link href="/orders">{t("My Orders")}</Link>
              <Link href="/cart">{t("Your Cart")}</Link>
            </div>
          </div>
          <div>
            <div className="ft-h">{t("Support")}</div>
            <div className="ft-col">
              <div className="ft-item"><Truck size={15}/>{t("Free delivery on all orders")}</div>
              <div className="ft-item"><RotateCcw size={15}/>{t("14-day easy returns")}</div>
              <div className="ft-item"><ShieldCheck size={15}/>{t("Cash on delivery available")}</div>
            </div>
          </div>
        </div>
        <div className="ft-bar">
          <span>© {year} FreshCart. {t("All rights reserved.")}</span>
          <span className="ft-pay">{t("Pay cash on delivery or by card.")}<span className="ft-chip">VISA</span><span className="ft-chip">MASTERCARD</span></span>
        </div>
      </footer>
    </>
  );
}
