"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import Link from "next/link";

const data = {
  title: "Dự án mở bán",
  subtitle: "Giỏ hàng bất động sản cao cấp",
  items: [
    {
      id: 1,
      slug: "artisan-park",
      name: "Green Skyline",
      location: "Phạm Văn Đồng, HCM",
      sqm: "1,32ha",
      investment: "$850M",
      region: "Căn hộ",
      image: "https://dongtayland.vn/wp-content/uploads/2025/11/Cover-3.jpg",
    },
    {
      id: 2,
      slug: "lusso-saigon",
      name: "Green Skyline",
      location: "Phạm Văn Đồng, HCM",
      sqm: "1,32ha",
      investment: "$850M",
      region: "Căn hộ",
      image: "https://dongtayland.vn/wp-content/uploads/2025/11/Cover-3.jpg",
    },
    {
      id: 3,
      slug: "lusso-saigon",
      name: "Green Skyline",
      location: "Phạm Văn Đồng, HCM",
      sqm: "1,32ha",
      investment: "$850M",
      region: "Căn hộ",
      image: "https://dongtayland.vn/wp-content/uploads/2025/11/Cover-3.jpg",
    },
    {
      id: 4,
      slug: "lusso-saigon",
      name: "Green Skyline",
      location: "Phạm Văn Đồng, HCM",
      sqm: "1,32ha",
      investment: "$850M",
      region: "Căn hộ",
      image: "https://dongtayland.vn/wp-content/uploads/2025/11/Cover-3.jpg",
    },
    {
      id: 5,
      slug: "lusso-saigon",
      name: "Green Skyline",
      location: "Phạm Văn Đồng, HCM",
      sqm: "1,32ha",
      investment: "$850M",
      region: "Căn hộ",
      image: "https://dongtayland.vn/wp-content/uploads/2025/11/Cover-3.jpg",
    },
    {
      id: 6,
      slug: "lusso-saigon",
      name: "Green Skyline",
      location: "Phạm Văn Đồng, HCM",
      sqm: "1,32ha",
      investment: "$850M",
      region: "Căn hộ",
      image: "https://dongtayland.vn/wp-content/uploads/2025/11/Cover-3.jpg",
    },
  ],
};

export default function ProjectPortfolio({ data: _ }: { data?: any }) {
  const [regionFilter, setRegionFilter] = useState("all");
  const filteredProjects = data.items.filter((p) => regionFilter === "all" || p.region === regionFilter);

  return (
    <section className="py-20 lg:py-32 bg-[#FDFDFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-12 border-l-4 border-primary-500 pl-6">
          <h2 className="text-4xl lg:text-5xl uppercase tracking-tight">Dự án nỗi bậc</h2>
          <p className="text-slate-500 mt-2 font-sans">Giỏ hàng bất động sản cao cấp</p>
        </div>

        {/* <div className="mb-12 flex gap-3 overflow-x-auto no-scrollbar">
          <p>Danh mục</p>
          <div>
            {["all", "Căn hộ", "Penhouse", "Villa"].map((cat) => (
              <button
                key={cat}
                onClick={() => setRegionFilter(cat)}
                className={`px-5 py-2 text-[10px] uppercase tracking-[2px] transition-all border ${
                  regionFilter === cat ? "bg-[#0A0B10] text-white border-[#0A0B10]" : "border-slate-200 text-slate-500 hover:border-black"
                }`}
              >
                {cat === "all" ? "Tất cả" : cat}
              </button>
            ))}
          </div>
        </div> */}

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8">
          {filteredProjects.map((project) => (
            <Link href={`/du-an/${project.slug}`} key={project.id} className="project-card-container group aspect-3/4">
              <img src={project.image} alt={project.name} className="project-card-img" />

              <div className="absolute inset-0 bg-linear-to-t from-[#0A0B10] via-[#0A0B10]/20 to-transparent opacity-90" />

              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-8">
                <h3 className="text-lg lg:text-2xl text-white font-serif mb-1 uppercase tracking-wide">{project.name}</h3>

                <div className="flex items-center gap-1 text-primary-500 mb-2">
                  <MapPin size={12} />
                  <span className="text-[10px] lg:text-xs uppercase font-medium">{project.location}</span>
                </div>

                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 linear overflow-hidden">
                  <div className="min-h-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 linear">
                    <div className="hover-reveal-inner border-t border-white/20 pt-4">
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div>
                          <div className="text-white/40 text-[9px] uppercase">Diện tích</div>
                          <div className="text-white text-[11px] font-mono">{project.sqm}</div>
                        </div>
                        <div>
                          <div className="text-white/40 text-[9px] uppercase">Vốn đầu tư</div>
                          <div className="text-white text-[11px] font-mono">{project.investment}</div>
                        </div>
                      </div>
                      <button className="w-full py-2 bg-primary-500 text-black text-[9px] font-bold uppercase tracking-wider hover:bg-white transition-all">Xem chi tiết</button>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
