import PostsGrid from "@/components/post/PostGrid";
import Container from "@/components/ui/Container";
import { getPosts } from "@/lib/api";
import Link from "next/link";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

export default async function LatestPosts({ locale = "vi" }: { locale?: string }) {
  const posts = await getPosts({ locale });
  const latestPosts = posts?.slice(0, 3) || [];

  if (latestPosts.length === 0) return null;

  return (
    <section className="py-20 lg:py-32 bg-white border-t border-black">
      <Container>
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 lg:mb-20 border-b border-black pb-8">
          <div>
            <span className="block text-xs uppercase tracking-[0.3em] text-gray-500 mb-6 font-medium">Tiêu điểm</span>
            <h2 className="text-6xl lg:text-8xl text-black leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Tin Tức
              <br className="hidden md:block" />
              Mới Nhất.
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
            <Link href={`/${locale}/tin-tuc`} className="flex items-center gap-3 text-black hover:text-gray-500 transition-colors uppercase tracking-widest text-sm font-medium">
              Xem tất cả
              <HiOutlineArrowNarrowRight size={20} />
            </Link>
          </div>
        </div>

        <PostsGrid items={latestPosts} />
      </Container>
    </section>
  );
}
