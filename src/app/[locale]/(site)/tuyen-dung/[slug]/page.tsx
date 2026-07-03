import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import ContentText from "@/components/ui/ContentText";
import { getJob, getJobs } from "@/lib/api";
import Link from "next/link";
import { HiOutlineLocationMarker, HiOutlineCurrencyDollar, HiOutlineCalendar, HiOutlineBriefcase, HiOutlineArrowNarrowLeft } from "react-icons/hi";

type Params = { locale: string; slug: string };
type Props = { params: Promise<Params> };

export default async function page({ params }: Props) {
  const { locale, slug } = await params;
  const job = await getJob({ locale, slug });
  const jobs = await getJobs({ locale });

  return (
    <div className="bg-gray-50/30 min-h-screen py-10 lg:py-20">
      <Container>
        {/* Back to list */}
        <div className="mb-8">
          <Link href={`/${locale}/tuyen-dung`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-400 transition-colors font-medium">
            <HiOutlineArrowNarrowLeft size={16} />
            Trở về danh sách tuyển dụng
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Header */}
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-gray-100 mb-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary-400"></div>
              <div className="flex items-center gap-2 text-primary-400 mb-4 text-sm font-semibold uppercase tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                <HiOutlineBriefcase size={20} />
                <span>Tuyển dụng</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {job.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 font-medium">
                <div className="flex items-center gap-2">
                  <HiOutlineLocationMarker className="text-primary-400" size={20} />
                  <span>{job.location || "TP. Hồ Chí Minh"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <HiOutlineCurrencyDollar className="text-primary-400" size={20} />
                  <span>{job.salary || "Thỏa thuận"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <HiOutlineCalendar className="text-primary-400" size={20} />
                  <span>{new Date(job.publishedAt).toLocaleDateString("vi-VN")}</span>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Chi tiết công việc
              </h2>
              <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-gray-900 prose-a:text-primary-400 hover:prose-a:text-[#9a7009]">
                <ContentText data={job.description} />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-24 space-y-8">
              {/* Apply Box */}
              <div className="bg-gray-900 p-8 rounded-xl shadow-sm border border-gray-800 text-center">
                <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Sẵn sàng gia nhập?
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed">Gửi CV của bạn ngay hôm nay để không bỏ lỡ cơ hội nghề nghiệp hấp dẫn tại Đông Hòa.</p>
                <Button className="w-full rounded-lg bg-primary-400 hover:bg-[#9a7009] text-white border-none py-3">Ứng tuyển ngay</Button>
              </div>

              {/* Related Jobs */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Công việc liên quan
                </h3>
                <div className="space-y-6">
                  {jobs &&
                    jobs
                      .filter((j: any) => j.metadata?.slug?.current !== job.metadata?.slug?.current)
                      .slice(0, 4)
                      .map((relatedJob: any) => (
                        <Link key={relatedJob.metadata?.slug?.current || relatedJob.id} href={`/${locale}/tuyen-dung/${relatedJob.metadata?.slug?.current || relatedJob.id}`} className="block group">
                          <h4 className="text-base font-bold text-gray-800 group-hover:text-primary-400 transition-colors mb-2 leading-snug">{relatedJob.title}</h4>
                          <div className="flex flex-wrap gap-3 text-xs text-gray-500 font-medium">
                            <span className="flex items-center gap-1">
                              <HiOutlineLocationMarker size={14} />
                              {relatedJob.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <HiOutlineCurrencyDollar size={14} />
                              {relatedJob.salary}
                            </span>
                          </div>
                        </Link>
                      ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

const locales = ["vi", "en"];

export async function generateStaticParams() {
  const allParams: any[] = [];

  for (const locale of locales) {
    const jobs = await getJobs({ locale });

    jobs.forEach((job: any) => {
      allParams.push({
        slug: job.metadata.slug.current,
        locale,
      });
    });
  }

  return allParams;
}
