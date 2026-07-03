import { PortableText, PortableTextBlock } from "@portabletext/react";
import { typographyComponents } from "./Typography";

interface ContentTextProps {
  data: PortableTextBlock[];
}

const ContentText = ({ data }: ContentTextProps) => {
  return (
    <article className="prose prose-lg flex-1">
      <PortableText value={data} components={typographyComponents} />
    </article>
  );
};

export default ContentText;
