"use client";

import {
  Smartphone,
  Shirt,
  Home,
  Heart,
  Dumbbell,
  Baby,
  Car,
  MoreHorizontal,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const categories = [
  { name: "الإلكترونيات", icon: Smartphone, color: "#2563EB" },
  { name: "الأزياء", icon: Shirt, color: "#8B5CF6" },
  { name: "المنزل والمطبخ", icon: Home, color: "#10B981" },
  { name: "الصحة والجمال", icon: Heart, color: "#EC4899" },
  { name: "الرياضة", icon: Dumbbell, color: "#F59E0B" },
  { name: "الأطفال والألعاب", icon: Baby, color: "#06B6D4" },
  { name: "السيارات", icon: Car, color: "#EF4444" },
  { name: "المزيد", icon: MoreHorizontal, color: "#6B7280" },
];

export default function Categories() {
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
    <section
      ref={sectionRef}
      id="categories"
      className="py-16 md:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <a
                key={index}
                href="#"
                className={`category-card flex flex-col items-center gap-3 p-4 md:p-6 rounded-2xl bg-white border border-gray-100 hover:border-transparent cursor-pointer group transition-all duration-500 ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div
                  className="w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{
                    backgroundColor: `${category.color}10`,
                  }}
                >
                  <Icon
                    className="w-7 h-7 md:w-8 md:h-8 transition-colors duration-300"
                    style={{ color: category.color }}
                  />
                </div>
                <span className="text-xs md:text-sm font-semibold text-gray-700 text-center group-hover:text-navy transition-colors">
                  {category.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
