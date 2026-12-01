"use client";
import Link from "next/link";
import { Truck, ShieldCheck, RotateCcw, Headphones, ArrowRight } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";
import Catalog from "@/components/Catalog";
import HeroScene from "@/components/HeroScene";

const features = [
  { Icon: Truck, title: "Fast delivery", desc: "Same-day in your city" },
  { Icon: ShieldCheck, title: "Secure checkout", desc: "Your payment stays safe" },
  { Icon: RotateCcw, title: "Easy returns", desc: "14 days, no questions" },
  { Icon: Headphones, title: "Friendly support", desc: "Here when you need us" },
];

export default function HomePage() {
  const { t } = useSettings();
  return (
    <>
      <section className="hero">
        <div className="hero-noise" />
        <div className="hero-blob1" />
        <div className="hero-blob2" />
        <HeroScene />
        <div className="hero-content">
          <div className="hero-eyebrow"><span className="hero-eyebrow-dot" />{t("New arrivals every week")}</div>
          <h1 className="hero-h1">
            {t("Everything you need,")}<br /><em>{t("delivered")}</em> {t("fast.")}
          </h1>
          <p className="hero-p">{t("Shop electronics, fashion, home and more from trusted brands, with fast delivery and easy returns.")}</p>
          <div className="hero-btns">
            <a href="#shop" className="hero-cta">{t("Shop now")} <ArrowRight size={18} className="arr" /></a>
            <Link href="/categories" className="hero-ghost">{t("Browse categories")}</Link>
          </div>
        </div>
        <div className="hero-stats">
          {[["10K+", "Products"], ["4.9/5", "Avg rating"], ["30 min", "Delivery"]].map(([v, l]) => (
            <div key={l} className="stat-card"><div className="stat-num">{t(v)}</div><div className="stat-lbl">{t(l)}</div></div>
          ))}
        </div>
      </section>

      <div className="features-strip">
        <div className="features-inner">
          {features.map(({ Icon, title, desc }) => (
            <div className="feat-item" key={title}>
              <span className="feat-icon"><Icon size={26} strokeWidth={1.8} /></span>
              <div className="feat-title">{t(title)}</div>
              <div className="feat-desc">{t(desc)}</div>
            </div>
          ))}
        </div>
      </div>

      <Catalog />
    </>
  );
}
