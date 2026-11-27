"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSettings } from "@/context/SettingsContext";

const API = "https://ecommerce.routemisr.com/api/v1";
type Item = { _id: string; name: string; image?: string };

export default function TileGrid({ kind }: { kind: "categories" | "brands" }) {
  const { t } = useSettings();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(`${API}/${kind}`).then(r => r.json()).then(d => { setItems(d.data ?? []); setLoading(false); }).catch(() => setLoading(false));
  }, [kind]);
  const param = kind === "categories" ? "category" : "brand";
  return (
    <div className="tile-page">
      <h1 className="tile-h1">{kind === "categories" ? t("Shop by Category") : t("Our Brands")}</h1>
      <div className="tile-grid">
        {loading
          ? Array(10).fill(0).map((_, i) => <div key={i} className="tile-skel" />)
          : items.map(it => (
              <Link key={it._id} href={`/products?${param}=${it._id}`} className="tile">
                <div className="tile-img">{it.image && <img src={it.image} alt={it.name} loading="lazy" />}</div>
                <h3 className="tile-name">{it.name}</h3>
              </Link>
            ))}
      </div>
    </div>
  );
}
