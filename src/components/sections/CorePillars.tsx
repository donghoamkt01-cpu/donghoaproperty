import { Building2, Building, Factory, Hotel } from "lucide-react";
import Link from "next/link";

const data = {
  title: "Giỏ hàng đa dạng",
  items: [
    {
      id: "res",
      title: "Căn hộ",
      icon: Building2,
      landBank: "2.5M SQM",
      desc: "Luxury apartments and urban living.",
      img: "https://dongtayland.vn/wp-content/uploads/2025/11/Cover-3.jpg",
      slug: "/can-ho",
    },
    {
      id: "com",
      title: "Nhà phố",
      slug: "/nha-pho",

      icon: Building,
      landBank: "1.8M SQM",
      desc: "Grade-A office towers.",
      img: "https://dongtayland.vn/wp-content/smush-webp/2021/10/Biet-thu-Coral-Hawaii-Meyhomes-Capital-Phu-Quoc.jpg.webp",
    },
    {
      id: "ind",
      title: "Biệt thự",
      slug: "/biet-thu",

      icon: Factory,
      landBank: "3.2M SQM",
      desc: "State-of-the-art logistics.",
      img: "https://dongtayland.vn/wp-content/smush-webp/2022/06/Sunneva-Island-Da-Nang.jpg.webp",
    },
    {
      slug: "/luxury-villa",
      id: "hos",
      title: "Luxury Villa",
      icon: Hotel,
      landBank: "850K SQM",
      desc: "5-star resort experiences.",
      img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
  ],
};

export default function CorePillars({ data: _ }: { data?: any }) {
  return (
    <section className="py-12 lg:py-32 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-icon-md sm:text-[40px] text-white lg:text-[48px] leading-[120%] font-bold">{data.title}</h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/10">
        {data?.items.map((item: any, i: number) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="group effect-reveal-item h-95 lg:h-112 border-b border-r border-white/10">
              <img src={item.img} alt={item.title} className="effect-reveal-img" />
              <div className="effect-reveal-overlay" />

              <div className="relative z-10 h-full flex flex-col justify-end p-5 lg:p-8">
                <Icon className="text-primary-500 w-8 h-8 lg:w-10 lg:h-10 mb-3 transition-transform group-hover:-translate-y-2" strokeWidth={1} />

                <h3 className="text-xl lg:text-4xl text-white font-serif leading-tight">{item.title}</h3>
                <div className="text-primary-500 font-mono text-[10px] lg:text-sm mt-1 uppercase">{item.landBank}</div>

                <div className="effect-reveal-content">
                  <div className="effect-reveal-inner py-2">
                    <p className="text-white/70 text-[11px] lg:text-sm font-light line-clamp-2 lg:line-clamp-none mb-4">{item.desc}</p>
                    <Link
                      href={`/du-an/danh-muc/${item.slug}`}
                      className="text-primary-500 border border-primary-500 px-3 py-1 lg:px-6 lg:py-2 uppercase hover:bg-primary-500 hover:text-black transition-all"
                    >
                      Chi tiết
                    </Link>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-0.5 scale-x-0 origin-left lg:w-0.75 lg:h-full lg:scale-x-100 lg:scale-y-0 lg:origin-top bg-primary-500 transition-transform duration-500 group-hover:scale-x-100 group-hover:scale-y-100" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
