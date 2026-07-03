import Image from "next/image";
import Container from "../ui/Container";
import LinkButton from "../ui/LinkButton";

const data = {
  _key: "aboutUs",
  _type: "aboutUs",
  title: "Về chúng tôi",
  subTitle: "<span class='text-primary-500'>Đông Hòa</span> property là nhà phân phối bất động sản hàng đầu",
  description:
    "Với hơn nhiều năm kinh nghiệm trong ngành bất động sản và dịch vụ tư vấn tài sản, <span class='font-bold'>Đông Hòa Property</span> đã xây dựng danh tiếng vững chắc trong lĩnh vực phân phối dự án và tư vấn đầu tư. Đội ngũ chuyên gia của chúng tôi có nhiều nhân viên tận tâm, sẵn sàng hỗ trợ bạn từ bước đầu tiên.",
  background: "/images/about-2.png",
  items: ["/images/donghoa-design-logo-4.png"],
};

export default function AboutUs({ data: _ }: any) {
  if (!data) return null;

  const { subTitle, title, description, items } = data;

  return (
    <section className="py-16">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Left Column: Content */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-[16px] leading-[150%] font-semibold">{title}</span>

              <div className="flex flex-col gap-6">
                <h2 className="text-icon-md sm:text-[40px] lg:text-[48px] leading-[120%] font-bold" dangerouslySetInnerHTML={{ __html: subTitle }}></h2>

                <p className="text-[18px] lg:text-[20px] leading-[150%] font-normal" dangerouslySetInnerHTML={{ __html: description }}></p>

                {/* Logos */}
                <div className="flex items-center gap-6 flex-wrap">
                  {/* {items.map((item: string, index: number) => {
                  return (
                    <div key={index} className="relative h-12 w-30 py-2">
                      <Image src={item} alt="" fill className="object-contain object-left" />
                    </div>
                  );
                })} */}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6 ">
              {/* <ButtonViewAll text="Tìm hiểu" /> */}
              <LinkButton text="Tìm hiểu thêm" />
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="relative w-full h-[360px] sm:h-[480px] lg:h-[640px] rounded-[16px] overflow-hidden">
            <Image src={data?.background} alt="About Dong Hoa Property" fill className="object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}
