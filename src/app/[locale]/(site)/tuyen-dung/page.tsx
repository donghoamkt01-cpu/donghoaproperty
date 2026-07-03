import Container from "@/components/ui/Container";
import { getJobs } from "@/lib/api";
import Link from "next/link";
import { HiOutlineLocationMarker, HiOutlineCurrencyDollar, HiOutlineCalendar, HiOutlineBriefcase, HiOutlineSearch, HiArrowNarrowRight } from "react-icons/hi";

export default async function CareersPage({ params }: any) {
  // Lấy locale từ params (Hỗ trợ Next.js 15+ Async Params nếu có)
  const resolvedParams = await params;
  const locale = resolvedParams?.locale || "vi";

  const jobs = await getJobs({ locale });

  return (
    <div className="bg-gray-50/30 min-h-screen pb-10 lg:pb-20">
      {/* Hero Banner */}
      <div className="relative w-full py-20 lg:py-32 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-primary-400/10"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 text-primary-400 mb-4 text-sm font-semibold uppercase tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <HiOutlineBriefcase size={20} />
            <span>Cơ hội nghề nghiệp</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-md" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Gia nhập đội ngũ Đông Hòa
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Cùng chúng tôi kiến tạo những giá trị bền vững và tiếp tục dẫn đầu trong lĩnh vực phát triển & phân phối bất động sản.
          </p>
        </div>
      </div>

      <Container>
        {/* Breadcrumb */}
        <nav className="flex items-center flex-wrap gap-2 text-sm text-gray-500 font-medium mb-10 mt-6">
          <Link href={`/${locale}`} className="hover:text-primary-400 transition-colors">
            Trang chủ
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-primary-400">Tuyển dụng</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sidebar / Bộ lọc tìm kiếm */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Tìm kiếm công việc
              </h3>
              <div className="space-y-4">
                <div className="relative">
                  <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Tên vị trí..."
                    className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400"
                  />
                </div>
                <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 appearance-none bg-white">
                  <option value="">Tất cả địa điểm</option>
                  <option value="hcm">TP. Hồ Chí Minh</option>
                  <option value="hn">Hà Nội</option>
                </select>
                <button className="w-full py-3 bg-primary-400 text-white text-sm font-bold rounded-lg hover:bg-[#9a7009] transition-colors mt-2">Tìm kiếm</button>
              </div>
            </div>
          </div>

          {/* Danh sách công việc */}
          <div className="lg:col-span-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Vị trí đang mở ({jobs?.length || 0})
              </h2>
            </div>

            <div className="space-y-5">
              {jobs && jobs.length > 0 ? (
                jobs.map((job: any) => (
                  <Link
                    key={job.metadata?.slug?.current || job.id}
                    href={`/${locale}/tuyen-dung/${job.metadata?.slug?.current || job.id}`}
                    className="block bg-white border border-gray-100 p-6 rounded-xl hover:shadow-lg hover:border-primary-400/30 transition-all group"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-400 transition-colors mb-3">{job.title}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 font-medium">
                          <div className="flex items-center gap-1.5">
                            <HiOutlineLocationMarker className="text-primary-400" size={18} />
                            <span>{job.location || "TP. Hồ Chí Minh"}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <HiOutlineCurrencyDollar className="text-primary-400" size={18} />
                            <span>{job.salary || "Thỏa thuận"}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <HiOutlineCalendar className="text-primary-400" size={18} />
                            <span>{job.publishedAt ? new Date(job.publishedAt).toLocaleDateString("vi-VN") : "Cập nhật mới"}</span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center justify-end mt-2 md:mt-0">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gray-50 text-gray-400 group-hover:bg-primary-400 group-hover:text-white transition-colors">
                          <HiArrowNarrowRight size={20} />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 text-center">
                  <p className="text-gray-500 text-lg">Hiện tại chưa có vị trí tuyển dụng nào phù hợp.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
