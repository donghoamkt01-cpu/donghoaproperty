import Image from "next/image";
import Container from "../ui/Container";

const data = {
  _key: "partner",
  _type: "partner",
  title: "Đối tác của chúng tôi",
  items: [
    {
      name: "Vinhomes",
      logoSrc: "/images/partners/logo-capitaland.png",
    },
    {
      name: "Novaland",
      logoSrc: "/images/partners/logo-gamuda-land.png",
    },
    {
      name: "Vinhomes",
      logoSrc: "/images/partners/logo-gs.png",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-keppel-land.png",
    },

    {
      name: "",
      logoSrc: "/images/partners/logo-khang-dien.png",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-masterise-homes.png",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-mik.jpg",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-phu-my-hung.png",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-son-kim-land.png",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-tap-doan-ecopark-1.png",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-van-phuc-group.png",
    },
    {
      name: "",
      logoSrc: "/images/partners/logo-vinhomes.png",
    },
  ],
};
export default function Partner({ data: _ }: { data?: any }) {
  return (
    <Container className="flex flex-col gap-6 py-32">
      {/* <h2 className="text-icon-md sm:text-[40px] lg:text-[48px] leading-[130%] font-bold text-primary-500 text-center">{data.title}</h2> */}
      <h2 className="text-4xl lg:text-5xl text-[#0A0B10] text-center uppercase tracking-tight mb-8">{data.title}</h2>

      <div className="flex gap-x-4 lg:gap-x-8 gap-y-4 flex-wrap justify-center py-2">
        {data.items?.map((i: any, index: number) => (
          <div key={index} className="w-25 h-10 lg:w-35 lg:h-14 relative">
            <Image src={i.logoSrc} alt={i.name} fill style={{ objectFit: "contain" }} className="object-cover" />
          </div>
        ))}
      </div>
    </Container>
  );
}
