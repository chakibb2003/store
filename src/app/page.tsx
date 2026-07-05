import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ProductGrid from "@/components/ProductGrid";
import Features from "@/components/Features";
import PromoBanners from "@/components/PromoBanners";
import Testimonials from "@/components/Testimonials";
import Brands from "@/components/Brands";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const bestSellerProducts = [
  {
    name: "ساعة ذكية متطورة مع شاشة AMOLED",
    image: "/images/products/smartwatch.png",
    price: 8990,
    oldPrice: 12990,
    discount: 20,
    rating: 5,
    badge: "جديد",
  },
  {
    name: "حذاء رياضي عالي الأداء",
    image: "/images/products/shoes.png",
    price: 5990,
    oldPrice: 7990,
    discount: 15,
    rating: 4,
  },
  {
    name: "هاتف ذكي بكاميرا احترافية 108MP",
    image: "/images/products/phone.png",
    price: 49990,
    oldPrice: 59990,
    discount: 25,
    rating: 5,
  },
  {
    name: "عطر رجالي فاخر - بلو أوشن",
    image: "/images/products/perfume.png",
    price: 4490,
    oldPrice: 5990,
    discount: 0,
    rating: 4,
  },
  {
    name: "خلاط كهربائي متعدد الاستخدامات 1200W",
    image: "/images/products/blender.png",
    price: 8990,
    oldPrice: 11990,
    discount: 15,
    rating: 4,
  },
];

const featuredProducts = [
  {
    name: "حقيبة ظهر أنيقة للأعمال والسفر",
    image: "/images/products/backpack.png",
    price: 3990,
    oldPrice: 5490,
    discount: 18,
    rating: 5,
  },
  {
    name: "نظارات شمسية بتصميم عصري",
    image: "/images/products/sunglasses.png",
    price: 2990,
    oldPrice: 3990,
    discount: 10,
    rating: 4,
  },
  {
    name: "بنطال جينز كلاسيكي أنيق",
    image: "/images/products/jeans.png",
    price: 4990,
    oldPrice: 6490,
    discount: 12,
    rating: 4,
  },
  {
    name: "ماكينة قهوة إسبريسو أوتوماتيكية",
    image: "/images/products/coffee.png",
    price: 42990,
    oldPrice: 54990,
    discount: 22,
    rating: 5,
    badge: "الأكثر طلباً",
  },
  {
    name: "أريكة حديثة بتصميم مودرن",
    image: "/images/products/sofa.png",
    price: 89990,
    oldPrice: 119990,
    discount: 25,
    rating: 5,
  },
];

export default function Home() {
  return (
    <main className="flex-1">
      <TopBar />
      <Header />
      <Hero />
      <Categories />
      <ProductGrid
        title="الأكثر مبيعاً"
        sectionId="bestsellers"
        products={bestSellerProducts}
      />
      <Features />
      <PromoBanners />
      <ProductGrid
        title="منتجات مميزة لك"
        sectionId="featured"
        products={featuredProducts}
      />
      <Testimonials />
      <Brands />
      <Newsletter />
      <Footer />
    </main>
  );
}
