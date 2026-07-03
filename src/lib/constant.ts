export const FLAG = [
  {
    name: "Vietnamese",
    href: "/",
    active: true,
    image: "/images/flag-vn.webp",
  },
  {
    name: "English",
    href: "/en",
    active: false,
    image: "/images/flag-en.webp",
  },
];

export const SECTION_ID = {
  ADVANTAGE: "advantage",
  CATEGORY: "category",
  MARKET_SELL: "market_sell",
  MARKET_KNOWLEDGE: "market_knowledge",
  SERVICE: "service",
  TESTIMONIAL: "testimonial",
  PARTNER: "partner",
  FAQ: "faq",
};

type ModuleKey = "products" | "post";

type ModuleConfig = {
  path: string;
  categoryPath?: string;
  tagLink?: string;
};

export const MODULES_CONFIG: Record<ModuleKey, ModuleConfig> = {
  products: {
    path: "/products",
    categoryPath: "/products/category",
    tagLink: "/products/tags",
  },
  post: {
    path: "/tin-tuc",
    categoryPath: "/tin-tuc/danh-muc",
  },
};
