import { getProductCategories, getProducts } from "@/lib/api";
import ProjectsClient from "./ProjectsClient";

export default async function ProjectsPage({ params }: any) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale || "vi";

  const [products, categories] = await Promise.all([getProducts({ locale }), getProductCategories({ locale })]);

  return <ProjectsClient locale={locale} products={products || []} categories={categories || []} />;
}
