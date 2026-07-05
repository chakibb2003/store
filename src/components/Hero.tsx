"use client";

import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative bg-gradient-to-l from-[#e8eeff] via-[#f0f4ff] to-white overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-20 w-96 h-96 bg-navy/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Text Content - Right side in RTL */}
          <div
            className={`space-y-6 lg:space-y-8 text-center lg:text-right transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="inline-block bg-blue/10 text-blue px-4 py-2 rounded-full text-sm font-semibold">
              🔥 عروض حصرية تصل إلى 50% خصم
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy leading-tight">
              تسوق أفضل المنتجات
              <br />
              <span className="text-blue">بأفضل الأسعار</span>
            </h1>
            <p className="text-gray-600 text-base md:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
              اكتشف مجموعة واسعة من المنتجات عالية الجودة مع عروض حصرية وتوصيل
              سريع لجميع الولايات
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#bestsellers"
                className="inline-flex items-center justify-center gap-2 bg-navy text-white px-8 py-4 rounded-xl text-base font-bold hover:bg-blue transition-all duration-300 hover:shadow-lg hover:shadow-blue/25 group"
              >
                <span>تسوق الآن</span>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </a>
              <a
                href="#categories"
                className="inline-flex items-center justify-center gap-2 bg-white text-navy px-8 py-4 rounded-xl text-base font-bold border-2 border-navy/10 hover:border-blue hover:text-blue transition-all duration-300"
              >
                تصفح الفئات
              </a>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 justify-center lg:justify-start pt-4">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-navy">+10K</div>
                <div className="text-xs text-gray-500">منتج متوفر</div>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-navy">+50K</div>
                <div className="text-xs text-gray-500">عميل سعيد</div>
              </div>
              <div className="w-px h-10 bg-gray-200" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-navy">4.9⭐</div>
                <div className="text-xs text-gray-500">تقييم العملاء</div>
              </div>
            </div>
          </div>

          {/* Image - Left side in RTL */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Glow behind */}
              <div className="absolute inset-10 bg-gradient-to-br from-blue/20 to-navy/20 rounded-full blur-3xl" />
              <Image
                src="/images/banners/hero_products.png"
                alt="أحدث المنتجات الإلكترونية"
                fill
                className="object-contain animate-float relative z-10 drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
