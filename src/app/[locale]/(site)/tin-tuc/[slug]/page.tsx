import PostView from "@/components/post/PostView";
import Container from "@/components/ui/Container";
import { getPost, getPostSlugs } from "@/lib/api";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { format } from "date-fns";
import { HiOutlineCalendar, HiOutlineFolder, HiOutlineArrowNarrowLeft } from "react-icons/hi";
import { Img } from "@/components/ui/Img";

export const revalidate = 3600;

type Params = { locale: string; slug: string };
type Props = { params: Promise<Params> };

export default async function page({ params }: Props) {
  const { locale, slug } = await params;
  const post = await getPost({ locale, slug });

  if (!post) return notFound();

  const publishedDate = post.date || post.publishedAt || post._createdAt;
  const formattedDate = publishedDate ? format(new Date(publishedDate), "dd/MM/yyyy") : "";

  return (
    <div className="py-10 lg:py-20 bg-gray-50/30 min-h-screen">
      <Container>
        {/* Back to list */}
        <div className="mb-8">
          <Link href={`/${locale}/tin-tuc`} className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-400 transition-colors font-medium">
            <HiOutlineArrowNarrowLeft size={16} />
            Trở về danh mục
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 uppercase tracking-wider font-semibold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                {post.categories?.[0] && (
                  <span className="flex items-center gap-1 text-primary-400">
                    <HiOutlineFolder size={16} />
                    {post.categories[0].title || post.categories[0]}
                  </span>
                )}
                {formattedDate && (
                  <span className="flex items-center gap-1">
                    <HiOutlineCalendar size={16} />
                    {formattedDate}
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {post.title}
              </h1>

              {post.excerpt && <p className="text-lg text-gray-600 leading-relaxed font-sans mb-8">{post.excerpt}</p>}
            </div>

            {/* Banner Image */}
            {(post.coverImage || post.image) && (
              <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden mb-10 shadow-sm border border-gray-100">
                <Img image={post.coverImage || post.image} fill objectFit="cover" alt={post.title} />
              </div>
            )}

            {/* Content */}
            <div className="bg-white p-6 md:p-10 rounded-xl shadow-sm border border-gray-100">
              <PostView data={post} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-24 space-y-8">
              {/* Related Posts */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Bài viết liên quan
                </h3>
                <div className="space-y-6">
                  {post.relatedPost && post.relatedPost.length > 0 ? (
                    post.relatedPost.slice(0, 4).map((related: any, index: number) => (
                      <Link key={index} href={`/${locale}/tin-tuc/${related.slug?.current || related.slug || related.id}`} className="group flex gap-4 items-start">
                        <div className="w-24 h-24 shrink-0 relative rounded-lg overflow-hidden border border-gray-100">
                          <Img image={related.image || related.coverImage || related.openGraphImage} fill objectFit="cover" alt={related.title} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-gray-800 group-hover:text-primary-400 transition-colors line-clamp-2 mb-2 leading-snug">{related.title}</h4>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <HiOutlineCalendar size={12} />
                            {related.date || "Cập nhật mới"}
                          </span>
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 italic">Đang cập nhật bài viết liên quan...</p>
                  )}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Danh mục
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Tin dự án", "Thị trường", "Tư vấn đầu tư", "Kiến thức", "Sự kiện"].map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-medium rounded-full cursor-pointer hover:bg-primary-400 hover:text-white hover:border-primary-400 transition-all"
                    >
                      {tag}
                    </span>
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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost({ locale, slug });

  if (!post) return { title: "Page Not Found" };

  const { title, description, openGraphImage, keywords, canonicalUrl, noIndex = false } = post.metadata;

  // Base metadata
  const metadata: Metadata = {
    title: title || post.title,
    description: description,
    keywords: keywords,
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
  };

  // Open Graph metadata
  if (title || description || openGraphImage) {
    metadata.openGraph = {
      title: title,
      description: description,
      images: openGraphImage
        ? [
            {
              url: openGraphImage.url,
              width: openGraphImage.width,
              height: openGraphImage.height,
              alt: openGraphImage.alt || title,
            },
          ]
        : undefined,
      type: "website",
      locale: (await params).locale,
      url: canonicalUrl,
    };
  }

  // Twitter metadata
  if (title || description || openGraphImage) {
    metadata.twitter = {
      card: "summary_large_image",
      title: title,
      description: description,
      images: openGraphImage ? [openGraphImage.url] : undefined,
    };
  }

  // Canonical URL
  if (canonicalUrl) {
    metadata.alternates = {
      canonical: canonicalUrl,
    };
  }

  return metadata;
}

export async function generateStaticParams() {
  try {
    const slugs = await getPostSlugs();
    const paths = slugs.map(({ metadata, language }) => ({
      slug: metadata?.slug?.current,
      locale: language,
    }));
    return paths;
  } catch (error) {
    console.error("Error fetching page slugs:", error);
    return [];
  }
}
