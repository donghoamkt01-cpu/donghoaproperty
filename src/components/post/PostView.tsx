import { datalist } from "framer-motion/client";
import ContentText from "../ui/ContentText";

interface Props {
  data: any;
}

export default function PostView({ data }: Props) {
  return (
    <div className="mt-6">
      <ContentText data={data?.content} />
    </div>
  );
}
