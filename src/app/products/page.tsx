"use client";
import { useSettings } from "@/context/SettingsContext";
import Catalog from "@/components/Catalog";

export default function ProductsPage() {
  const { t } = useSettings();
  return (
    <div style={{ paddingTop: 24 }}>
      <h1 className="products-h1">{t("Our Products")}</h1>
      <Catalog />
    </div>
  );
}
