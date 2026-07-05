"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "أحمد بن سعيد",
    avatar: "/images/avatars/avatar1.png",
    rating: 5,
    text: "تجربة تسوق رائعة! المنتجات عالية الجودة والتوصيل كان سريع جداً. أنصح الجميع بالتسوق من هنا.",
  },
  {
    name: "فاطمة الزهراء",
    avatar: "/images/avatars/avatar2.png",
    rating: 5,
    text: "خدمة عملاء ممتازة وأسعار مناسبة جداً والتغليف مميز. واحدة من أفضل المتاجر الإلكترونية.",
  },
  {
    name: "محمد عبد الرحمن",
    avatar: "/images/avatars/avatar3.png",
    rating: 5,
    text: "كل المنتجات التي اشتريتها كانت أصلية ومطابقة للوصف. سأعود للشراء مرة أخرى بالتأكيد.",
  },
];

export default function Testimonials() {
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
    <section ref={sectionRef} className="py-16 md:py-24 bg-navy relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue/10 rounded-full -translate-x-48 -translate-y-48 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue/10 rounded-full translate-x-36 translate-y-36 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2
            className={`text-2xl md:text-3xl font-extrabold text-white mb-3 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            ماذا يقول عملاؤنا
          </h2>
          <div className="w-16 h-1 bg-blue rounded-full mx-auto" />
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-all duration-500 group ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-blue/40 mb-4 group-hover:text-blue/70 transition-colors" />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Customer Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-blue/30">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-white/50 text-xs">عميل موثق</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
