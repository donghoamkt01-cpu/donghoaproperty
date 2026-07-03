import Button from "../ui/Button";
import Container from "../ui/Container";

const data = {
  _key: "cta",
  _type: "cta",
  title: "Nhận bảng giá nội bộ",
  description: "Đăng ký ngay để có quyền truy cập giỏ hàng sớm và nhận những ưu đãi độc quyền từ Đông Hòa.",
  buttonText: "KHÁM PHÁ DỊCH VỤ",
  buttonText2: "XEM DỰ ÁN",
};

export default function CTA({ data: _ }: any) {
  if (!data) return null;
  const { title, description, buttonText, buttonText2 } = data;
  return (
    <section className="relative lg:aspect-1440/449 overflow-hidden md:py-4 py-12">
      <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/pricing.webp')" }} />
      <div className="absolute inset-0 z-0 bg-black/60" /> {/* Dark overlay */}
      <Container className="relative z-10 flex flex-col items-center text-center justify-center lg:gap-6 gap-3 mx-auto py-4! lg:py-20!">
        <h2 className="lg:text-[48px] text-icon-sm font-bold text-white leading-[120%] lg:max-w-3xl max-w-full">{title}</h2>

        <p className="lg:text-[20px] text-[16px] text-white leading-[150%] lg:max-w-3xl max-w-full">{description}</p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <Button variant="outline" text={buttonText} className="w-full sm:w-auto" />
          <Button variant="solid" text={buttonText2} className="w-full sm:w-auto" />
        </div>
      </Container>
    </section>
  );
}
