import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2024-01-01",
  useCdn: process.env.NODE_ENV === "production",
});

export async function fetchCMS<T>(
  query: string,
  params?: Record<string, unknown>,
  revalidate?: number,
): Promise<any> {
  return client.fetch<T>(query, params ?? {}, {
    next: { revalidate: revalidate ?? 3600 },
  });
}
