"use client";

import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  ShoppingBag,
} from "lucide-react";

const navLinks = [
  { label: "الرئيسية", href: "#" },
  { label: "المنتجات", href: "#products" },
  { label: "العروض", href: "#offers" },
  { label: "الأكثر مبيعاً", href: "#bestsellers" },
  { label: "تواصل معنا", href: "#contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Header Row */}
        <div className="flex items-center justify-between py-4 gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-navy rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-navy hidden sm:inline">
              متجري
            </span>
          </a>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="ابحث عن منتج..."
                className="w-full py-3 px-5 pr-12 bg-gray-bg rounded-xl border-0 text-sm focus:outline-none focus:ring-2 focus:ring-blue transition-all duration-200"
              />
              <button className="absolute left-3 top-1/2 -translate-y-1/2 bg-blue text-white p-1.5 rounded-lg hover:bg-navy transition-colors duration-200">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              className="relative p-2 hover:bg-gray-bg rounded-xl transition-colors duration-200 group"
              aria-label="سلة المشتريات"
            >
              <ShoppingCart className="w-6 h-6 text-navy group-hover:text-blue transition-colors" />
              <span className="absolute -top-0.5 -left-0.5 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </button>
            <button
              className="relative p-2 hover:bg-gray-bg rounded-xl transition-colors duration-200 group hidden sm:block"
              aria-label="المفضلة"
            >
              <Heart className="w-6 h-6 text-navy group-hover:text-red-500 transition-colors" />
            </button>
            <button
              className="p-2 hover:bg-gray-bg rounded-xl transition-colors duration-200 group hidden sm:block"
              aria-label="حسابي"
            >
              <User className="w-6 h-6 text-navy group-hover:text-blue transition-colors" />
            </button>

            {/* Mobile menu toggle */}
            <button
              className="p-2 hover:bg-gray-bg rounded-xl transition-colors duration-200 lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="القائمة"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-navy" />
              ) : (
                <Menu className="w-6 h-6 text-navy" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation Menu - Desktop */}
        <nav className="hidden lg:block border-t border-gray-100 -mx-4 px-4">
          <ul className="flex items-center gap-1 py-1">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className={`block px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    index === 0
                      ? "text-blue bg-blue/5"
                      : "text-gray-700 hover:text-blue hover:bg-blue/5"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              className="w-full py-2.5 px-4 pr-10 bg-gray-bg rounded-xl border-0 text-sm focus:outline-none focus:ring-2 focus:ring-blue"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-blue/5 hover:text-blue transition-all duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
              <button className="flex-1 py-2.5 bg-blue text-white rounded-xl text-sm font-medium hover:bg-navy transition-colors">
                تسجيل الدخول
              </button>
              <button className="flex-1 py-2.5 border border-blue text-blue rounded-xl text-sm font-medium hover:bg-blue/5 transition-colors">
                إنشاء حساب
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
