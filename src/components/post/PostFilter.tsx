// "use client";

// import { MODULES_CONFIG } from "@/constants/common";
// import Link from "next/link";
// import { useParams } from "next/navigation";

// export default function PostsFilter({ categories }: { categories: any[] }) {
//   const { slug } = useParams();

//   return (
//     <div className="w-full sm:w-auto my-12 overflow-auto no-scrollbar">
//       <div className="flex items-center gap-3 md:gap-4 sm:flex-wrap whitespace-nowrap px-4 lg:px-20 max-w-360 mx-auto w-max sm:w-full">
//         {categories.map((category, index) => (
//           <Link
//             key={index}
//             href={category.href}
//             className={`px-6 py-3 rounded-full text-sm lg:text-base font-medium transition-all duration-300 ${
//               category.href ===
//                 (slug || `${MODULES_CONFIG.news.categoryPath}/all`) ||
//               slug === category.slug
//                 ? "bg-[#C17104] text-white shadow-md"
//                 : "bg-gray-100/80 text-gray-700 hover:bg-gray-200"
//             }`}
//           >
//             {category.title}
//           </Link>
//         ))}
//       </div>
//     </div>
//   );
// }

export default function PostsFilter() {
  return <div>PostsFilter</div>;
}
