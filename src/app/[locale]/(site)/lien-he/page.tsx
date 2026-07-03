import Container from "@/components/ui/Container";
import Link from "next/link";
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail, HiOutlineChatAlt2 } from "react-icons/hi";

type Params = { locale: string };
type Props = { params: Promise<Params> };

export default async function ContactPage({ params }: Props) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale || "vi";

  return (
    <div className="bg-gray-50/30 min-h-screen pb-10 lg:pb-20">
      {/* Hero Banner */}
      <div className="relative w-full py-20 lg:py-32 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-primary-400/10"></div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 text-primary-400 mb-4 text-sm font-semibold uppercase tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <HiOutlineChatAlt2 size={20} />
            <span>Liên hệ</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-md" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Gặp gỡ chúng tôi
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
            Đông Hòa luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của quý khách. Hãy liên hệ với chúng tôi để được hỗ trợ tận tình nhất.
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
          <span className="text-primary-400">Liên hệ</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Thông tin liên hệ */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Thông tin liên hệ
              </h2>
              <p className="text-gray-600 leading-relaxed">Bạn có câu hỏi về dự án, dịch vụ hoặc cơ hội hợp tác? Đừng ngần ngại liên hệ trực tiếp với chúng tôi qua các kênh dưới đây.</p>
            </div>

            <div className="space-y-6 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-400/10 flex items-center justify-center shrink-0 text-primary-400">
                  <HiOutlineLocationMarker size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Trụ sở chính</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">113 Ung Văn Khiêm, Bình Thạnh, Thành phố Hồ Chí Minh</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-400/10 flex items-center justify-center shrink-0 text-primary-400">
                  <HiOutlinePhone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Hotline</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">02838 225 555</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-400/10 flex items-center justify-center shrink-0 text-primary-400">
                  <HiOutlineMail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">info@donghoa.vn</p>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder / Embed */}
            <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden shadow-sm border border-gray-100">
              <iframe
                src="https://maps.google.com/maps?q=113%20Ung%20Văn%20Khiêm,%20Bình%20Thạnh,%20Thành%20phố%20Hồ%20Chí%20Minh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Form gửi tin nhắn */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Gửi tin nhắn cho chúng tôi
              </h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Họ và tên *</label>
                    <input
                      type="text"
                      required
                      placeholder="Nhập họ tên của bạn"
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors bg-gray-50/50 focus:bg-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Số điện thoại *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Nhập số điện thoại"
                      className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors bg-gray-50/50 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Email</label>
                  <input
                    type="email"
                    placeholder="Nhập địa chỉ email"
                    className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors bg-gray-50/50 focus:bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Vấn đề quan tâm</label>
                  <select className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors bg-gray-50/50 focus:bg-white appearance-none">
                    <option value="">Chọn chủ đề...</option>
                    <option value="buy">Tư vấn mua dự án</option>
                    <option value="invest">Tư vấn đầu tư</option>
                    <option value="partner">Hợp tác kinh doanh</option>
                    <option value="other">Vấn đề khác</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Nội dung lời nhắn *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Nhập nội dung chi tiết..."
                    className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors bg-gray-50/50 focus:bg-white resize-none"
                  ></textarea>
                </div>

                <button type="submit" className="w-full sm:w-auto px-8 py-4 bg-primary-400 text-white font-bold rounded-lg hover:bg-[#9a7009] transition-all shadow-md shadow-primary-400/20">
                  Gửi yêu cầu
                </button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
