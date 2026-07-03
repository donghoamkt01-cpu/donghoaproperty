"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Building,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Coffee,
  DollarSign,
  Download,
  Gift,
  Heart,
  HelpCircle,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  MoreHorizontal,
  Paperclip,
  Percent,
  Phone,
  Plus,
  Send,
  Shield,
  Smile,
  Sparkles,
  Store,
  Timer,
  Train,
  Trees,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import heroImage from "./assets/12ea94c18264bc00011488976286bd4a31b2f00b.png";
import bedroomImage from "./assets/71d3aca7cb8b52ec1647664f4651931bdcaeef98.png";
import kitchenImage from "./assets/7a2431a78724883b1e6729d18028ff2b1fbad67c.png";
import cafeImage from "./assets/f061cd5656ffaa017f8d04f8af4e9f962de090ca.png";
import image_hero_fn_3_10_2 from "./assets/hero-fn-3_10-2.jpg";

const ERROR_IMG_SRC =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";

type ImageSource = string | { src: string };

interface LeadData {
  name: string;
  phone: string;
  email?: string;
  message?: string;
  source?: string;
  timestamp?: string;
}

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

function getImageSrc(src: ImageSource) {
  return typeof src === "string" ? src : src.src;
}

function useInView(options = {}) {
  const ref = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      {
        threshold: 0.1,
        ...options,
      },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return { ref, isInView };
}

function ImageWithFallback(props: Omit<React.ImgHTMLAttributes<HTMLImageElement>, "src"> & { src: ImageSource }) {
  const [didError, setDidError] = useState(false);

  const handleError = () => {
    setDidError(true);
  };

  const { src, alt, style, className, ...rest } = props;
  const imageSrc = getImageSrc(src);

  return didError ? (
    <div className={`inline-block bg-gray-100 text-center align-middle ${className ?? ""}`} style={style}>
      <div className="flex items-center justify-center w-full h-full">
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={imageSrc} />
      </div>
    </div>
  ) : (
    <img src={imageSrc} alt={alt} className={className} style={style} {...rest} onError={handleError} />
  );
}

async function submitLead(leadData: LeadData): Promise<ApiResponse> {
  try {
    const payload = {
      ...leadData,
      timestamp: new Date().toISOString(),
    };

    console.log("📧 Lead submitted:", payload);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    return {
      success: true,
      data: payload,
      message: "Lead submitted successfully",
    };
  } catch (error) {
    console.error("Error submitting lead:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

async function trackEvent(eventName: string, eventData?: Record<string, any>): Promise<void> {
  console.log("📊 Event tracked:", eventName, eventData);
}

const specs = [
  {
    icon: MapPin,
    label: "Quy mô",
    value: "5.6 Ha",
    description: "Khu đô thị cao cấp",
  },
  {
    icon: Building2,
    label: "Số lượng",
    value: "349 Căn",
    description: "Shophouse 2 mặt tiền",
  },
  {
    icon: DollarSign,
    label: "Giá từ",
    value: "6.9 Tỷ",
    description: "Thanh toán linh hoạt",
  },
  {
    icon: Home,
    label: "Pháp lý",
    value: "Sổ Hồng",
    description: "Sở hữu lâu dài",
  },
];

const locations = [
  {
    icon: Train,
    name: "Metro & WTC Gateway",
    distance: "300m",
    time: "2 phút đi bộ",
  },
  {
    icon: Store,
    name: "Aeon Mall Bình Dương",
    distance: "1.5km",
    time: "5 phút lái xe",
  },
  {
    icon: MapPin,
    name: "Trung tâm TP Mới",
    distance: "500m",
    time: "3 phút đi bộ",
  },
  {
    icon: Store,
    name: "Lotte Mart",
    distance: "2km",
    time: "7 phút lái xe",
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Thu nhập ổn định",
    description: "480 triệu/năm được cam kết",
  },
  {
    icon: Shield,
    title: "Không rủi ro",
    description: "Cam kết pháp lý rõ ràng",
  },
  {
    icon: Award,
    title: "Ưu đãi đặc biệt",
    description: "Giảm thêm 8% cho 10 căn đầu",
  },
];

const potentials = [
  {
    icon: Zap,
    title: "Cú hích Metro",
    description: "Tuyến Metro số 1 kết nối TP.HCM - Bình Dương đưa vào vận hành",
    stats: "+40%",
  },
  {
    icon: Building,
    title: "WTC Gateway",
    description: "Khu phức hợp thương mại, văn phòng & khách sạn 5 sao",
    stats: "5000+ VP",
  },
  {
    icon: Users,
    title: "LEGO & Pandora",
    description: "Nhà máy LEGO lớn nhất châu Á và Pandora đầu tư tại Bình Dương",
    stats: "10,000+",
  },
  {
    icon: TrendingUp,
    title: "Tăng trưởng mạnh",
    description: "Bình Dương dẫn đầu FDI, tăng trưởng kinh tế bền vững",
    stats: "+25%/năm",
  },
];

const amenities = [
  {
    icon: Coffee,
    title: "Không Gian F&B",
    description: "Khu vực cafe, nhà hàng cao cấp với view công viên xanh mát",
  },
  {
    icon: Trees,
    title: "Công Viên Trung Tâm",
    description: "Không gian xanh rộng 2ha, môi trường sống lý tưởng",
  },
  {
    icon: Heart,
    title: "Tiện Ích Đầy Đủ",
    description: "Gym, hồ bơi, khu vui chơi trẻ em, sân thể thao",
  },
  {
    icon: Sparkles,
    title: "Lifestyle Đẳng Cấp",
    description: "Nơi hội tụ cộng đồng doanh nhân thành đạt",
  },
];

const plans = [
  {
    title: "Shophouse 3 Tầng",
    area: "4.5m x 20m",
    features: ["Mặt tiền 4.5m", "Diện tích 90m²/sàn", "3 tầng + 1 sân thượng", "Thiết kế linh hoạt"],
    image: bedroomImage,
  },
  {
    title: "Shophouse 4 Tầng",
    area: "5m x 20m",
    features: ["Mặt tiền 5m", "Diện tích 100m²/sàn", "4 tầng + 1 sân thượng", "Không gian rộng rãi"],
    image: kitchenImage,
  },
];

const progressImages = [
  {
    url: "https://images.unsplash.com/photo-1766595680977-fd4818afa337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwcHJvZ3Jlc3MlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzQ1MTM5NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Tháng 1/2026 - Hoàn thiện móng",
  },
  {
    url: "https://images.unsplash.com/photo-1767712862660-68909a1f8930?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzaG9waG91c2UlMjBhcmNoaXRlY3R1cmUlMjBmYWNhZGV8ZW58MXx8fHwxNzc0NTEzOTQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Tháng 2/2026 - Thi công thân",
  },
  {
    url: "https://images.unsplash.com/photo-1759092912803-f2332d1f8d93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjb21tZXJjaWFsJTIwYnVpbGRpbmclMjBleHRlcmlvcnxlbnwxfHx8fDE3NzQ1MTM5NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Tháng 3/2026 - Hoàn thiện ngoại thất",
  },
  {
    url: "https://images.unsplash.com/photo-1725121688291-ed19354b618b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzaG9wcGluZyUyMG1hbGwlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzQ1MTM5NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Dự kiến bàn giao Q2/2027",
  },
];

const FAQS = [
  {
    question: "Artisan Park nằm ở đâu và vị trí này mang lại lợi ích gì?",
    answer:
      "Artisan Park toạ lạc ngay trung tâm Thành phố mới Bình Dương, cách Tòa nhà Hành chính tỉnh chỉ 2km. Vị trí này không chỉ thuận lợi cho việc kết nối giao thông đến các khu vực trọng điểm của Bình Dương và TP.HCM, mà còn nằm trong khu vực có tiềm năng phát triển kinh tế mạnh mẽ, đảm bảo giá trị bất động sản tăng trưởng bền vững.",
  },
  {
    question: "Pháp lý dự án Artisan Park hiện tại ra sao?",
    answer:
      "Artisan Park được phát triển bởi Gamuda Land – một trong những nhà phát triển bất động sản uy tín hàng đầu từ Malaysia. Dự án sở hữu pháp lý minh bạch, rõ ràng, đã có quyết định phê duyệt quy hoạch chi tiết 1/500 và giấy phép xây dựng. Khách hàng hoàn toàn yên tâm khi đầu tư.",
  },
  {
    question: "Shophouse tại đây có phù hợp để kinh doanh mặt hàng gì?",
    answer:
      "Với thiết kế 2 mặt tiền thông thoáng, vỉa hè rộng rãi và tuyến phố thương mại nhộn nhịp, Shophouse Artisan Park cực kỳ phù hợp cho các mô hình kinh doanh F&B (nhà hàng, quán cafe), siêu thị mini, showroom nội thất, phòng khám, trung tâm giáo dục, và văn phòng công ty.",
  },
  {
    question: "Chính sách cam kết thuê lại hoạt động như thế nào?",
    answer:
      "Gamuda Land áp dụng chính sách cam kết thuê lại với mức lợi nhuận hấp dẫn lên đến 30% trong 5 năm đầu (tương đương 6%/năm). Đây là một bảo chứng vững chắc cho khả năng sinh lời và an toàn tài chính của nhà đầu tư, ngay cả khi chưa tự vận hành kinh doanh.",
  },
  {
    question: "Tiến độ thanh toán cho Shophouse Artisan Park được chia thế nào?",
    answer:
      "Dự án có chính sách thanh toán cực kỳ linh hoạt kéo dài theo tiến độ xây dựng. Khách hàng chỉ cần thanh toán một phần nhỏ ký HĐMB, phần còn lại được giãn tiến độ qua nhiều đợt. Ngoài ra, chúng tôi còn có chương trình hỗ trợ tài chính từ ngân hàng liên kết với lãi suất ưu đãi 0% lên đến 18 tháng.",
  },
];

function MarqueeBanner() {
  const text = "⚡ ĐẶC BIỆT ƯU ĐÃI THÊM 8% - SỐ LƯỢNG GIỚI HẠN CHỈ 10 CĂN! ";
  const repeatedText = text.repeat(5);

  return (
    <div className="w-full overflow-hidden py-3 shadow-md" style={{ background: "var(--luxury-gold)" }}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{
          x: [0, -1920],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
      >
        <span className="text-white inline-block px-4" style={{ fontSize: "1.125rem", fontWeight: "700" }}>
          {repeatedText}
        </span>
        <span className="text-white inline-block px-4" style={{ fontSize: "1.125rem", fontWeight: "700" }}>
          {repeatedText}
        </span>
      </motion.div>
    </div>
  );
}

function HeroSection() {
  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src={getImageSrc(heroImage)} alt="Artisan Park Shophouse - 100% Shophouse 2 Mặt Tiền Gamuda Land" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      <motion.div className="relative z-10 text-center px-4 max-w-5xl mx-auto" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 0.6 }} className="mb-8">
          <div className="inline-block bg-white px-6 py-3 rounded-full mb-4">
            <p className="text-sm" style={{ color: "var(--gamuda-green)" }}>
              Phát triển bởi <span className="font-bold">GAMUDA LAND</span> - Nhà kiến tạo đô thị #1 Malaysia
            </p>
          </div>
        </motion.div>

        <motion.h1
          className="mb-6 px-4"
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            lineHeight: "1.2",
            fontWeight: "800",
            color: "white",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          ARTISAN PARK
          <span className="block mt-2" style={{ color: "var(--luxury-gold)" }}>
            Tâm Điểm Giao Thương
          </span>
          <span className="block mt-2" style={{ fontSize: "clamp(1.5rem, 4vw, 2.5rem)" }}>
            Tại Lõi Bình Dương
          </span>
        </motion.h1>

        <motion.div
          className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8 text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
            <p className="text-sm md:text-base">✨ 100% Shophouse 2 Mặt Tiền</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
            <p className="text-sm md:text-base">📍 Cách Metro & WTC chỉ 300m</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
            <p className="text-sm md:text-base" style={{ color: "var(--luxury-gold)" }}>
              💰 Cam kết thuê lại 480tr/năm
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 0.6 }}>
          <button
            onClick={scrollToForm}
            className="px-10 py-5 rounded-full text-white shadow-2xl transform transition-all hover:scale-105 hover:shadow-3xl"
            style={{
              background: "linear-gradient(135deg, var(--luxury-gold) 0%, #C9A961 100%)",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              fontWeight: "700",
            }}
          >
            NHẬN BẢNG GIÁ NGAY
          </button>
          <p className="text-white/80 mt-4 text-sm">⚡ Ưu đãi đặc biệt cho 10 khách hàng đầu tiên</p>
        </motion.div>

        <motion.div className="absolute bottom-8 left-1/2 transform -translate-x-1/2" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown className="text-white/60" size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}

function ProjectSpecs() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: "700",
              color: "var(--gamuda-green)",
            }}
          >
            Thông Số Dự Án
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: "var(--luxury-gold)" }} />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-300"
              style={{
                boxShadow: "0 4px 20px rgba(11, 93, 62, 0.05)",
              }}
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--gamuda-green)" }}>
                <spec.icon className="text-white" size={28} />
              </div>
              <p className="text-gray-500 text-sm mb-2">{spec.label}</p>
              <p
                className="mb-2"
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: "700",
                  color: "var(--gamuda-green)",
                }}
              >
                {spec.value}
              </p>
              <p className="text-gray-600 text-sm">{spec.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationConnectivity() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-16 md:py-24" style={{ background: "var(--light-bg)" }} ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: "700",
              color: "var(--gamuda-green)",
            }}
          >
            Vị Trí & Kết Nối
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: "var(--luxury-gold)" }} />
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Tọa lạc tại trung tâm TP Mới Bình Dương, mặt tiền đường Lê Hoàn - trục đường huyết mạch</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback src={image_hero_fn_3_10_2} alt="Vị trí dự án" className="w-full h-[400px] object-cover" />

              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                  style={{ background: "var(--luxury-gold)" }}
                >
                  <MapPin className="text-white" size={24} />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }} className="space-y-4">
            {locations.map((location, index) => (
              <motion.div
                key={location.name}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-shadow duration-300 flex items-center gap-4"
              >
                <div className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--gamuda-green)" }}>
                  <location.icon className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="mb-1" style={{ color: "var(--gamuda-green)" }}>
                    {location.name}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      300m
                      <MapPin size={14} />
                      {location.distance}
                    </span>
                    <span className="flex items-center gap-1">
                      2 phút đi bộ
                      <Clock size={14} />
                      {location.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function RentalGuarantee() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-16 md:py-24 relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--gamuda-green) 0%, #084D33 100%)" }}>
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 3, delay: 1 }} className="inline-block mb-6">
            <div className="px-6 py-2 rounded-full inline-flex items-center gap-2 text-sm shadow-xl" style={{ background: "var(--luxury-gold)", color: "white" }}>
              <Sparkles size={18} />
              <span className="uppercase tracking-wider">Chính sách độc quyền</span>
            </div>
          </motion.div>

          <h2
            className="mb-4 text-white"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: "800",
            }}
          >
            CAM KẾT THUÊ LẠI
          </h2>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.3 }} className="inline-block">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl px-8 py-6 border-2 border-white/20">
              <p
                className="mb-2"
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  fontWeight: "900",
                  color: "var(--luxury-gold)",
                  textShadow: "0 4px 20px rgba(212, 175, 55, 0.5)",
                }}
              >
                480 TRIỆU
              </p>
              <p className="text-white text-xl">Mỗi năm / Trong 4 năm</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.8, delay: 0.5 }} className="mt-6 inline-block">
            <div className="px-6 py-3 rounded-full text-white text-sm animate-pulse" style={{ background: "#DC2626" }}>
              ⚡ Chỉ còn 10 căn duy nhất - Đặt chỗ ngay!
            </div>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--luxury-gold)" }}>
                <benefit.icon className="text-white" size={24} />
              </div>
              <h4 className="text-white text-center mb-2">{benefit.title}</h4>
              <p className="text-white/80 text-center text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarketPotential() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: "700",
              color: "var(--gamuda-green)",
            }}
          >
            Tiềm Năng Thị Trường
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: "var(--luxury-gold)" }} />
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Những yếu tố thúc đẩy giá trị bất động sản tăng trưởng vượt bậc</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {potentials.map((item, index) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.15 }} className="relative group">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 h-full">
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300" style={{ background: "var(--gamuda-green)" }}>
                    <item.icon className="text-white" size={28} />
                  </div>
                  <div className="absolute -top-2 -right-2 px-3 py-1 rounded-full text-xs shadow-lg" style={{ background: "var(--luxury-gold)", color: "white" }}>
                    {item.stats}
                  </div>
                </div>

                <h4 className="mb-2" style={{ color: "var(--gamuda-green)" }}>
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.8 }} className="mt-12 text-center">
          <div className="inline-block px-8 py-4 rounded-2xl" style={{ background: "var(--light-bg)" }}>
            <p className="text-gray-700">
              🎯 <strong style={{ color: "var(--gamuda-green)" }}>Đầu tư thông minh</strong> - Nắm bắt cơ hội tăng trưởng từ hạ tầng & FDI
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function LifestyleAmenities() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: "700",
              color: "var(--gamuda-green)",
            }}
          >
            Phong Cách Sống Đẳng Cấp
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: "var(--luxury-gold)" }} />
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Không chỉ là nơi kinh doanh, Artisan Park còn là điểm đến lifestyle cho cộng đồng thượng lưu</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl order-2 lg:order-1"
          >
            <img src={getImageSrc(cafeImage)} alt="Không gian F&B cao cấp tại Artisan Park với view công viên xanh" className="w-full h-[400px] lg:h-[500px] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white text-lg md:text-xl leading-relaxed">"Hòa mình vào không gian xanh mát, thưởng thức cuộc sống tinh tế"</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }} className="space-y-6 order-1 lg:order-2">
            {amenities.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="flex gap-4 items-start group"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: "var(--gamuda-green)" }}
                >
                  <item.icon className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="mb-1 text-lg" style={{ color: "var(--gamuda-green)" }}>
                    {item.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="rounded-2xl p-8 text-center"
          style={{
            background: "linear-gradient(135deg, var(--gamuda-green) 0%, #0a4d33 100%)",
          }}
        >
          <h3 className="text-white text-xl md:text-2xl mb-3">✨ Sống & Kinh Doanh Trong Môi Trường Xanh</h3>
          <p className="text-white/90 max-w-2xl mx-auto">Artisan Park mang đến sự cân bằng hoàn hảo giữa không gian thương mại sôi động và môi trường sống trong lành, đẳng cấp</p>
        </motion.div>
      </div>
    </section>
  );
}

function FloorPlans() {
  const { ref, isInView } = useInView();

  const handleDownload = () => {
    alert("Cảm ơn bạn! Brochure sẽ được gửi về email của bạn.");
  };

  return (
    <section className="py-16 md:py-24" style={{ background: "var(--light-bg)" }} ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: "700",
              color: "var(--gamuda-green)",
            }}
          >
            Mặt Bằng & Thiết Kế
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: "var(--luxury-gold)" }} />
          <p className="text-gray-600 mt-4">Đa dạng lựa chọn, phù hợp mọi nhu cầu kinh doanh</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={getImageSrc(plan.image)} alt={plan.title} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white mb-1" style={{ fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}>
                    {plan.title}
                  </h3>
                  <p className="text-sm px-3 py-1 rounded-full inline-block" style={{ background: "var(--luxury-gold)", color: "white" }}>
                    {plan.area}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle2 size={20} style={{ color: "var(--gamuda-green)" }} />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.6 }} className="text-center">
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            style={{ background: "var(--gamuda-green)" }}
          >
            <Download size={24} />
            <span className="text-lg">Tải Brochure PDF</span>
          </button>
          <p className="text-gray-500 mt-4 text-sm">Xem chi tiết đầy đủ mặt bằng và thiết kế</p>
        </motion.div>
      </div>
    </section>
  );
}

function ProgressGallery() {
  const { ref, isInView } = useInView();

  return (
    <section className="py-16 md:py-24 bg-white" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <h2
            className="mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: "700",
              color: "var(--gamuda-green)",
            }}
          >
            Tiến Độ Thực Tế
          </h2>
          <div className="w-20 h-1 mx-auto rounded-full" style={{ background: "var(--luxury-gold)" }} />
          <p className="text-gray-600 mt-4">Cập nhật hình ảnh tiến độ xây dựng định kỳ - Minh bạch, đúng tiến độ</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {progressImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <ImageWithFallback src={image.url} alt={image.caption} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white text-sm">{image.caption}</p>
              </div>

              <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs shadow-lg" style={{ background: "var(--luxury-gold)", color: "white" }}>
                Mới
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 }} className="mt-12 text-center">
          <div className="inline-block px-8 py-4 rounded-2xl" style={{ background: "var(--light-bg)" }}>
            <p className="text-gray-700">
              ✅ <strong style={{ color: "var(--gamuda-green)" }}>Cam kết tiến độ</strong> - Bàn giao đúng hạn với chất lượng hàng đầu
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExclusiveOffer() {
  const { ref, isInView } = useInView();

  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 14,
    minutes: 25,
    seconds: 40,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToForm = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 relative overflow-hidden bg-gray-50" ref={ref}>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-gray-100"
        >
          <div className="md:w-1/2 p-8 md:p-12 text-white flex flex-col justify-center" style={{ background: "var(--gamuda-green)" }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 w-fit mb-6 border border-white/20">
              <Gift size={18} style={{ color: "var(--luxury-gold)" }} />
              <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: "var(--luxury-gold)" }}>
                Độc Quyền Tháng Này
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Chiết Khấu Khủng
              <br />
              <span style={{ color: "var(--luxury-gold)" }}>Lên Đến 5%</span>
            </h2>

            <p className="text-white/80 mb-8 text-lg">
              Áp dụng duy nhất cho 10 khách hàng đầu tiên booking shophouse Artisan Park trong tháng. Cơ hội sở hữu nhà phố thương mại với mức giá tốt nhất năm.
            </p>

            <ul className="space-y-4 mb-8">
              {["Miễn phí quản lý 2 năm đầu tiên", "Hỗ trợ lãi suất 0% trong 18 tháng", "Tặng gói nội thất cao cấp trị giá 200 triệu"].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--luxury-gold)" }}>
                    <Percent size={14} className="text-white" />
                  </div>
                  <span className="text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-1/2 p-8 md:p-12 bg-white flex flex-col justify-center items-center text-center">
            <Timer size={48} className="mb-6 opacity-80" style={{ color: "var(--gamuda-green)" }} />

            <h3 className="text-2xl font-bold mb-2 text-gray-800">Ưu đãi kết thúc sau</h3>
            <p className="text-gray-500 mb-8">Hãy nhanh tay để không bỏ lỡ cơ hội này!</p>

            <div className="flex gap-4 mb-10">
              {[
                { label: "Ngày", value: timeLeft.days },
                { label: "Giờ", value: timeLeft.hours },
                { label: "Phút", value: timeLeft.minutes },
                { label: "Giây", value: timeLeft.seconds },
              ].map((time, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center text-2xl md:text-3xl font-bold text-white shadow-lg mb-2"
                    style={{ background: "var(--gamuda-green)" }}
                  >
                    {time.value.toString().padStart(2, "0")}
                  </div>
                  <span className="text-sm text-gray-600 font-medium">{time.label}</span>
                </div>
              ))}
            </div>

            <button
              onClick={scrollToForm}
              className="w-full md:w-auto px-10 py-4 rounded-xl text-white text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 group"
              style={{ background: "linear-gradient(to right, var(--luxury-gold), #B8860B)" }}
            >
              Nhận Báo Giá Ngay
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FAQSection() {
  const { ref, isInView } = useInView();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-white relative" ref={ref}>
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "var(--light-bg)", color: "var(--gamuda-green)" }}>
            <HelpCircle size={18} />
            <span className="text-sm font-semibold uppercase tracking-wider">Hỏi & Đáp</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--gamuda-green)" }}>
            Câu Hỏi Thường Gặp
          </h2>
          <p className="text-gray-600 text-lg">Giải đáp mọi thắc mắc của bạn về dự án Artisan Park trước khi quyết định đầu tư.</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="space-y-4">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className={`border-2 rounded-2xl transition-all duration-300 overflow-hidden ${openIndex === index ? "shadow-md border-transparent" : "border-gray-100 hover:border-gray-200"}`}
              style={{
                borderColor: openIndex === index ? "var(--luxury-gold)" : undefined,
              }}
            >
              <button className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 bg-white" onClick={() => toggleFAQ(index)}>
                <span className={`font-semibold text-lg ${openIndex === index ? "text-gray-900" : "text-gray-700"}`}>{faq.question}</span>
                <span
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  style={{
                    background: openIndex === index ? "var(--gamuda-green)" : "var(--light-bg)",
                    color: openIndex === index ? "white" : "var(--gamuda-green)",
                  }}
                >
                  {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>

              <div className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"}`}>
                <div className="w-12 h-1 mb-4" style={{ background: "var(--luxury-gold)" }} />
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ContactForm() {
  const { ref, isInView } = useInView();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitLead({
        name: formData.name,
        phone: formData.phone,
        source: "contact-form",
      });

      if (response.success) {
        await trackEvent("lead_submitted", {
          source: "contact-form",
          name: formData.name,
        });

        setSubmitted(true);

        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: "", phone: "" });
        }, 4000);
      } else {
        console.error("Failed to submit lead:", response.error);
        alert("Có lỗi xảy ra. Vui lòng thử lại hoặc gọi hotline: 0935232339");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Có lỗi xảy ra. Vui lòng thử lại hoặc gọi hotline: 0935232339");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-form" className="py-16 md:py-24 relative overflow-hidden" ref={ref} style={{ background: "linear-gradient(135deg, var(--gamuda-green) 0%, #0a0c24 100%)" }}>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }} className="text-white">
            <h2
              className="mb-4"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                fontWeight: "700",
              }}
            >
              Đăng Ký Nhận Thông Tin
            </h2>
            <div className="w-20 h-1 rounded-full mb-6" style={{ background: "var(--luxury-gold)" }} />
            <p className="text-white/90 mb-8 text-lg">Để lại thông tin, chúng tôi sẽ liên hệ tư vấn chi tiết về dự án và chính sách ưu đãi đặc biệt.</p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--luxury-gold)" }}>
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white/70 text-sm mb-1">Hotline</p>
                  <a href="tel:0935232339" className="text-xl hover:underline" style={{ color: "var(--luxury-gold)" }}>
                    0935232339
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--luxury-gold)" }}>
                  <Mail size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white/70 text-sm mb-1">Email</p>
                  <a href="mailto:info@donghoaproperty.com" className="text-lg hover:underline text-white">
                    donghoaproperty@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "var(--luxury-gold)" }}>
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white/70 text-sm mb-1">Văn phòng kinh doanh</p>
                  <p className="text-white">Đông Hoà Property - Đại lý phân phối chính thức</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              {submitted ? (
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-12">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--gamuda-green)" }}>
                    <Send size={40} className="text-white" />
                  </div>
                  <h3 className="mb-2" style={{ color: "var(--gamuda-green)" }}>
                    Gửi thành công!
                  </h3>
                  <p className="text-gray-600">Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block mb-2" style={{ color: "var(--gamuda-green)" }}>
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-transparent focus:outline-none transition-all"
                      style={
                        {
                          focusRing: "0 0 0 3px var(--gamuda-green)",
                        } as React.CSSProperties
                      }
                      placeholder="Nhập họ tên của bạn"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block mb-2" style={{ color: "var(--gamuda-green)" }}>
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-transparent focus:outline-none transition-all"
                      placeholder="Nhập số điện thoại"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-lg text-white text-lg font-bold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2"
                    style={{ background: "linear-gradient(to right, var(--luxury-gold), #B8860B)" }}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Đang xử lý...
                      </>
                    ) : (
                      "Đăng Ký Ngay"
                    )}
                  </button>

                  <p className="text-gray-500 text-sm text-center">Bằng việc đăng ký, bạn đồng ý với điều khoản sử dụng của chúng tôi.</p>
                </form>
              )}
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.4 }} className="mt-6 grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <p className="text-2xl mb-1">500+</p>
                <p className="text-white/80 text-xs">Khách hàng</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <p className="text-2xl mb-1">100%</p>
                <p className="text-white/80 text-xs">Hài lòng</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                <p className="text-2xl mb-1">24/7</p>
                <p className="text-white/80 text-xs">Hỗ trợ</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="mb-4 text-lg" style={{ color: "var(--luxury-gold)" }}>
              ARTISAN PARK
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">Dự án shophouse 2 mặt tiền cao cấp tại trung tâm TP Mới Bình Dương, phát triển bởi Gamuda Land - Nhà kiến tạo đô thị số 1 Malaysia.</p>
          </div>

          <div>
            <h4 className="mb-4">Thông Tin</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Vị trí dự án
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Mặt bằng
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Tiến độ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Chính sách bán hàng
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Liên Hệ</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">
                <strong className="text-white">Hotline:</strong> 0935232339
              </li>
              <li className="text-gray-400">
                <strong className="text-white">Email:</strong> info@donghoaproperty.com
              </li>
              <li className="text-gray-400">
                Đông Hoà Property<strong className="text-white">Đại lý: </strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>© 2026 Artisan Park. Phát triển bởi Gamuda Land. Phân phối bởi Đông Tây Land.</p>
          <p className="mt-2 text-xs">Website này chỉ mang tính chất tham khảo. Mọi thông tin chính thức vui lòng liên hệ trực tiếp.</p>
        </div>
      </div>
    </footer>
  );
}

function StickyCTA() {
  const handleCall = () => {
    window.location.href = "tel:0935232339";
  };

  const handleZalo = () => {
    window.open("https://zalo.me/0935232339", "_blank");
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <motion.button
          onClick={handleCall}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
          style={{ background: "var(--luxury-gold)" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: ["0 0 0 0 rgba(212, 175, 55, 0.7)", "0 0 0 20px rgba(212, 175, 55, 0)"],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        >
          <Phone className="text-white" size={24} />
        </motion.button>
      </div>

      <motion.div initial={{ y: 100 }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 1 }} className="fixed bottom-0 left-0 right-0 z-40 hidden md:block">
        <div className="py-4 shadow-2xl" style={{ background: "var(--gamuda-green)" }}>
          <div className="container mx-auto px-4 flex items-center justify-between max-w-6xl">
            <div className="text-white">
              <p className="text-sm opacity-90">Artisan Park - Shophouse 2 mặt tiền</p>
              <p className="text-lg">
                <span style={{ color: "var(--luxury-gold)" }}>Ưu đãi đặc biệt</span> - Chỉ còn 10 căn
              </p>
            </div>

            <div className="flex gap-4">
              <button onClick={handleZalo} className="px-6 py-3 rounded-full text-white flex items-center gap-2 hover:scale-105 transition-transform duration-300" style={{ background: "#0068FF" }}>
                <MessageCircle size={20} />
                <span>Chat Zalo</span>
              </button>

              <button
                onClick={handleCall}
                className="px-6 py-3 rounded-full text-white flex items-center gap-2 shadow-lg hover:scale-105 transition-transform duration-300"
                style={{ background: "var(--luxury-gold)" }}
              >
                <Phone size={20} />
                <span className="text-lg">0935232339</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
}

function ZaloChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Xin chào! Bạn đang quan tâm đến shophouse Artisan Park đúng không ạ?", sender: "oa", time: "10:00" },
    { text: "Chuyên viên tư vấn của Gamuda Land sẵn sàng hỗ trợ bạn thông tin bảng giá và chính sách mới nhất.", sender: "oa", time: "10:01" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage = { text: inputValue, sender: "user", time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: "Dạ, chuyên viên tư vấn sẽ liên hệ lại với bạn ngay ạ. Bạn có thể để lại số điện thoại để được hỗ trợ nhanh nhất nhé.",
          sender: "oa",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1500);
  };

  return (
    <div className="fixed bottom-24 md:bottom-28 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-80 md:w-96 bg-white rounded-2xl shadow-2xl mb-4 overflow-hidden border border-gray-100 flex flex-col"
            style={{ height: "480px" }}
          >
            <div className="p-4 flex items-center justify-between text-white" style={{ background: "#0068FF" }}>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center p-1">
                    <img src="https://images.unsplash.com/photo-1560518846-bc5b4b1a62cc?q=80&w=150&auto=format&fit=crop" alt="Artisan Park" className="w-full h-full rounded-full object-cover" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-bold text-sm">Artisan Park Official</h3>
                  <p className="text-xs text-white/80">Chúng tôi thường trả lời trong vài phút</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 bg-gray-50 p-4 overflow-y-auto flex flex-col gap-3">
              <div className="text-center text-xs text-gray-400 my-2">Hôm nay</div>

              {messages.map((msg, idx) => (
                <div key={idx} className={`flex max-w-[85%] ${msg.sender === "user" ? "ml-auto justify-end" : "mr-auto justify-start"}`}>
                  {msg.sender === "oa" && (
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0 mr-2 mt-auto mb-1 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1560518846-bc5b4b1a62cc?q=80&w=150&auto=format&fit=crop" alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <div
                      className={`px-4 py-2 rounded-2xl text-sm shadow-sm ${
                        msg.sender === "user" ? "bg-[#E5EFFF] text-black rounded-br-none" : "bg-white text-gray-800 rounded-bl-none border border-gray-100"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className={`text-[10px] text-gray-400 mt-1 ${msg.sender === "user" ? "text-right" : "text-left ml-2"}`}>{msg.time}</span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 bg-white border-t border-gray-100">
              <div className="flex items-center gap-2">
                <button className="text-gray-400 hover:text-gray-600">
                  <MoreHorizontal size={20} />
                </button>
                <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-2 border border-transparent focus-within:border-[#0068FF]/30 transition-colors">
                  <input
                    type="text"
                    placeholder="Nhập tin nhắn..."
                    className="w-full bg-transparent outline-none text-sm text-gray-700"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  />
                  <button className="text-gray-400 hover:text-gray-600 ml-2">
                    <Smile size={18} />
                  </button>
                  <button className="text-gray-400 hover:text-gray-600 ml-2">
                    <Paperclip size={18} />
                  </button>
                </div>
                <button
                  onClick={handleSend}
                  className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${inputValue.trim() ? "text-[#0068FF] bg-[#E5EFFF]" : "text-gray-400 bg-gray-100"}`}
                >
                  <Send size={18} className={inputValue.trim() ? "ml-1" : ""} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300 relative group"
          style={{ background: "#0068FF" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        >
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="text-[10px] text-white font-bold">1</span>
          </div>
          <MessageCircle className="text-white" size={24} />

          <div className="absolute right-full mr-4 bg-white px-3 py-1.5 rounded-lg shadow-lg text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity text-gray-800 border border-gray-100">
            Chat ngay với chúng tôi!
            <div className="absolute top-1/2 -right-1.5 transform -translate-y-1/2 w-3 h-3 bg-white rotate-45 border-t border-r border-gray-100"></div>
          </div>
        </motion.button>
      )}
    </div>
  );
}

export default function Artisan() {
  return (
    <div className="min-h-screen">
      <MarqueeBanner />
      <HeroSection />
      <ProjectSpecs />
      <LocationConnectivity />
      <RentalGuarantee />
      <MarketPotential />
      <LifestyleAmenities />
      <FloorPlans />
      <ProgressGallery />
      <ExclusiveOffer />
      <FAQSection />
      <ContactForm />
      {/* <Footer /> */}
      <StickyCTA />
      <ZaloChatWidget />
    </div>
  );
}
