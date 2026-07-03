import LatestPosts from "@/components/post/LatestPosts";
import AboutUs from "@/components/sections/AboutUs";
import Sustainability from "@/components/sections/Archivement";
import Contact from "@/components/sections/contact";
import CorePillars from "@/components/sections/CorePillars";
import CTA from "@/components/sections/CTA";
import FAQ from "@/components/sections/FAQ";
import Hero from "@/components/sections/Hero";
import Partner from "@/components/sections/Partner";
import ProjectPortfolio from "@/components/sections/Projects";
import Testimonial from "@/components/sections/testimonial";

export default async function Homepage() {
  return (
    <>
      <Hero />
      <AboutUs />
      <CorePillars />
      <ProjectPortfolio />
      <CTA />
      <Sustainability />
      <Testimonial />
      <LatestPosts />
      <Partner />
      <FAQ />
      <Contact />
    </>
  );
}

const pages = [
  {
    slug: "home",
    title: "Trang Chủ",
    locale: "vi",
    metadata: {
      title: "Đông Hoà Property - Công Ty Bất Động Sản Uy Tín Hàng Đầu Việt Nam",
      description: "Chuyên phân phối căn hộ chung cư và bất động sản hạng sang tại TP.HCM. Tư vấn tận tâm, pháp lý minh bạch.",
      keywords: ["bất động sản", "căn hộ cao cấp", "mua nhà hcm"],
      canonicalUrl: "https://donghoaproperty.com/vi",
      noIndex: false,
      openGraphImage: {
        url: "https://donghoaproperty.com/images/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Awafood Real Estate Home",
      },
    },
  },
  {
    slug: "du-an/vinhomes-golden-river",
    title: "Vinhomes Golden River",
    locale: "vi",
    metadata: {
      title: "Căn Hộ Vinhomes Golden River Quận 1",
      description: "Sở hữu căn hộ hạng sang vị trí độc tôn ven sông Sài Gòn. Tiện ích chuẩn 5 sao, bàn giao nội thất cao cấp.",
      keywords: ["Vinhomes Golden River", "Căn hộ quận 1", "Bất động sản hạng sang"],
      canonicalUrl: "https://donghoaproperty.com/vi/du-an/vinhomes-golden-river",
      noIndex: false,
      openGraphImage: {
        url: "https://donghoaproperty.com/images/og-vinhomes.jpg",
        width: 1200,
        height: 630,
        alt: "Phối cảnh dự án Vinhomes Golden River",
      },
    },
  },
  {
    slug: "bi-mat-noi-bo",
    title: "Trang Nội Bộ",
    locale: "vi",
    metadata: {
      title: "Trang quản trị",
      description: "Không hiển thị cho người dùng",
      noIndex: true,
      canonicalUrl: "https://donghoaproperty.com/vi/admin",
    },
  },
];
