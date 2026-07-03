const QUERIES = {
  PAGE: `*[_type == "page" && language == $locale && metadata.slug.current == $slug][0]{...}`,
  PAGE_SLUGS: `*[_type == "page"] {metadata { slug { current } }, language}`,
  PRODUCT_SLUGS: `*[_type == "product"] {metadata { slug { current } }, language}`,
  POST_SLUG: `*[_type == "post"] {metadata { slug { current } }, language}`,
  SITE: `*[_type == "siteSettings" && language == $locale][0]{...,
  catalog{
    asset->{
      url
    }
  }}`,
  PRODUCTS: `*[_type == "product" && language == $locale && ($category == null || category._ref == $category)]| order(_updatedAt desc)[0...$limit]{
    ...,
    category->{
      _id,
      title
    }
  }`,
  PRODUCT_CATEGORIES: `*[_type == "productCategory" && language == $locale]| order(_updatedAt desc){...}`,
  PRODUCT: `*[_type == "product" && language == $locale && metadata.slug.current == $slug][0]{...}`,
  POSTS: `*[_type == "post"][0...$limit]`,
  POST_CATEGORIES: `*[_type == "postCategory" && language == $locale]| order(_updatedAt desc){...}`,
  POST: `*[_type == "post" && metadata.slug.current == $slug][0]{...}`,

  JOBS: `*[_type == "job" && language == $locale][0...$limit]`,
  JOB: `*[_type == "job" && language == $locale && metadata.slug.current == $slug][0]{...}`,
};

export { QUERIES };
