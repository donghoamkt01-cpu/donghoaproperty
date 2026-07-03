"use client";

import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { m } from "framer-motion";
import Link from "next/link";
import { HiOutlineArrowNarrowRight, HiOutlineCalendar } from "react-icons/hi";
import { Img } from "../ui/Img";
import { MODULES_CONFIG } from "@/lib/constant";

interface Props {
  data: any;
  isDark?: boolean;
  index?: number;
}

export default function PostCard({ data, isDark = false, index = 0 }: Props) {
  const publishedDate = data.date || data.publishedAt;
  const formattedDate = publishedDate ? format(new Date(publishedDate), "dd/MM/yyyy") : "No date";

  return (
    <Link href={`${MODULES_CONFIG.post.path}/${data.metadata.slug?.current}`}>
      <m.div
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className={cn(
          "border overflow-hidden transition-all duration-300 group cursor-pointer",
          isDark ? "bg-white/5 border-white/10 hover:border-primary-500/50" : "bg-white border-gray-200 hover:border-primary-500/50",
        )}
      >
        <div className="relative h-64 overflow-hidden">
          <Img image={data.coverImage} fill objectFit="cover" alt={data?.image?.asset?.altText || "banner"} />
          <div className={cn("absolute inset-0 bg-linear-to-t to-transparent opacity-60", isDark ? "from-[#0A0B10]" : "from-black/40")} />
        </div>

        <div className="lg:p-8 p-4">
          <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-primary-500 text-xs mb-3 tracking-wider flex items-center gap-4">
            <span>{data.categories?.[0]?.title}</span>

            <span className={cn("flex items-center gap-1", isDark ? "text-neutral-200" : "text-gray-500")}>
              <HiOutlineCalendar size={14} /> {/* React Icons */}
              {formattedDate}
            </span>
          </div>

          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className={cn("text-2xl mb-3 leading-tight transition-colors", isDark ? "text-white group-hover:text-primary-500" : "text-gray-900 group-hover:text-primary-500")}
          >
            {data.title}
          </h3>

          <p style={{ fontFamily: "'Montserrat', sans-serif" }} className={cn("text-sm mb-4 leading-relaxed line-clamp-3", isDark ? "text-white/70" : "text-gray-600")}>
            {data.excerpt}
          </p>

          <button
            className="flex items-center gap-2 text-primary-500 hover:gap-3 transition-all duration-300 text-sm"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: "1px",
            }}
          >
            Xem chi tiết
            <HiOutlineArrowNarrowRight size={18} />
          </button>
        </div>
      </m.div>
    </Link>
  );
}
