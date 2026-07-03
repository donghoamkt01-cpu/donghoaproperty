"use client";

import type { ReactNode } from "react";

import { m, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";
import { LatienHero, LatienLogo } from "./assets";
import Image from "next/image";
import SectionTitle from "./SectionTitle";

const PLACEHOLDER = "https://placehold.co";
const PAGE_X = "px-5 sm:px-8 xl:px-[135px]";

const navItems = [
  { label: "TỔNG QUAN", href: "#tong-quan", active: true },
  { label: "VỊ TRÍ", href: "#vi-tri" },
  { label: "TIỆN ÍCH", href: "#tien-ich" },
  { label: "BÀN GIAO", href: "#ban-giao" },
  { label: "SẢN PHẨM", href: "#san-pham" },
  { label: "CHÍNH SÁCH", href: "#chinh-sach" },
  { label: "HÌNH ẢNH & VIDEO", href: "#hinh-anh-video", wide: true },
];

const overviewItems = [
  {
    title: "Tên dự án:",
    content: <ImageBlock src={`${PLACEHOLDER}/326x38`} alt="La Tiên Villa" className="mt-2 h-9 w-80 max-w-full" />,
  },
  {
    title: "Vị trí:",
    content: (
      <div className="mt-2 max-w-96 text-neutral-600 text-base font-medium font-['Inter']">
        Trần Phú (nối dài), Phường Bắc Nha Trang,
        <br />
        Khánh Hòa
      </div>
    ),
  },
  {
    title: "Chủ đầu tư:",
    content: (
      <>
        <div className="inline ml-2 text-neutral-600 text-base font-medium font-['Inter']">Công ty Cổ phần Vega City </div>
        <ImageBlock src={`${PLACEHOLDER}/326x41`} alt="Chủ đầu tư Vega City" className="mt-2 h-10 w-80 max-w-full" />
      </>
    ),
    inlineTitle: true,
  },
  {
    title: "Đồng phát triển:",
    content: <ImageBlock src={`${PLACEHOLDER}/326x54`} alt="Đơn vị đồng phát triển" className="mt-2 h-14 w-80 max-w-full" />,
  },
];

const overviewStats = [
  {
    title: "Loại hình kiến trúc:",
    content: <div className="mt-2 text-neutral-600 text-base font-medium font-['Inter']">Villa đơn lập & Villa song lập</div>,
  },
  {
    title: "6 dòng sản phẩm:",
    content: (
      <div className="mt-2 text-neutral-600 text-base font-medium font-['Inter']">
        Central Villa, Nature Villa, Hidden Villa, <br className="hidden sm:block" />
        Garden Villa,Oceanview villa, Villa Dốc Hoa
      </div>
    ),
  },
  {
    title: "Số lượng:",
    content: (
      <div className="mt-2 flex items-baseline">
        <span className="text-red-900 text-5xl font-bold font-['UTM_Helve']">668</span>
        <span className="ml-2 text-black text-base font-medium font-['Inter']"> căn</span>
      </div>
    ),
  },
  {
    title: "Dự kiến nhận nhà:",
    content: <div className="mt-2 text-red-900 text-5xl font-bold font-['UTM_Helve']">2026</div>,
  },
];

const formFields = [
  { label: "Họ và tên", autoComplete: "name" },
  { label: "Số điện thoại", autoComplete: "tel", inputMode: "tel" as const },
  { label: "Email", autoComplete: "email", type: "email" },
];
const consultationImages = ["379x253", "380x253", "379x253"];
const locationHighlights = [
  ["Bến du thuyền Ana Marina:", " 5 phút"],
  ["Tháp Bà Ponagar:", " 8 phút"],
  ["Trung tâm TP. Nha Trang, Chợ Đầm, Tháp Bà Ponagar:", " 10 phút", "bold"],
  ["Tới trục đường Trần Phú:", " 15 phút"],
  ["Sân bay quốc tế Cam Ranh:", " 45 phút"],
  ["Các resort 5 sao, khu vui chơi biển, CLB thể thao dưới nước:", " trong bán kính 5 km"],
  ["Trung tâm thành phố:", " 8 km"],
  ["Sân bay quốc tế Cam Ranh:", " 44 km"],
];

const utilityGroups = [
  {
    label: "Không gian văn hóa & nghệ thuật đẳng cấp",
    className: "lg:col-span-3 lg:mx-auto",
    images: ["335x251", "453x251", "334x251"],
  },
  {
    label: "Hệ sinh thái biển & thiên nhiên mở rộng",
    images: ["364x249", "333x250"],
  },
  {
    label: "Chuỗi tiện ích giải trí & thương mại",
    images: ["441x250"],
  },
  {
    label: "Chuỗi tiện ích giải trí & thương mại",
    className: "lg:col-span-3 lg:mx-auto",
    images: ["577x324", "577x324"],
  },
];

const galleryImages = ["379x284", "379x284", "380x284", "379x284", "379x284", "379x284"];
const handoverSingleVilla = ["574x287", "574x287", "575x287", "575x287"];
const handoverDuplexVilla = ["575x325", "575x325", "576x325", "575x324", "575x333", "575x333"];
const productImages = ["374x211", "374x211", "374x210", "374x210", "374x211", "374x212"];
const conceptImages = ["380x427", "379x427", "379x426", "380x427", "379x427", "379x425"];
const policyImages = ["577x324", "577x324"];
const policyBottomImages = ["578x325", "578x325"];
const MOTION_VIEWPORT = { once: true, amount: 0.18, margin: "0px 0px -80px 0px" };

type RevealDirection = "up" | "down" | "left" | "right" | "none";

function getRevealOffset(direction: RevealDirection, distance: number) {
  if (direction === "left") return { x: -distance, y: 0 };
  if (direction === "right") return { x: distance, y: 0 };
  if (direction === "down") return { x: 0, y: -distance };
  if (direction === "none") return { x: 0, y: 0 };

  return { x: 0, y: distance };
}

function Reveal({ children, className, delay = 0, direction = "up", distance = 28 }: { children: ReactNode; className?: string; delay?: number; direction?: RevealDirection; distance?: number }) {
  const prefersReducedMotion = useReducedMotion();
  const offset = getRevealOffset(direction, distance);

  return (
    <m.div
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, ...offset }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}

function ImageBlock({ src, alt, className, imgClassName, loading = "lazy" }: { src: string; alt: string; className?: string; imgClassName?: string; loading?: "eager" | "lazy" }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={cn("object-cover", className, imgClassName)} src={src} alt={alt} loading={loading} decoding="async" draggable={false} />;
}

function CTAButton({ children, className }: { children: ReactNode; className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.button
      type="button"
      className={cn(
        "inline-flex min-h-9 w-full max-w-80 cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-r from-orange-700 to-yellow-900 px-4 py-2.5 text-center",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-100",
        className,
      )}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              y: -2,
              scale: 1.015,
              boxShadow: "0 14px 28px rgba(124,45,18,0.24)",
            }
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <span className="text-white text-sm sm:text-base font-medium font-['Inter'] leading-6">{children}</span>
      <span className="relative size-4 origin-top-left rotate-90 overflow-hidden">
        <m.span
          className="absolute left-[5.73px] top-[4px] h-2 w-[4.93px] bg-white"
          animate={prefersReducedMotion ? undefined : { y: [0, 2, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </m.button>
  );
}

function ImageGrid({ images, cols = "lg:grid-cols-3", imageClassName }: { images: string[]; cols?: string; imageClassName?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2", cols)}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
    >
      {images.map((size, index) => (
        <m.div
          key={`${size}-${index}`}
          className="group overflow-hidden rounded-xl shadow-[0_16px_38px_rgba(84,84,84,0.12)]"
          variants={{
            hidden: { opacity: 0, y: 24, scale: 0.98 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
          }}
          whileHover={prefersReducedMotion ? undefined : { y: -5 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <ImageBlock
            src={`${PLACEHOLDER}/${size}`}
            alt={`La Tiên Villa ${index + 1}`}
            className={cn("h-56 w-full rounded-xl transition-transform duration-700 group-hover:scale-[1.035] sm:h-64 lg:h-full", imageClassName)}
          />
        </m.div>
      ))}
    </m.div>
  );
}

function OverviewField({ item }: { item: (typeof overviewItems)[number] }) {
  return (
    <Reveal distance={18}>
      <div className={cn("text-orange-700 text-base font-bold font-['Inter']", item.inlineTitle && "inline")}>{item.title}</div>
      {item.content}
    </Reveal>
  );
}

function LocationList() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      className="mb-7 w-full max-w-[603px] leading-relaxed"
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.05 } },
      }}
    >
      {locationHighlights.map(([label, value, emphasis], index) => (
        <m.div
          key={`${label}-${index}`}
          className="text-neutral-600 text-base font-normal font-['Inter']"
          variants={{
            hidden: { opacity: 0, x: -14 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
          }}
        >
          <span>✦ </span>
          <span className={emphasis === "bold" ? "font-bold" : "font-semibold"}>{label}</span>
          <span>{value}</span>
        </m.div>
      ))}
    </m.div>
  );
}

export default function Latien() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="w-full bg-stone-100 text-neutral-600">
      <h1 className="sr-only">La Tiên Villa Nha Trang - Biệt thự compound hạng sang do Đông Hòa Property tư vấn</h1>
      <div className="mx-auto flex w-full max-w-360 flex-col bg-stone-100">
        <m.header
          className="flex w-full flex-col gap-3 bg-white px-5 py-3 lg:h-20 lg:flex-row lg:items-center lg:justify-between lg:px-35 lg:py-0"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -18 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image className="size-16 shrink-0 lg:size-20" src={LatienLogo} alt="La Tiên Villa logo" />
          <nav className="no-scrollbar flex w-full items-center gap-7 overflow-x-auto pb-1 lg:w-auto lg:gap-15 lg:overflow-visible lg:pb-0">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "shrink-0 text-center text-base font-normal font-['UTM_Bebas'] cursor-pointer transition-colors duration-300 hover:text-neutral-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-700 focus-visible:ring-offset-4",
                  item.active ? "text-neutral-600" : "text-yellow-700",
                  item.wide && "w-20 leading-tight",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </m.header>

        <m.section
          id="hero"
          className="relative h-[430px] w-full scroll-mt-24 sm:h-[560px] lg:h-[732px]"
          aria-label="La Tiên Villa Nha Trang"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image className="h-full w-full" src={LatienHero} alt="Toàn cảnh La Tiên Villa" loading="eager" />
          <m.div initial={prefersReducedMotion ? false : { opacity: 0 }} animate={prefersReducedMotion ? undefined : { opacity: 1 }} transition={{ duration: 0.9, delay: 0.18 }} />
        </m.section>

        <section className="relative w-full overflow-hidden" aria-label="Tổng quan La Tiên Villa">
          <ImageBlock className="absolute inset-x-0 top-0 h-full w-full" src={`${PLACEHOLDER}/1440x1152`} alt="Nền giới thiệu La Tiên Villa" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-100 to-stone-100/0" />

          <div className={cn("relative z-10 flex flex-col gap-10 pt-10 lg:flex-row lg:justify-between lg:gap-16 lg:pt-[35px]", PAGE_X)}>
            <Reveal className="relative flex w-full flex-col pt-20 lg:max-w-[512px] lg:pt-[140px]" direction="left" delay={0.05}>
              {/* <Image className="h-full w-full" src={LatienLogo} alt="Toàn cảnh La Tiên Villa" loading="eager" /> */}
              <Image className="absolute left-1/2 -top-[15px] size-24 -translate-x-1/2 lg:left-[196px] lg:size-28 lg:translate-x-0" src={LatienLogo} alt="Biểu tượng La Tiên Villa" />
              <div className="mb-10 text-justify text-neutral-600 text-base font-normal font-['Inter'] lg:mb-[92px]">
                <span className="text-red-900 font-medium">La Tiên Villa</span>
                <span className="text-yellow-700">
                  {
                    " - Khu biệt thự compound hạng sang sở hữu địa thế “tựa sơn - hướng thủy” hiếm có ngay trục đường Trần Phú nối dài. Với pháp lý chuẩn chỉnh, xây dựng đồng bộ rất đẹp, tiện ích resort 5 sao hiện hữu, gia chủ toàn quyền sử dụng ở hoặc cho thuê!"
                  }
                </span>
              </div>
              <div className="mb-4 text-justify text-neutral-600 text-base font-normal font-['Inter']">
                <span className="text-red-900">✦</span>
                <span> Biệt thự </span>
                <span className="text-red-900 font-medium">1 trệt 2 lầu</span>
                <span> | Bàn giao </span>
                <span className="text-red-900 font-medium">full nội thất</span>
                <span> cao cấp châu Âu </span>
                <span className="text-red-900">✦</span>
                <span> </span>
                <span className="text-red-900 font-medium">3PN</span>
                <span> | 1 phòng khách | 1 phòng bếp | hồ bơi | chỗ đậu ô tô </span>
                <span className="text-red-900">✦</span>
                <span> Quy hoạch </span>
                <span className="text-red-900 font-medium">2 mặt tiền</span>
                <span>
                  {" rất thoáng - Sở hữu 3 bãi tắm riêng biệt và duy nhất ở nội đô. "}
                  <br />
                </span>
                <span className="text-red-900">✦</span>
                <span> Thanh toán 5% ký HĐMB với nhiều ưu đãi hấp dẫn sắp tới. </span>
              </div>
              <CTAButton className="mt-7">LIÊN HỆ ĐỂ ĐƯỢC TƯ VẤN NGAY</CTAButton>
            </Reveal>

            <Reveal className="w-full lg:max-w-[577px] lg:pt-[73px]" direction="right" delay={0.18}>
              <div className="flex w-full items-center justify-center overflow-hidden rounded-2xl p-[5px] outline outline-2 outline-offset-[-2px] outline-neutral-600">
                <ImageBlock className="aspect-[563/345] h-auto w-full rounded-xl" src={`${PLACEHOLDER}/563x345`} alt="Phối cảnh biệt thự La Tiên" />
              </div>
            </Reveal>
          </div>

          <div id="tong-quan" className={cn("relative z-10 mt-16 scroll-mt-24 pb-16 lg:mt-[120px] lg:pb-20", PAGE_X)}>
            <Reveal
              className="relative mx-auto min-h-0 w-full max-w-[1169px] overflow-hidden rounded-t-[48px] rounded-b-[80px] bg-zinc-300 px-5 py-12 shadow-[0px_4px_10px_4px_rgba(84,84,84,0.20)] sm:px-10 lg:min-h-[1286px] lg:rounded-t-[80px] lg:rounded-b-[205px] lg:px-[98px] lg:pt-20"
              distance={40}
            >
              <ImageBlock className="absolute inset-x-0 bottom-0 z-0 h-[42%] w-full" src={`${PLACEHOLDER}/1169x658`} alt="Nền tổng quan dự án" />
              <ImageBlock className="absolute inset-0 z-0 h-full w-full opacity-70" src={`${PLACEHOLDER}/835x1169`} alt="Hoa văn tổng quan dự án" />
              <div className="relative z-10 flex flex-col items-center">
                <SectionTitle title="TỔNG QUAN DỰ ÁN" lineClassName="w-80 outline-[3px]" />

                <div className="mt-10 grid w-full grid-cols-1 gap-10 lg:grid-cols-2">
                  <div className="flex flex-col gap-[30px]">
                    {overviewItems.map((item) => (
                      <OverviewField key={item.title} item={item} />
                    ))}
                  </div>
                  <div className="flex flex-col gap-[30px] lg:pl-[100px]">
                    {overviewStats.map((item) => (
                      <div key={item.title}>
                        <div className="text-orange-700 text-base font-bold font-['Inter']">{item.title}</div>
                        {item.content}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="hinh-anh-video" className="relative flex w-full scroll-mt-24 flex-col items-center pb-16 lg:pb-[100px]" aria-label="Hình ảnh và đăng ký tư vấn La Tiên Villa">
          <div className="relative mt-12 min-h-[760px] w-full lg:mt-[100px] lg:h-[810px] lg:min-h-0">
            <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1440x810`} alt="Nền đăng ký tư vấn La Tiên" />
            <div className={cn("relative z-10 flex h-full flex-col justify-end gap-8 py-12 lg:justify-start lg:py-0", PAGE_X)}>
              <div className="grid grid-cols-1 gap-4 pt-10 sm:grid-cols-3 lg:pt-[255px]">
                {consultationImages.map((size, index) => (
                  <ImageBlock key={`${size}-${index}`} className="aspect-[379/253] h-auto w-full rounded-[20px]" src={`${PLACEHOLDER}/${size}`} alt={`Hình tư vấn La Tiên ${index + 1}`} />
                ))}
              </div>
              <ImageBlock className="mx-auto h-16 w-28 lg:mt-[16px]" src={`${PLACEHOLDER}/105x63`} alt="Logo trang trí La Tiên" />
              <div className="mx-auto flex w-full max-w-[1170px] flex-col items-center gap-4">
                <div className="max-w-[892px] text-center text-stone-100 text-base font-bold font-['Inter']">
                  Để lại thông tin bên dưới để ĐÔNG HÒA tư vấn & gửi trọn bộ thông tin La Tiên Villa nhanh nhất cho Quý anh chị nhé!
                </div>
                <m.form
                  aria-label="Đăng ký tư vấn La Tiên Villa"
                  className="mt-4 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[30px]"
                  onSubmit={(event) => event.preventDefault()}
                  initial={prefersReducedMotion ? false : "hidden"}
                  whileInView={prefersReducedMotion ? undefined : "visible"}
                  viewport={MOTION_VIEWPORT}
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.07 } },
                  }}
                >
                  {formFields.map((field) => (
                    <m.input
                      key={field.label}
                      aria-label={field.label}
                      placeholder={field.label}
                      autoComplete={field.autoComplete}
                      inputMode={field.inputMode}
                      type={field.type ?? "text"}
                      className="h-10 w-full rounded-[10px] border-2 border-white/20 bg-white/5 px-6 text-white text-base font-medium font-['Inter'] leading-6 placeholder:text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-sm transition-colors duration-300 focus:border-white/50 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
                      variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
                      }}
                    />
                  ))}
                  <CTAButton className="max-w-none bg-neutral-600 from-neutral-600 to-neutral-600">ĐĂNG KÍ TƯ VẤN NGAY</CTAButton>
                </m.form>
                <div className="mt-4 text-center text-stone-100 text-base font-bold font-['Inter'] lg:mt-[30px]">HOT LINE : 090 671 23 68 </div>
              </div>
            </div>
          </div>
        </section>

        <section id="vi-tri" className="relative min-h-[1053px] w-full scroll-mt-24 overflow-hidden" aria-label="Vị trí hội tụ La Tiên Villa">
          <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1440x1053`} alt="Nền vị trí hội tụ" />
          <div className={cn("relative z-10 pt-14", PAGE_X)}>
            <SectionTitle title="VỊ TRÍ HỘI TỤ" subtitle='"Rừng - Biển - Phố thị"' />

            <div className="mt-9 flex flex-col items-start gap-10 lg:flex-row lg:gap-20">
              <Reveal className="relative flex w-full flex-col pt-5 lg:max-w-96" direction="left">
                <div className="absolute left-0 top-0 h-28 w-8 text-orange-700 text-8xl font-normal font-['Bebas_Neue']">“</div>
                <div className="mb-10 mt-[60px] text-justify text-neutral-600 text-base font-medium font-['Inter']">
                  Thế đất peninsula tạo ra một vi khí hậu riêng biệt với không khí trong lành quanh năm. Gió biển từ ba hướng thổi vào tạo nên luồng khí tự nhiên mát mẻ, giúp điều hòa nhiệt độ một
                  cách tự nhiên. Đây chính là “quà tặng trời ban” mà La Tiên Villa Nha Trang mang lại – sự kết hợp hoàn hảo giữa khí hậu ôn hòa, vịnh biển thơ mộng, núi rừng hùng vĩ và hệ sinh thái
                  rừng nguyên sinh phong phú.
                </div>
                <ImageBlock className="aspect-[424/529] h-auto w-full" src={`${PLACEHOLDER}/424x529`} alt="Vị trí La Tiên Villa" />
              </Reveal>

              <Reveal className="flex w-full flex-1 flex-col" direction="right" delay={0.12}>
                <ImageBlock
                  className="mb-10 aspect-[646/364] h-auto w-full rounded-tl-[60px] rounded-tr-3xl rounded-bl-3xl rounded-br-[60px] lg:mb-14 lg:rounded-tl-[90px] lg:rounded-br-[90px]"
                  src={`${PLACEHOLDER}/646x364`}
                  alt="Bản đồ vị trí La Tiên Villa"
                />
                <div className="mb-2 text-orange-700 text-xl font-semibold font-['Inter']">Bao quanh bởi hệ tiện ích và điểm đến nổi bật</div>
                <LocationList />
                <div className="mb-4 max-w-[597px] text-black text-xs font-light font-['Inter'] tracking-tight">
                  Vừa đủ gần để đón trọn không khí sôi động tại nội đô thành phố, vừa đủ xa để tận hưởng không gian nghỉ dưỡng, giải trí đẳng cấp riêng biệt.
                </div>
                <CTAButton>ĐẶT LỊCH THAM QUAN DỰ ÁN</CTAButton>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="tien-ich" className={cn("relative flex min-h-[1053px] w-full scroll-mt-24 flex-col overflow-hidden py-14", PAGE_X)} aria-label="Hệ tiện ích La Tiên Villa">
          <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1440x1053`} alt="Nền hệ tiện ích" />
          <div className="relative z-10 flex w-full flex-col justify-between gap-8 lg:flex-row">
            <SectionTitle align="left" title={<>HỆ TIỆN ÍCH GIÀU GIÁ TRỊ</>} subtitle="Nghệ thuật - Thiên nhiên - Trải nghiệm" />
            <div className="w-full max-w-[597px] pt-4 text-justify text-neutral-600 text-base font-normal font-['Inter']">
              <span>
                La Tiên là dự án duy nhất ở nội đô Nha Trang có đến 3 bãi tắm riêng, công viên san hô,... cùng những giá trị có 1 0 2:
                <br />
                ✦ “Giàu” thiên nhiên: 2 triệu cây xanh, 13.000 m² diện tích mặt nước. ✦ Giàu Văn hoá - Nghệ thuật: Nhà hát Đó & Show Rối Mơ, Quảng trường Trống Đồng,.. ✦ Giàu trải nghiệm: Bến du
                thuyền, nhà hàng, boutique house,...
                <br />
                <br />
              </span>
              <span className="font-semibold">Với sự đồng hành của Ascott đơn vị quản lý vận hành quốc tế nâng tầm chuẩn sống hiện đại giữa thiên nhiên. </span>
            </div>
          </div>

          <div className="relative z-10 mt-14 w-full lg:mt-[67px]">
            <ImageBlock className="aspect-[1170/679] h-auto w-full rounded-xl" src={`${PLACEHOLDER}/1170x679`} alt="Hệ tiện ích La Tiên Villa" />
          </div>
        </section>

        <section className={cn("relative flex min-h-[1053px] w-full flex-col overflow-hidden bg-white py-14", PAGE_X)} aria-label="Tiện ích chi tiết La Tiên Villa">
          <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1440x1053`} alt="Nền tiện ích chi tiết" />
          <div className="relative z-10 grid w-full grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
            {utilityGroups.map((group, groupIndex) => (
              <div key={`${group.label}-${groupIndex}`} className={cn("flex flex-col gap-5", group.className)}>
                <div className="inline-flex w-full justify-center rounded-[10px] px-4 py-2.5 outline outline-2 outline-orange-700 lg:w-96">
                  <div className="text-center text-red-900 text-base font-semibold font-['Inter'] tracking-wide">{group.label}</div>
                </div>
                <ImageGrid
                  images={group.images}
                  cols={group.images.length === 1 ? "lg:grid-cols-1" : group.images.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"}
                  imageClassName="aspect-[335/251] h-auto"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="relative w-full overflow-hidden py-12 lg:mt-[100px] lg:min-h-[627px]">
          <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1440x627`} alt="Nền thư viện ảnh La Tiên" />
          <div className={cn("relative z-10", PAGE_X)}>
            <ImageGrid images={galleryImages} imageClassName="aspect-[379/284] h-auto" />
          </div>
        </section>

        <section id="ban-giao" className="relative flex w-full scroll-mt-24 flex-col items-center py-14 lg:pb-[100px]" aria-label="Bàn giao full nội thất La Tiên Villa">
          <div className={cn("flex w-full flex-col justify-between gap-8 lg:flex-row", PAGE_X)}>
            <SectionTitle
              align="left"
              title={
                <>
                  BÀN GIAO
                  <br />
                  FULL NỘI THẤT
                </>
              }
              subtitle="Modern Wabi Sabi"
              lineClassName="w-52"
            />
            <div className="flex w-full max-w-[529px] flex-col pt-4">
              <div className="mb-2 text-justify text-neutral-600 text-base font-normal font-['Inter']">
                <span>Concept nội thất </span>
                <span className="font-semibold">Modern Wabi Sabi</span>
                <span>
                  {" tinh tế tối giản, tôn vinh vẻ đẹp mộc mạc, mang lại cảm giác thân thuộc, gần gũi."}
                  <br />
                  {"Thiết kế hiện đại, thoải mái nghỉ dưỡng nhưng cũng rất dễ khai thác, cho thuê nhờ phù hợp phong cách số đông khách du lịch nội địa & quốc tế."}
                </span>
              </div>
              <div className="text-red-900 text-base font-semibold font-['Inter'] tracking-wide">Bàn giao chuẩn mẫu - Kiểm chứng thực tế ngay!</div>
            </div>
          </div>

          <div className={cn("relative mt-14 w-full", PAGE_X)}>
            <ImageBlock
              className="aspect-[872/436] h-auto w-full max-w-[872px] rounded-tl-[70px] rounded-tr-lg rounded-bl-[20px] rounded-br-[100px] lg:rounded-tl-[108px] lg:rounded-br-[192px]"
              src={`${PLACEHOLDER}/872x436`}
              alt="Villa Đơn Lập La Tiên Villa"
            />
            <div className="mt-5 flex flex-col items-start lg:absolute lg:right-[136px] lg:top-[164px] lg:mt-0 lg:items-end">
              <div className="h-20 w-72 rounded-tl-xl rounded-bl-xl bg-linear-1 from-neutral-600 to-neutral-500/0 pt-[10px] pr-[10px] text-right">
                <div className="text-stone-100 text-xl font-semibold font-['Inter'] [text-shadow:_0px_0px_4px_rgb(84_84_84_/_1.00)]">
                  Villa Đơn Lập
                  <br />
                  La Tiên Villa
                </div>
              </div>
              <CTAButton className="mt-6 max-w-72">NHẬN TƯ VẤN NGAY</CTAButton>
            </div>
          </div>

          <div className={cn("relative mt-14 w-full", PAGE_X)}>
            <ImageGrid images={handoverSingleVilla} cols="lg:grid-cols-2" imageClassName="aspect-[574/287] h-auto" />
          </div>

          <div className="relative mt-20 w-full overflow-hidden py-10 lg:mt-[100px] lg:min-h-[1480px]">
            <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1437x1525`} alt="Nền bàn giao biệt thự song lập" />
            <div className={cn("relative z-10 flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:items-center", PAGE_X)}>
              <div className="flex flex-col items-start lg:pt-[50px]">
                <div className="h-20 w-72 rounded-tr-xl rounded-br-xl bg-linear-1 from-neutral-600 to-neutral-500/0 pt-[10px] pl-10 text-left">
                  <div className="text-stone-100 text-xl font-semibold font-['Inter'] [text-shadow:_0px_0px_4px_rgb(84_84_84_/_1.00)]">
                    Villa Song Lập
                    <br />
                    La Tiên Villa
                  </div>
                </div>
                <CTAButton className="mt-6 max-w-72">NHẬN TƯ VẤN NGAY</CTAButton>
              </div>
              <ImageBlock
                className="aspect-[873/433] h-auto w-full max-w-[873px] rounded-tl-[100px] rounded-tr-lg rounded-bl-[20px] rounded-br-[70px] lg:rounded-tl-[192px] lg:rounded-br-[108px]"
                src={`${PLACEHOLDER}/873x433`}
                alt="Villa Song Lập La Tiên Villa"
              />
            </div>
            <div className={cn("relative z-10 mt-8", PAGE_X)}>
              <ImageGrid images={handoverDuplexVilla} cols="lg:grid-cols-2" imageClassName="aspect-[575/325] h-auto" />
            </div>
          </div>
        </section>

        <section id="san-pham" className="relative min-h-[1053px] w-full scroll-mt-24 overflow-hidden py-14" aria-label="Loại hình sản phẩm La Tiên Villa">
          <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1440x1053`} alt="Nền loại hình sản phẩm" />
          <div className={cn("relative z-10 flex flex-col items-center", PAGE_X)}>
            <SectionTitle title="LOẠI HÌNH SẢN PHẨM" subtitle="Đa dạng loại hình – Linh hoạt nhu cầu" lineClassName="w-52" />
            <div className="mt-10 text-justify text-neutral-600 text-base font-normal font-['Inter']">
              Tại La Tiên Villa kiến tạo nên một bộ sưu tập biệt thự phiên bản giới hạn, mang đến cho mỗi chủ nhân cơ hội sở hữu một tác phẩm “đo ni đóng giày” cho riêng mình:
              <br />✦ <span className="text-red-900 font-semibold">6 mẫu thiết kế mặt tiền (facade)</span> mang phong cách kiến trúc độc đáo, tạo nên sự khác biệt cho từng căn.
              <br />✦ <span className="text-red-900 font-semibold">6 dòng sản phẩm</span> từ Central Villa, Hidden Villa, Garden Villa, Nature Villa, Oceanview Villa đến Florist Villa, đáp ứng đa dạng
              các loại mục đích an cư – nghỉ dưỡng – đầu tư.
              <br />✦ <span className="text-red-900 font-semibold">8 layout điển hình</span> với công năng tối ưu, diện tích hợp lý, giúp chủ nhân dễ dàng tùy chỉnh công năng hoặc khai thác cho thuê.
            </div>
            <div className="mt-12 w-full">
              <ImageGrid images={productImages} imageClassName="aspect-[374/211] h-auto" />
            </div>
          </div>
        </section>

        <section className="relative w-full overflow-hidden py-14 lg:min-h-[1142px]">
          <ImageBlock className="absolute inset-0 h-full w-full" src={`${PLACEHOLDER}/1440x1142`} alt="Nền concept Lost in Nature" />
          <div className={cn("relative z-10 text-center text-neutral-600 text-base font-normal font-['Inter'] tracking-wide", PAGE_X)}>
            La Tiên Villa được kiến tạo như một không gian nghỉ dưỡng thuần khiết, nơi từng chi tiết trong thiết kế đều phục vụ cho sự tiện nghi, riêng tư và cảm xúc trọn vẹn của chủ nhân. Mỗi căn
            villa là một “tổ ấm resort” thu nhỏ, mang đến cảm giác thư thái mỗi ngày và nâng tầm trải nghiệm sống lên chuẩn mực mới.
          </div>

          <div className={cn("relative z-10 mt-10 flex flex-col items-center gap-9 lg:flex-row", PAGE_X)}>
            <ImageBlock
              className="aspect-[674/379] h-auto w-full max-w-[674px] rounded-tl-[60px] rounded-tr-2xl rounded-bl-2xl rounded-br-[60px] lg:rounded-tl-[80px] lg:rounded-br-[80px]"
              src={`${PLACEHOLDER}/674x379`}
              alt="La Tiên Villa nghệ thuật sống giữa thiên nhiên"
            />
            <div className="flex w-full max-w-[460px] flex-col lg:pt-[76px]">
              <div className="mb-6 text-red-900 text-xl font-semibold font-['Inter']">La Tiên Villa - Nghệ thuật sống giữa thiên nhiên</div>
              <div className="mb-10 text-justify leading-relaxed text-neutral-600 text-base font-normal font-['Inter']">
                <span>✦ Concept </span>
                <span className="text-red-900">“</span>
                <span className="text-red-900 font-semibold">Lost in nature</span>
                <span className="text-red-900">”</span>
                <span>
                  {" "}
                  - Chìm giữa không gian xanh
                  <br />✦ Nhà có{" "}
                </span>
                <span className="text-red-900 font-semibold">2 mặt tiền</span>
                <span>: Phía trước </span>
                <span className="text-red-900 font-semibold">rộng 7m</span>
                <span>
                  , sau nhà thoáng đãng với diện tích mặt nước, cây xanh bao phủ
                  <br />✦{" "}
                </span>
                <span className="text-red-900 font-semibold">“Villa multikey” từ 3 - 4 phòng ngủ</span>
                <span> độc lập linh hoạt công năng - tối đa khai thác</span>
              </div>
              <CTAButton>LIÊN HỆ ĐỂ ĐƯỢC TƯ VẤN NGAY</CTAButton>
            </div>
          </div>

          <div className={cn("relative z-10 mt-14 lg:mt-28", PAGE_X)}>
            <ImageGrid images={conceptImages} imageClassName="aspect-[380/427] h-auto" />
          </div>
        </section>

        <section id="chinh-sach" className="relative flex min-h-[1439px] w-full scroll-mt-24 flex-col items-center overflow-hidden py-14" aria-label="Chính sách bán hàng La Tiên Villa">
          <ImageBlock className="absolute left-0 top-0 z-0 h-[646px] w-full" src={`${PLACEHOLDER}/1440x646`} alt="Nền chính sách bán hàng" />
          <div className="absolute top-[646px] z-0 min-h-[1000px] w-full bg-white" />
          <ImageBlock className="absolute left-0 top-[1430px] z-0 h-[1175px] w-full" src={`${PLACEHOLDER}/1440x1175`} alt="Nền chính sách phía dưới" />

          <div className={cn("relative z-[2] flex w-full flex-col items-center", PAGE_X)}>
            <SectionTitle title="CHÍNH SÁCH BÁN HÀNG" lineClassName="w-80" />
            <ImageBlock className="mt-14 aspect-[1170/658] h-auto w-full rounded-t-[50px] lg:mt-[77px] lg:rounded-t-[80px]" src={`${PLACEHOLDER}/1170x658`} alt="Chính sách bán hàng La Tiên Villa" />

            <div className="mt-5 grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
              <ImageGrid images={policyImages} cols="lg:grid-cols-1" imageClassName="aspect-[577/324] h-auto" />
              <div className="flex w-full flex-col items-center justify-center py-12 lg:pt-[343px]">
                <div className="text-center text-3xl font-semibold font-['Inter'] sm:text-4xl">
                  <span className="text-orange-950">Đặc Quyền Dành Riêng Cho</span>
                  <br />
                  <span className="text-orange-700">Khách Hàng Tiên Phong</span>
                </div>
                <div className="mt-5 h-0 w-52 outline outline-2 outline-offset-[-1px] outline-orange-700" />
              </div>
            </div>
          </div>

          <div className={cn("relative z-[2] mt-14 w-full pb-16 lg:mt-[100px] lg:pb-[100px]", PAGE_X)}>
            <ImageBlock className="absolute inset-x-0 top-0 z-[-1] h-[430px] w-full lg:h-[810px]" src={`${PLACEHOLDER}/1440x810`} alt="Nền ưu đãi chính sách La Tiên" />
            <div className="pt-[450px] lg:pt-[826px]">
              <ImageGrid images={policyBottomImages} cols="lg:grid-cols-2" imageClassName="aspect-[578/325] h-auto" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
