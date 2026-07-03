import Image from "next/image";
import { urlFor } from "@/lib/imageUrlBuilder";

export type SanityImageType = {
  _type?: string;
  asset?: {
    _ref?: string;
    _type?: string;
  };
  alt?: string;
  crop?: unknown;
  hotspot?: unknown;
};

type Props = {
  image: SanityImageType;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
  quality?: number;
};

export default function SanityImage({
  image,
  alt,
  width = 800,
  height = 500,
  className,
  fill = false,
  quality = 80,
}: Props) {
  if (!image?.asset?._ref) return null;

  const resolvedAlt = alt ?? image.alt ?? "";

  if (fill) {
    return (
      <Image
        src={urlFor(image as any).quality(quality).url()}
        alt={resolvedAlt}
        fill
        quality={quality}
        className={`object-cover ${className ?? ""}`}
      />
    );
  }

  return (
    <Image
      src={urlFor(image as any).width(width).height(height).quality(quality).url()}
      alt={resolvedAlt}
      width={width}
      height={height}
      quality={quality}
      className={className}
    />
  );
}