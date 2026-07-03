import type { Metadata } from "next";

import Latien from "./Latien";

const siteUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "https://donghoaproperty.com";
const canonicalPath = "/du-an/latien";
const canonicalUrl = `${siteUrl}${canonicalPath}`;
const title = "La Tiên Villa Nha Trang | Biệt thự compound hạng sang";
const description =
  "La Tiên Villa Nha Trang sở hữu địa thế tựa sơn hướng thủy, 3 bãi tắm riêng, tiện ích resort 5 sao, biệt thự bàn giao full nội thất cao cấp.";
const keywords = [
  "La Tiên Villa",
  "La Tiên Villa Nha Trang",
  "biệt thự La Tiên",
  "biệt thự compound Nha Trang",
  "Vega City Nha Trang",
  "biệt thự nghỉ dưỡng Nha Trang",
  "Đông Hòa Property",
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords,
  alternates: {
    canonical: canonicalPath,
    languages: {
      vi: canonicalPath,
      en: `/en${canonicalPath}`,
      "x-default": canonicalPath,
    },
  },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "Đông Hòa Property",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": `${siteUrl}/#organization`,
      name: "Đông Hòa Property",
      url: siteUrl,
      telephone: "090 671 23 68",
      email: "info@donghoa.vn",
      areaServed: "Việt Nam",
    },
    {
      "@type": "Residence",
      "@id": `${canonicalUrl}#project`,
      name: "La Tiên Villa Nha Trang",
      description,
      url: canonicalUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Trần Phú nối dài",
        addressLocality: "Bắc Nha Trang",
        addressRegion: "Khánh Hòa",
        addressCountry: "VN",
      },
      numberOfRooms: "3 phòng ngủ",
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: "3 bãi tắm riêng", value: true },
        { "@type": "LocationFeatureSpecification", name: "Hồ bơi", value: true },
        { "@type": "LocationFeatureSpecification", name: "Chỗ đậu ô tô", value: true },
        { "@type": "LocationFeatureSpecification", name: "Tiện ích resort 5 sao", value: true },
      ],
      provider: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Trang chủ",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Dự án",
          item: `${siteUrl}/du-an`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "La Tiên Villa",
          item: canonicalUrl,
        },
      ],
    },
  ],
};

export default function LatienPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Latien />
    </>
  );
}
