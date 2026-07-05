"use client";

import Image from "next/image";
import { ArrowLeft, Sparkles, Gift } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function PromoBanners() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="offers" className="py-16 md:py-20 bg-gray-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Banner 1 - Discount */}
          <div
            className={`relative bg-gradient-to-l from-navy to-[#0f3d8f] rounded-3xl overflow-hidden p-8 md:p-10 min-h-[280px] flex items-center group cursor-pointer transition-all duration-500 ${
              isVisible ? "animate-fade-in-right" : "opacity-0"
            }`}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-white/5 rounded-full -translate-x-20 -translate-y-20" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/5 rounded-full translate-x-20 translate-y-20" />

            <div className="relative z-10 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Gift className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-400 text-sm font-bold">
                  تخفيضات تصل إلى
                </span>
              </div>
              <div className="text-6xl md:text-7xl font-black text-white mb-2">
                50<span className="text-yellow-400">%</span>
              </div>
              <p className="text-white/70 text-sm mb-6">
                على مجموعة مختارة من المنتجات
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-white text-navy px-6 py-3 rounded-xl text-sm font-bold hover:bg-yellow-400 hover:text-navy transition-all duration-300 group/btn"
              >
                تسوق الآن
                <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Banner Image */}
            <div className="hidden sm:block relative w-48 h-48 md:w-56 md:h-56 shrink-0">
              <Image
                src="/images/banners/discount.png"
                alt="خصومات"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Banner 2 - New Arrivals */}
          <div
            className={`relative bg-gradient-to-l from-[#f8faff] to-white rounded-3xl overflow-hidden p-8 md:p-10 min-h-[280px] flex items-center border border-blue/10 group cursor-pointer transition-all duration-500 ${
              isVisible ? "animate-fade-in-left" : "opacity-0"
            }`}
            style={{ animationDelay: "200ms" }}
          >
            {/* Decorative elements */}
            <div className="absolute top-5 left-5 w-20 h-20 bg-blue/5 rounded-full" />
            <div className="absolute bottom-5 right-5 w-32 h-32 bg-blue/5 rounded-full" />

            <div className="relative z-10 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-blue" />
                <span className="text-blue text-sm font-bold">جديد</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-navy mb-2">
                وصل حديثاً
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                اكتشف أحدث المنتجات بأفضل التقنيات
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-blue text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-navy transition-all duration-300 group/btn"
              >
                اكتشف المزيد
                <ArrowLeft className="w-4 h-4 group-hover/btn:-translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Banner Image */}
            <div className="hidden sm:block relative w-48 h-48 md:w-56 md:h-56 shrink-0">
              <Image
                src="/images/banners/newarrivals.png"
                alt="وصل حديثاً"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
