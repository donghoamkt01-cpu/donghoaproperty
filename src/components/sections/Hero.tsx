"use client";
import { ChevronDown } from "lucide-react";
import { m, LazyMotion, domAnimation } from "framer-motion";
import Image from "next/image";
import { HeroBg } from "@/assets";

const data = {
  title: {
    line1: "Đông Hoà Property",
    line2: "Kiến tạo giá trị - Nâng tầm chuẩn sống",
  },
  description: "Đồng hành cùng bạn trên hành trình sở hữu bất động sản chất lượng, pháp lý minh bạch và tiềm năng sinh lời bền vững.",
  buttons: {
    outline: "KHÁM PHÁ DỰ ÁN",
    container: "NHẬN TƯ VẤN NGAY",
  },
};

export default function Hero({ data: _ }: { data?: any }) {
  return (
    <LazyMotion features={domAnimation}>
      <section className="relative h-[calc(100dvh-80px)]  w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image src={HeroBg} alt="anh background donghoa property" fill className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-b from-[#0A0B10]/70 via-[#0A0B10]/50 to-[#0A0B10]/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-6xl mx-auto md:px-8 px-4 text-center">
            <m.h1 initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} className="text-white mb-8">
              <div className="lg:text-7xl md:text-5xl text-4xl text-primary-500 font-bebas-neue mb-8 tracking-wide">{data.title.line1}</div>
              <div className="lg:text-5xl md:text-5xl text-3xl font-poppins">{data.title.line2}</div>
            </m.h1>

            <m.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              style={{ fontFamily: "'Montserrat', sans-serif" }}
              className="text-white/70 lg:text-xl md:text-lg text-base mb-12 max-w-3xl mx-auto tracking-wide"
            >
              {data.description}
            </m.p>

            {/* CTA Buttons */}
            <m.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, delay: 0.9 }} className="flex md:flex-row flex-col gap-6 justify-center">
              <button
                className="px-10 py-4 cursor-pointer border-2 md:text-base text-sm border-white/30 text-white hover:border-white hover:bg-white/10 transition-all duration-300"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  letterSpacing: "1px",
                }}
              >
                {data.buttons.outline}
              </button>
              <button
                className="px-10 py-4 bg-primary-500 cursor-pointer text-white md:text-base text-sm hover:bg-primary-500/80 transition-all duration-300"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  letterSpacing: "1px",
                }}
              >
                {data.buttons.container}
              </button>
            </m.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }} className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex flex-col items-center">
            <div className="w-px h-20 bg-linear-to-b from-transparent via-primary-500 to-transparent mb-4" />
            <m.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
              <ChevronDown className="text-primary-500" size={32} />
            </m.div>
          </div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
