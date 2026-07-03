import Homepage from "@/components/page/HomePage";
import Container from "@/components/ui/Container";
import ContentText from "@/components/ui/ContentText";
import { routing } from "@/i18n/routing";
import { getPage } from "@/lib/api";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = { slug?: string[]; locale: "en" | "vi" };
type Props = { params: Promise<Params> };

export default async function page({ params }: Props) {
  const { slug, locale } = await params;

  if (!slug) return <Homepage />;
  if (!routing.locales.includes(locale)) return notFound();

  const page = await getPage({ locale, slug: slug?.join("") });

  if (!page) return notFound();

  return (
    <>
      <Container className="py-24">
        <ContentText data={page.content} />
      </Container>
    </>
  );
}

export const metadata: Metadata = {
  title: "Dong Hoa Property",
  description: "Dong Hoa Property",
  keywords: "Dong Hoa Property",
  robots: {
    index: true,
    follow: true,
  },
};

// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const { locale, slug } = await params;
//   const page = await getPage({ locale, slug: slug?.join("/") ?? "home" });

//   if (!page) return { title: "Page Not Found" };
//   const { title: rawTitle, description, openGraphImage, keywords, canonicalUrl, noIndex = false } = page?.metadata;

//   const suffix = "Dong Hoa Property";
//   const fullTitle = rawTitle ?? page.title;
//   const titleWithSuffix = `${fullTitle} - ${suffix}`;

//   const metadata: Metadata = {
//     title: titleWithSuffix,
//     description,
//     keywords,
//     robots: {
//       index: !noIndex,
//       follow: true,
//     },
//     openGraph: {
//       title: titleWithSuffix,
//       description,
//       images: openGraphImage
//         ? [
//             {
//               url: openGraphImage.url,
//               width: openGraphImage.width,
//               height: openGraphImage.height,
//               alt: openGraphImage.alt || fullTitle,
//             },
//           ]
//         : undefined,
//       type: "website",
//       locale,
//       url: canonicalUrl,
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: titleWithSuffix,
//       description,
//       images: openGraphImage ? [openGraphImage.url] : undefined,
//     },
//     alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
//   };

//   return metadata;
// }
