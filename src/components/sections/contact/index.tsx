import Container from "@/components/ui/Container";
import { LocationEdit, Mail, PhoneCall } from "lucide-react";
import Link from "next/link";
import FormContact from "./form-contact";

const data = {
  _key: "contact",
  _type: "contact",
  title: "Gặp chúng tôi",
  subTitle: "Liên hệ",
  description: "Sẵn sàng trả lời mọi câu hỏi của bạn",
  email: "info@donghoa.vn",
  phone: "+84906712368",
  address: "113 Ung Văn Khiêm, Bình Thạnh, TP Hồ Chí Minh",
};

export default function Contact({ data: _ }: any) {
  const formatPhone = (phone: string) => {
    return phone.replace(/(\d{3})(\d{4})(\d{3})/, "($1) $2 $3");
  };

  return (
    <Container className="py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="relative flex items-center">
              <span className="text-[14px] sm:text-[16px] leading-6 font-semibold">{data.subTitle}</span>
            </div>
            <h2 className={`text-3xl sm:text-[40px] lg:text-heading leading-[120%] font-bold`}>{data.title}</h2>
            <p className={`text-[16px] sm:text-[18px] leading-[150%] sm:leading-7.5 font-normal`}>{data.description}</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="text-icon-sm shrink-0">
                <Mail />
              </span>
              <Link
                href={`mailto:${data?.email}`}
                className="text-[16px] sm:text-[18px] leading-[150%] font-medium underline underline-offset-4 decoration-1 hover:text-primary-500 transition-colors"
              >
                {data?.email}
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-icon-sm shrink-0">
                <PhoneCall />
              </span>
              <Link
                href={`tel:${data?.phone}`}
                className="text-[16px] sm:text-[18px] leading-[150%] font-medium underline underline-offset-4 decoration-1 hover:text-primary-500 transition-colors"
              >
                {formatPhone(data?.phone || "")}
              </Link>
            </div>

            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-icon-sm shrink-0 mt-0.5">
                <LocationEdit />
              </span>
              <span className="text-[16px] sm:text-[18px] leading-[150%] font-medium">{data?.address}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="flex flex-col  lg:pt-0">
          <FormContact />
        </div>
      </div>
    </Container>
  );
}
