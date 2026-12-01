import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Footer from "@/components/Footer";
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
      <head><script dangerouslySetInnerHTML={{ __html: "(function(){try{var d=document.documentElement,t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.setAttribute('data-theme',t);var l=localStorage.getItem('lang');if(l==='ar'){d.lang='ar';d.dir='rtl'}}catch(e){}})();" }} /></head>
      <body suppressHydrationWarning className="min-h-screen bg-bg-100 text-slate-900 antialiased">
        <SettingsProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <ToastProvider>
                <CursorEffect />
                <Navbar />
                <main>{children}</main>
                <Footer />
              </ToastProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
