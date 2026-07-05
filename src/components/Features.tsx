"use client";

import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const features = [
  {
    icon: Headphones,
    title: "دعم 24/7",
    description: "فريق دعم متاح على مدار الساعة",
  },
  {
    icon: RotateCcw,
    title: "إرجاع مجاني",
    description: "إرجاع مجاني خلال 30 يوم",
  },
  {
    icon: ShieldCheck,
    title: "دفع آمن",
    description: "100% حماية لمعلومات الدفع",
  },
  {
    icon: Truck,
    title: "توصيل سريع",
    description: "توصيل لجميع الولايات خلال 48 ساعة",
  },
];

export default function Features() {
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
    <section ref={sectionRef} className="py-12 bg-gray-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`flex flex-col sm:flex-row items-center gap-3 sm:gap-4 bg-white p-5 md:p-6 rounded-2xl border border-gray-100 hover:border-blue/20 transition-all duration-300 hover:shadow-md group ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 md:w-14 md:h-14 bg-blue/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue group-hover:scale-110 transition-all duration-300">
                  <Icon className="w-6 h-6 md:w-7 md:h-7 text-blue group-hover:text-white transition-colors" />
                </div>
                <div className="text-center sm:text-right">
                  <h3 className="text-sm md:text-base font-bold text-navy">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5 hidden sm:block">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
