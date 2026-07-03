import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import React from "react";
import SanityImage from "./SanityImage";

const typographyVariants = cva("", {
  variants: {
    variant: {
      h1: "md:text-5xl text-4xl font-oswald font-bold whitespace-pre-line leading-snug",
      h2: "scroll-m-20 text-3xl font-semibold tracking-tight",
      h3: "text-4xl font-oswald tracking-wide text-3xl font-bold",
      h4: "scroll-m-20 text-xl font-semibold tracking-tight",
      p: "leading-7 [&:not(:first-child)]:mt-6",
      description: "mb-8 text-gray-600",
      blockquote: "mt-6 border-l-2 border-primary-500 bg-primary/10 p-4 italic",
      list: "my-6 ml-6 list-disc [&>li]:mt-2",
      lead: "text-xl text-muted-foreground",
      large: "text-lg font-semibold",
      small: "text-sm font-medium leading-none",
      muted: "text-sm text-muted-foreground",
    },
  },
  defaultVariants: {
    variant: "p",
  },
});

export interface TypographyProps extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof typographyVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div" | "span";
}

export function Typography({ className, variant, as: Component = "p", ...props }: TypographyProps) {
  return <Component className={cn(typographyVariants({ variant, className }))} {...props} />;
}

const typographyComponents: PortableTextComponents = {
  block: {
    h1: ({ children }) => <Typography variant="h1">{children}</Typography>,
    h2: ({ children }) => <Typography variant="h2">{children}</Typography>,
    h3: ({ children }) => (
      <Typography variant="h3" className="mb-2 mt-6">
        {children}
      </Typography>
    ),
    normal: ({ children }) => <Typography variant="p">{children}</Typography>,
    blockquote: ({ children }) => <Typography variant="blockquote">{children}</Typography>,
  },
  list: {
    bullet: ({ children }) => <ul className="mb-4 list-inside list-disc pl-5">{children}</ul>,
    number: ({ children }) => <ol className="mb-4 list-inside list-decimal pl-5">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li className="mb-2">{children}</li>,
    number: ({ children }) => <li className="mb-2">{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic text-primary">{children}</em>,
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;

      return (
        <div className="my-6">
          <SanityImage image={value} alt={value.alt || "image"} width={1200} height={800} className="" />
        </div>
      );
    },
  },
};

export { typographyVariants, typographyComponents };
