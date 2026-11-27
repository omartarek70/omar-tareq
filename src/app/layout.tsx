import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CursorEffect from "@/components/CursorEffect";
import { SettingsProvider } from "@/context/SettingsContext";
import ToastProvider from "@/components/ToastProvider";

export const metadata: Metadata = {
  title: "FreshCart — Premium Shopping, Delivered",
  description: "Electronics, fashion and home essentials from trusted brands, delivered fast.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="min-h-screen bg-bg-100 text-slate-900 antialiased">
        <SettingsProvider>
        <AuthProvider>
          <CartProvider>
            <ToastProvider>
              <CursorEffect />
              <Navbar />
              <main>{children}</main>
            </ToastProvider>
          </CartProvider>
        </AuthProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
