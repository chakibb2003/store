import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ShoppingBag,
} from "lucide-react";

const customerService = [
  { label: "الأسئلة الشائعة", href: "#" },
  { label: "سياسة الإرجاع", href: "#" },
  { label: "الشحن والتوصيل", href: "#" },
  { label: "الدعم الفني", href: "#" },
];

const quickLinks = [
  { label: "الرئيسية", href: "#" },
  { label: "المنتجات", href: "#products" },
  { label: "العروض", href: "#offers" },
  { label: "الأكثر مبيعاً", href: "#bestsellers" },
  { label: "الفئات", href: "#categories" },
];

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zM9 16V8l8 4-8 4z" />
    </svg>
  );
}

const socialLinks = [
  { icon: FacebookIcon, href: "#", label: "فيسبوك" },
  { icon: TwitterIcon, href: "#", label: "تويتر" },
  { icon: InstagramIcon, href: "#", label: "انستغرام" },
  { icon: YoutubeIcon, href: "#", label: "يوتيوب" },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Column 1 - About */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-blue rounded-xl flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">متجري</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              متجرك الإلكتروني المفضل لتسوق أفضل المنتجات بأفضل الأسعار. نوفر
              لك تجربة تسوق فريدة مع خدمة عملاء متميزة وتوصيل سريع.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-blue transition-all duration-300 hover:scale-110"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 - Customer Service */}
          <div>
            <h3 className="text-base font-bold mb-5 flex items-center gap-2">
              <div className="w-1 h-5 bg-blue rounded-full" />
              خدمات العملاء
            </h3>
            <ul className="space-y-3">
              {customerService.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-blue hover:translate-x-[-4px] transition-all duration-200 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Quick Links */}
          <div>
            <h3 className="text-base font-bold mb-5 flex items-center gap-2">
              <div className="w-1 h-5 bg-blue rounded-full" />
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/60 text-sm hover:text-blue hover:translate-x-[-4px] transition-all duration-200 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact Info */}
          <div>
            <h3 className="text-base font-bold mb-5 flex items-center gap-2">
              <div className="w-1 h-5 bg-blue rounded-full" />
              تواصل معنا
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-blue" />
                </div>
                <div>
                  <span className="text-white/60 text-sm" dir="ltr">
                    +213 555 12 34 56
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-blue" />
                </div>
                <div>
                  <span className="text-white/60 text-sm" dir="ltr">
                    contact@store.dz
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-blue" />
                </div>
                <div>
                  <span className="text-white/60 text-sm">
                    السبت - الخميس: 09:00 - 18:00
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-blue" />
                </div>
                <div>
                  <span className="text-white/60 text-sm">
                    الجزائر العاصمة
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            جميع الحقوق محفوظة © 2026 متجري
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-white/40 text-sm hover:text-white/70 transition-colors"
            >
              سياسة الخصوصية
            </a>
            <span className="text-white/20">|</span>
            <a
              href="#"
              className="text-white/40 text-sm hover:text-white/70 transition-colors"
            >
              الشروط والأحكام
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/30 text-xs font-bold px-3 py-1.5 bg-white/5 rounded-lg">
              VISA
            </span>
            <span className="text-white/30 text-xs font-bold px-3 py-1.5 bg-white/5 rounded-lg">
              MasterCard
            </span>
            <span className="text-white/30 text-xs font-bold px-3 py-1.5 bg-white/5 rounded-lg">
              CIB
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
