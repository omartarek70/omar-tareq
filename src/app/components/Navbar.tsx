"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { ShoppingBag, Sun, Moon, Languages, ShoppingCart, LogOut, Package, Menu, X, Heart, User } from "lucide-react";

export default function Navbar() {
  const { t, lang, theme, toggleLang, toggleTheme } = useSettings();
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAuthPage = pathname === "/login" || pathname === "/register";

  if (isAuthPage) return null;

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/categories", label: "Categories" },
    { href: "/brands", label: "Brands" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-700 to-primary-800 text-lg font-bold text-white">
            <ShoppingBag size={20} />
          </div>
          <span className="font-display text-xl font-bold text-primary-900">
            Fresh<span className="text-primary-500">Cart</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                pathname === link.href
                  ? "bg-primary-50 text-primary-700"
                  : "text-slate-600 hover:text-primary-700 hover:bg-primary-50"
              }`}
            >
              {t(link.label)}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button onClick={toggleLang} className="btn-icon" aria-label={t("Language")} title={t("Language")} style={{gap:4,fontSize:13,fontWeight:700}}>
            <Languages className="h-5 w-5" />{lang==="en"?"ع":"EN"}
          </button>
          <button onClick={toggleTheme} className="btn-icon" aria-label={theme==="dark"?t("Light mode"):t("Dark mode")} title={theme==="dark"?t("Light mode"):t("Dark mode")}>
            {theme==="dark"?<Sun className="h-5 w-5" />:<Moon className="h-5 w-5" />}
          </button>

          {/* Wishlist */}
          <Link href="/wishlist" className="btn-icon relative nav-wish" title={t("Wishlist")} aria-label={t("Wishlist")}>
            <Heart className="h-5 w-5" />
            {wishCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary-700 text-xs font-bold text-white">
                {wishCount > 9 ? "9+" : wishCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link href="/cart" className="btn-icon relative" title={t("Shopping Cart")} aria-label={t("Shopping Cart")}>
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary-700 text-xs font-bold text-white">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>

          {/* User Menu */}
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 font-display font-bold text-primary-700 transition-colors duration-200 hover:bg-primary-200"
                title={user.name || t("Account")}
                aria-label={t("Account")}
              >
                {user.name?.charAt(0).toUpperCase() || "U"}
              </button>

              {open && (
                <div className="absolute end-0 mt-2 w-48 rounded-lg border border-slate-200 bg-white shadow-lg">
                  <div className="border-b border-slate-200 px-4 py-3">
                    <p className="font-semibold text-slate-900">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>

                  <Link
                    href="/orders"
                    className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 transition-colors duration-200 hover:bg-primary-50 hover:text-primary-700"
                    onClick={() => setOpen(false)}
                  >
                    <Package className="h-4 w-4" />
                    {t("My Orders")}
                  </Link>

                  <button
                    onClick={() => {
                      logout();
                      router.push("/login");
                    }}
                    className="flex w-full items-center gap-2 border-t border-slate-200 px-4 py-2 text-sm text-red-600 transition-colors duration-200 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    {t("Logout")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="btn-primary text-xs sm:text-sm">
              {t("Sign In")}
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="btn-icon md:hidden"
            aria-label={t("Menu")}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                  pathname === link.href
                    ? "bg-primary-50 text-primary-700"
                    : "text-slate-600 hover:text-primary-700 hover:bg-primary-50"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {t(link.label)}
              </Link>
            ))}
            <div className="my-2 h-px bg-slate-200" />
            <Link href="/wishlist" className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-primary-50 hover:text-primary-700" onClick={() => setMobileMenuOpen(false)}>
              <Heart className="h-4 w-4" />{t("Wishlist")}
            </Link>
            <Link href="/cart" className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-primary-50 hover:text-primary-700" onClick={() => setMobileMenuOpen(false)}>
              <ShoppingCart className="h-4 w-4" />{t("Shopping Cart")}
            </Link>
            <Link href={isAuthenticated ? "/orders" : "/login"} className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-primary-50 hover:text-primary-700" onClick={() => setMobileMenuOpen(false)}>
              {isAuthenticated ? <Package className="h-4 w-4" /> : <User className="h-4 w-4" />}
              {isAuthenticated ? t("My Orders") : t("Sign In")}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
