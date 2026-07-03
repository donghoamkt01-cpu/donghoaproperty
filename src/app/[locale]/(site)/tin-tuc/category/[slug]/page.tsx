import PostsGrid from "@/components/post/PostGrid";
import Container from "@/components/ui/Container";
import { getPosts } from "@/lib/api";
import Link from "next/link";
import { HiOutlineFolder, HiOutlineArrowNarrowLeft } from "react-icons/hi";
import { Img } from "@/components/ui/Img";
import Image from "next/image";

type Params = { slug?: string; locale: string };
type Props = { params: Promise<Params> };

export default async function page({ params }: Props) {
  const { locale, slug } = await params;

  // Lọc bài viết theo category slug
  const posts = await getPosts({ locale, category: slug || "" });

  // Format lại tên danh mục để hiển thị (VD: tin-du-an -> Tin du an)
  const displayCategory = slug ? slug.replace(/-/g, " ") : "Tất cả bài viết";

  return (
    <div className="bg-gray-50/30 min-h-screen">
      {/* Hero Banner */}
      {/* <div className="relative w-full h-[30vh] md:h-[40vh] lg:h-[50vh] mb-10 lg:mb-16 bg-gray-900">
        <Image src={"/"} fill objectFit="cover" alt="Category Banner" className="opacity-40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="flex items-center gap-2 text-primary-400 mb-4 text-sm font-semibold uppercase tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <HiOutlineFolder size={20} />
            <span>Danh mục</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white capitalize drop-shadow-md" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            {displayCategory}
          </h1>
        </div>
      </div> */}

      <Container>
        {/* Breadcrumb */}
        <nav className="flex items-center flex-wrap gap-2 text-sm text-gray-500 font-medium mb-8 mt-4 lg:mt-6">
          <Link href={`/${locale}`} className="hover:text-primary-400 transition-colors">
            Trang chủ
          </Link>
          <span className="text-gray-400">/</span>
          <Link href={`/${locale}/tin-tuc`} className="hover:text-primary-400 transition-colors">
            Tin tức
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-primary-400 capitalize">{displayCategory}</span>
        </nav>

        {/* Header của danh mục */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-primary-400 mb-3 text-sm font-semibold uppercase tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <HiOutlineFolder size={20} />
            <span>Danh mục</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 capitalize" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Tất cả bài viết
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cột danh sách bài viết */}
          <div className="lg:col-span-8">
            {posts && posts.length > 0 ? (
              <PostsGrid items={posts} columns={2} />
            ) : (
              <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 text-center">
                <p className="text-gray-500 text-lg">Chưa có bài viết nào trong danh mục này.</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-24 space-y-8">
              {/* Các danh mục khác */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Khám phá thêm
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Tin dự án", "Thị trường", "Tư vấn đầu tư", "Kiến thức", "Sự kiện"].map((tag, idx) => (
                    <Link
                      key={idx}
                      href={`/${locale}/tin-tuc/category/${tag.toLowerCase().replace(/ /g, "-")}`}
                      className="px-4 py-2 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-medium rounded-full cursor-pointer hover:bg-primary-400 hover:text-white hover:border-primary-400 transition-all"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Widget Nhận tin tức */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-4 border-b border-gray-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Đăng ký nhận tin
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">Nhận bản tin cập nhật mới nhất về thị trường bất động sản và các dự án tiềm năng trực tiếp qua email.</p>
                <form className="flex flex-col gap-3">
                  <input
                    type="email"
                    placeholder="Nhập email của bạn..."
                    required
                    className="w-full px-4 py-3 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400"
                  />
                  <button type="submit" className="w-full py-3 bg-primary-400 text-white text-sm font-bold rounded-lg hover:bg-[#9a7009] transition-colors">
                    Gửi đăng ký
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
