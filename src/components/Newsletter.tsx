"use client";

import { Send, Mail } from "lucide-react";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-l from-navy to-[#0f3d8f] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue/10 rounded-full translate-x-32 -translate-y-32 blur-2xl" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue/10 rounded-full -translate-x-24 translate-y-24 blur-2xl" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        {/* Icon */}
        <div className="w-16 h-16 bg-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-blue-light" />
        </div>

        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
          اشترك في نشرتنا الإخبارية
        </h2>
        <p className="text-white/60 text-sm md:text-base mb-8 max-w-lg mx-auto">
          احصل على أحدث العروض والخصومات مباشرة في بريدك الإلكتروني
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <div className="flex-1 relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full py-4 px-5 pr-12 bg-white/10 backdrop-blur-sm text-white placeholder-white/40 rounded-xl border border-white/10 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/30 text-sm transition-all duration-200"
              dir="ltr"
            />
            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
          </div>
          <button
            type="submit"
            className="bg-blue text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-blue-light transition-all duration-300 hover:shadow-lg hover:shadow-blue/25 flex items-center justify-center gap-2 shrink-0"
          >
            <Send className="w-4 h-4" />
            اشترك الآن
          </button>
        </form>

        {subscribed && (
          <div className="mt-4 text-green-400 text-sm font-medium animate-fade-in-up">
            ✓ تم الاشتراك بنجاح! شكراً لك.
          </div>
        )}
      </div>
    </section>
  );
}
