import data from "../../mock-data/mock-data.json";
import siteData from "../../mock-data/mock-site-data.json";
import postCategoryData from "../../mock-data/mock-post-category.json";
import postData from "../../mock-data/mock-post.json";
import postDetail from "../../mock-data/mock-post-detail.json";
import { QUERIES } from "./queries";
import { fetchCMS } from "./client";

type Slug = { metadata: { slug: { current: string } }; language: string };

type API = {
  getPage: ({ locale, slug }: { locale: string; slug: string }) => Promise<any>;
  getPageSlugs: () => Promise<any[]>;
  getSite: () => Promise<any>;
  getPostCategory: () => Promise<any[]>;
  // getPosts: () => Promise<any>;
  getPostsDetail: (slug: string) => Promise<any>;
  getPosts: (params: any) => Promise<any[]>;
  getPost: (params: { locale: string; slug: string }) => Promise<any>;
  getPostSlugs: () => Promise<any[]>;

  getProducts: (params: any) => Promise<any[]>;
  getProductCategories: ({ locale }: { locale: string }) => Promise<any[]>;
  getProduct: (params: { locale: string; slug: string }) => Promise<any>;
  getProductSlugs: () => Promise<any[]>;

  getJobs: (params: any) => Promise<any[]>;
  getJob: (params: { locale: string; slug: string }) => Promise<any>;
};

export const getJobs: API["getJobs"] = async ({ locale, limit = 100 }) => {
  const jobs = await fetchCMS(QUERIES.JOBS, { locale, limit });
  return jobs;
};

export const getJob: API["getJob"] = async ({ locale, slug }) => {
  const job = await fetchCMS(QUERIES.JOB, { locale, slug });
  return job;
};

export const getPosts: API["getPosts"] = async ({ locale, category, limit = 100 }) => {
  const posts = await fetchCMS(QUERIES.POSTS, {
    locale,
    category,
    limit,
  });
  return posts;
};

export const getPage: API["getPage"] = async ({ locale, slug }: { locale: string; slug: string }) => {
  const page = await fetchCMS(QUERIES.PAGE, { locale, slug });
  return page ? Promise.resolve(page) : null;
};

export const getPageSlugs = async () => {
  const data = [{ metadata: { slug: { current: "/" } }, language: "vi" }];

  return Promise.resolve(data);
};

export const getSite: API["getSite"] = async () => {
  return Promise.resolve(siteData);
};

export const getPostsCategory: API["getPostCategory"] = async () => {
  return Promise.resolve(postCategoryData);
};

// export const getPosts: API["getPosts"] = async () => {
//   return Promise.resolve(postData);
// };

export const getPostsDetail: API["getPostsDetail"] = async (slug: string) => {
  return Promise.resolve(postDetail);
};

export const getPost: API["getPost"] = async ({ locale, slug }) => {
  const post = await fetchCMS(QUERIES.POST, { locale, slug });
  return post;
};

export const getPostSlugs: API["getPostSlugs"] = async () => {
  const slugs = await fetchCMS(QUERIES.POST_SLUG);
  return slugs;
};

export const getProductSlugs: API["getProductSlugs"] = async () => {
  const slugs = await fetchCMS(QUERIES.PRODUCT_SLUGS);
  return slugs;
};

export const getProducts: API["getProducts"] = async ({ locale, category, limit = 100 }) => {
  const products = await fetchCMS(QUERIES.PRODUCTS, {
    locale,
    category: category ?? null,
    limit,
  });
  return products;
};

export const getProductCategories: API["getProductCategories"] = async ({ locale }) => {
  const categories = await fetchCMS(QUERIES.PRODUCT_CATEGORIES, { locale });
  return categories;
};

export const getProduct: API["getProduct"] = async ({ locale, slug }) => {
  const product = await fetchCMS(QUERIES.PRODUCT, { locale, slug });
  return product;
};
