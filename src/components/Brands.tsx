"use client";

import { useEffect, useRef, useState } from "react";

const brands = [
  { name: "Apple", text: "Apple" },
  { name: "Samsung", text: "SAMSUNG" },
  { name: "Sony", text: "SONY" },
  { name: "Xiaomi", text: "Xiaomi" },
  { name: "Bosch", text: "BOSCH" },
  { name: "Nike", text: "NIKE" },
  { name: "Adidas", text: "adidas" },
  { name: "Philips", text: "PHILIPS" },
];

export default function Brands() {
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
    <section ref={sectionRef} className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2
            className={`text-2xl md:text-3xl font-extrabold text-navy mb-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            تسوق من أفضل العلامات التجارية
          </h2>
          <div className="w-16 h-1 bg-blue rounded-full mx-auto" />
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4 md:gap-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className={`brand-logo flex items-center justify-center h-20 md:h-24 bg-gray-bg rounded-2xl border border-gray-100 hover:border-blue/20 cursor-pointer transition-all duration-500 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <span
                className="text-lg md:text-xl font-extrabold text-gray-800 tracking-wider"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                {brand.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
