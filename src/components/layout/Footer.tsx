"use client";

import { FooterLogo, HeroBg } from "@/assets";
import Image from "next/image";
import Link from "next/link";
import { BiLogoFacebook, BiLogoLinkedin, BiLogoYoutube, BiMailSend, BiMapPin, BiPhone } from "react-icons/bi";

const FOOTER_DATA = {
  company: {
    name: "ĐÔNG HOÀ PROPERTY",
    description: "Đông Hòa là thương hiệu hàng đầu trong lĩnh vực bất động sản, tập trung vào việc phân phối, tư vấn đầu tư và quản lý các dự án đa dạng, từ căn hộ cao cấp đến khu đô thị kiểu mẫu.",
    contact: [
      {
        icon: BiMapPin,
        content: "113 - 115 Ung Văn Khiêm, Phường Bình Thạnh, TP Hồ Chí Minh",
      },
      { icon: BiPhone, content: "0935.23.23.39" },
      { icon: BiMailSend, content: "info@donghoa.vn" },
    ],
    socials: [
      { icon: BiLogoFacebook, href: "#", label: "Facebook" },
      { icon: BiLogoYoutube, href: "#", label: "Youtube" },
      { icon: BiLogoLinkedin, href: "#", label: "LinkedIn" },
    ],
  },
  navigation: {
    "Công ty": [
      { label: "Về chúng tôi", href: "/ve-chung-toi" },
      { label: "Tầm nhìn & Sứ mệnh", href: "/ve-chung-toi#tam-nhin" },
      { label: "Đội ngũ cốt lõi", href: "/ve-chung-toi#doi-ngu" },
      { label: "Đối tác chiến lược", href: "/ve-chung-toi#doi-tac" },
      { label: "Tuyển dụng", href: "/tuyen-dung" },
      { label: "Liên hệ", href: "/lien-he" },
    ],
    "Sản phẩm": [
      { label: "Căn hộ cao cấp", href: "/du-an?type=can-ho-cao-cap" },
      { label: "Nhà phố thương mại", href: "/du-an?type=nha-pho-thuong-mai" },
      { label: "Biệt thự", href: "/du-an?type=biet-thu" },
      { label: "Biệt thự nghỉ dưỡng", href: "/du-an?type=biet-thu-nghi-duong" },
    ],
    "Dịch vụ": [
      { label: "Phân phối dự án", href: "/dich-vu/phan-phoi-du-an" },
      { label: "Tư vấn đầu tư", href: "/dich-vu/tu-van-dau-tu" },
      { label: "Quản lý tài sản", href: "/dich-vu/quan-ly-tai-san" },
      { label: "Thẩm định pháp lý", href: "/dich-vu/tham-dinh-phap-ly" },
    ],
    "Truyền thông": [
      { label: "Tin tức thị trường", href: "/tin-tuc" },
      { label: "Tin dự án", href: "/tin-tuc" },
      { label: "Cẩm nang đầu tư", href: "/tin-tuc" },
      { label: "Thư viện hình ảnh", href: "/tin-tuc" },
    ],
  },
  legal: {
    copyright: "© 2026 DongHoa Property. All rights reserved.",
    links: [
      { label: "Chính sách bảo mật", href: "/chinh-sach-bao-mat" },
      { label: "Điều khoản dịch vụ", href: "/dieu-khoan-dich-vu" },
      { label: "Chính sách cookie", href: "/chinh-sach-cookie" },
      { label: "Miễn trừ trách nhiệm", href: "/mien-tru-trach-nhiem" },
    ],
  },
};

export default function Footer() {
  const { company, navigation, legal } = FOOTER_DATA;

  return (
    <footer className="bg-[#020110] relative overflow-hidden text-[#708090]">
      {/* Decorative background elements */}
      <div className="absolute inset-0">
        <Image src={HeroBg} alt="anh background donghoa property" fill className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-b from-[#0A0B10]/70 via-[#0A0B10]/50 to-[#0A0B10]/80" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <Link href="/">
              <div className="relative h-44 w-52 block mb-4">
                <Image src={FooterLogo} alt={company.name} fill className="object-center block mx-auto brightness-0 invert" priority />
              </div>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-8 font-light pr-4">{company.description}</p>

            <div className="space-y-5 text-sm font-light">
              {company.contact.map((item, index) => (
                <div key={index} className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary-400/20 transition-all duration-300 shrink-0">
                    <item.icon className="text-gray-400 group-hover:text-primary-400 transition-colors" size={18} />
                  </div>
                  <span className="mt-2.5 text-gray-400 group-hover:text-gray-200 transition-colors leading-tight">{item.content}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(navigation).map(([title, links]) => (
              <div key={title} className="col-span-1">
                <h4 className="text-white text-lg font-bold mb-6 tracking-wide" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {title}
                </h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-gray-400 hover:text-primary-400 transition-all duration-300 text-sm font-light inline-flex items-center group">
                        <span className="w-0 group-hover:w-2 h-px bg-primary-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between pt-8 border-t border-white/10 gap-6">
          <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-8 order-2 lg:order-1 w-full lg:w-auto">
            <div className="text-gray-500 text-sm font-light text-center lg:text-left">{legal.copyright}</div>

            <div className="hidden lg:block w-1 h-1 rounded-full bg-gray-600"></div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {legal.links.map((link) => (
                <Link key={link.label} href={link.href} className="text-gray-500 hover:text-white transition-colors text-sm font-light">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex gap-4 order-1 lg:order-2">
            {company.socials.map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary-400 hover:text-white transition-all duration-300 hover:-translate-y-1"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
