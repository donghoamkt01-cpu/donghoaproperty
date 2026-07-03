"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Card from "./card";
import Container from "@/components/ui/Container";
import { ChevronLeft, ChevronRight } from "lucide-react";

const data = {
  _key: "testimonial",
  _type: "testimonial",
  title: "Khách hàng nói gì về <span class='text-primary'><br />Đông Hoà</span> property",

  description: "Những lời chứng thực từ nhà đầu tư",
  items: [
    {
      quote: "Đông Hòa giúp tôi tìm được dự án phù hợp với ngân sách và mục tiêu đầu tư.",
      authorName: "Trần Minh Hải",
      authorTitle: "Nhà đầu tư, Hà Nội",
      logoSrc: "/images/webflow.webp",
    },
    {
      quote: "Pháp lý minh bạch, tư vấn nhiệt tình. Tôi rất yên tâm khi giao dịch qua hệ thống của Đông Hòa Property.",
      authorName: "Nguyễn Thị Lan",
      authorTitle: "Khách hàng cá nhân, TP.HCM",
      logoSrc: "/images/relume.webp",
    },
    {
      quote: "Tiến độ dự án luôn được cập nhật liên tục. Đội ngũ hỗ trợ thủ tục vay vốn rất nhanh chóng và linh hoạt.",
      authorName: "Lê Văn Tuấn",
      authorTitle: "Kinh doanh tự do, Đà Nẵng",
      logoSrc: "/images/webflow.webp",
    },
  ],
};

const ActionButton = ({ onClick, Icon }: { onClick: () => void; Icon: any }) => {
  return (
    <button
      onClick={onClick}
      className="w-12 h-12 cursor-pointer flex items-center justify-center border border-[#0A050126] rounded-md hover:bg-gray-50 transition-colors bg-white "
      aria-label="Previous slide"
    >
      <span className="material-symbols-outlined text-[#0A0501] text-icon-sm">
        <Icon />
      </span>
    </button>
  );
};

export default function Testimonial({ data: _ }: { data?: any }) {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <Container>
      <div className="flex w-full flex-col lg:flex-row gap-10 lg:gap-20 items-center">
        {/* Left Side: Text */}
        <div className="flex flex-1 flex-col gap-4 lg:pb-24 lg:text-left text-center">
          <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] leading-[120%] tracking-[-1%] font-bold" dangerouslySetInnerHTML={{ __html: data.title }} />
          <p className="text-[18px] lg:text-[20px] leading-[150%] font-normal">{data.description}</p>
        </div>

        {/* Right Side: Swiper */}
        <div className="flex-1 w-full relative overflow-hidden">
          <div className="w-full">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={30}
              slidesPerView={1}
              onSwiper={(swiper) => setSwiperInstance(swiper)}
              loop
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                el: ".custom-pagination",
                bulletClass: "swiper-pagination-bullet m-0 w-2 h-2 rounded-full inline-block cursor-pointer transition-all opacity-20",
                bulletActiveClass: "swiper-pagination-bullet-active !w-2 !h-2",
              }}
              className="pb-8! lg:pb-24! opacity-100" // Extra padding for custom arrows
            >
              {data.items?.map((testimonial: any, index: number) => (
                <SwiperSlide key={index} className="h-auto">
                  <div className=" mx-auto">
                    <Card {...testimonial} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation & Pagination */}
            <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between  z-10 mt-8">
              {/* Pagination Dots */}
              <div className="custom-pagination flex gap-2 items-center"></div>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-4">
                <ActionButton onClick={() => swiperInstance?.slidePrev()} Icon={ChevronLeft} />
                <ActionButton onClick={() => swiperInstance?.slideNext()} Icon={ChevronRight} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
