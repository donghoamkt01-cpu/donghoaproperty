import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";

export const builder = createImageUrlBuilder(client);

export function urlFor(source: string) {
  return builder.image(source);
}
