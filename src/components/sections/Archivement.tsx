"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const AWARDS = [
  { id: 1, title: "Top 10 Sàn giao dịch Bất động sản xuất sắc", image: "/images/awards/award-1.webp" },
  { id: 2, title: "Đại lý phân phối chiến lược tiêu biểu", image: "/images/awards/award-2.webp" },
  { id: 3, title: "Thương hiệu uy tín ngành Bất động sản", image: "/images/awards/award-3.webp" },
  { id: 4, title: "Đối tác phân phối xuất sắc nhất năm", image: "/images/awards/award-4.webp" },
];

export default function Archivement() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#020110] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Thành tựu & Giải thưởng
          </h2>
          <div className="w-20 h-1 bg-primary-400 mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto font-light leading-relaxed">
            Những nỗ lực không ngừng nghỉ của Đông Hoà Property đã được ghi nhận qua nhiều giải thưởng và bằng khen danh giá, minh chứng cho uy tín và chất lượng dịch vụ của chúng tôi.
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={32}
          grabCursor={true}
          loop={true}
          slidesPerView={1}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-16 pt-4"
        >
          {AWARDS.map((award) => (
            <SwiperSlide key={award.id}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 p-2 group">
                <div className="relative w-full h-full overflow-hidden rounded-lg">
                  <Image src={award.image} alt={award.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
