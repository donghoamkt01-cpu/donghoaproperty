import LinkButton from "@/components/ui/LinkButton";
import Image from "next/image";

interface TestimonialCardProps {
  quote: string;
  authorName: string;
  authorTitle: string;
  logoSrc?: string;
}

export default function Card({ quote, authorName, authorTitle, logoSrc = "/images/webflow.webp" }: TestimonialCardProps) {
  return (
    <div className="flex flex-col p-4 lg:p-8 border border-gray-100 rounded-[16px] bg-white  justify-between h-full">
      <div className="flex flex-col gap-4 lg:gap-8">
        <div className="flex flex-col gap-4 lg:gap-[48px]">
          <div className="relative h-8 w-20 lg:h-12 lg:w-30">
            <Image src={logoSrc} alt="Company Logo" fill className="object-contain object-left" />
          </div>

          <div className="flex flex-col gap-4 lg:gap-[24px]">
            <p className="text-[16px] sm:text-[18px] md:text-[20px] leading-[150%]">&ldquo;{quote}&rdquo;</p>

            <div className="flex items-center gap-4 lg:gap-5">
              <div className="w-10 h-10 lg:w-14 lg:h-14 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-gray-400">person</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-[16px] sm:text-[18px] leading-[150%]">{authorName}</span>
                <span className="text-[14px] sm:text-[16px] xl:text-[18px] leading-[150%] font-normal">{authorTitle}</span>
              </div>
            </div>
          </div>
        </div>

        <LinkButton text="Xem câu chuyện" />
      </div>
    </div>
  );
}
