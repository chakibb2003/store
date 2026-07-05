"use client";

import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Product {
  name: string;
  image: string;
  price: number;
  oldPrice: number;
  discount: number;
  rating: number;
  badge?: string;
}

interface ProductGridProps {
  title: string;
  sectionId: string;
  products: Product[];
  showViewAll?: boolean;
}

function ProductCard({ product, index, isVisible }: { product: Product; index: number; isVisible: boolean }) {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div
      className={`product-card bg-white rounded-2xl border border-gray-100 overflow-hidden group transition-all duration-500 ${
        isVisible ? "animate-fade-in-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-bg overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
        />

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
            {product.discount}%-
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-blue text-white text-xs font-bold px-2.5 py-1 rounded-lg">
            {product.badge}
          </div>
        )}

        {/* Wishlist */}
        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-3 left-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 shadow-md"
          style={{ left: product.badge ? "auto" : undefined, right: product.badge ? "auto" : undefined }}
          aria-label="أضف للمفضلة"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </button>

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/20 to-transparent p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button className="w-full bg-navy text-white py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-blue transition-colors duration-200">
            <ShoppingCart className="w-4 h-4" />
            أضف إلى السلة
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < product.rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-gray-200 text-gray-200"
              }`}
            />
          ))}
          <span className="text-xs text-gray-400 mr-1">({product.rating}.0)</span>
        </div>

        {/* Name */}
        <h3 className="text-sm font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-blue transition-colors">
          {product.name}
        </h3>

        {/* Pricing */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-lg font-extrabold text-navy">
            {product.price.toLocaleString()} د.ج
          </span>
          {product.oldPrice > 0 && (
            <span className="text-sm text-gray-400 line-through">
              {product.oldPrice.toLocaleString()} د.ج
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid({
  title,
  sectionId,
  products,
  showViewAll = true,
}: ProductGridProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id={sectionId} className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy">
              {title}
            </h2>
            <div className="w-16 h-1 bg-blue rounded-full mt-3" />
          </div>
          {showViewAll && (
            <a
              href="#"
              className="text-sm font-semibold text-blue hover:text-navy transition-colors border border-blue/20 px-5 py-2.5 rounded-xl hover:bg-blue/5"
            >
              عرض المزيد
            </a>
          )}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              product={product}
              index={index}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
