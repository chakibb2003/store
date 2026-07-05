import { Truck, User, MapPin, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-navy text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Free shipping message */}
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4" />
          <span>توصيل مجاني للطلبات أكثر من 5,000 د.ج</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a
            href="#"
            className="flex items-center gap-1 hover:text-blue-light transition-colors duration-200"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>اتصل بنا</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-1 hover:text-blue-light transition-colors duration-200"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>تتبع طلبك</span>
          </a>
          <span className="hidden sm:inline text-white/30">|</span>
          <a
            href="#"
            className="flex items-center gap-1 hover:text-blue-light transition-colors duration-200"
          >
            <User className="w-3.5 h-3.5" />
            <span>تسجيل الدخول</span>
          </a>
          <a
            href="#"
            className="hover:text-blue-light transition-colors duration-200"
          >
            إنشاء حساب
          </a>
        </div>
      </div>
    </div>
  );
}
