import { builder } from "@/lib/imageUrlBuilder";
import { SanityImageSource } from "@sanity/image-url";
import Image from "next/image";

type ImgProps = {
  image: SanityImageSource;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
};

export const Img = ({
  image,
  alt,
  width,
  height,
  fill = false,
  className,
  priority = false,
  sizes = "100vw",
  quality = 75,
  objectFit = "cover",
}: ImgProps) => {
  if (!image) return null;

  const asset = (image as any)?.asset;
  const [w, h] = asset?._ref?.split("-")[2].split("x").map(Number) ?? [
    800, 600,
  ];

  const finalWidth = width ?? (height ? height * (w / h) : w);
  const finalHeight = height ?? (width ? width * (h / w) : h);

  const srcBuilder = builder
    .image(image)
    .auto("format")
    .quality(quality)
    .fit("crop");

  const src =
    asset?.hotspot || asset?.crop
      ? srcBuilder.crop("center").url()
      : srcBuilder.url();

  const blur = builder
    .image(image)
    .width(20)
    .quality(20)
    .blur(50)
    .auto("format")
    .url();

  return (
    <>
      <div className="absolute inset-0 bg-cover bg-center" />
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : finalWidth}
        height={fill ? undefined : finalHeight}
        fill={fill}
        className={`${className}`}
        sizes={sizes}
        quality={quality}
        priority={priority}
        placeholder="empty"
        blurDataURL={blur}
        loading={priority ? "eager" : "lazy"}
        style={{ objectFit }}
      />
    </>
  );
};
