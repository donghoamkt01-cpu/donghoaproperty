import PostCard from "./PostCard";

export default function PostsGrid({ items, className = "", columns = 3 }: { items: any[]; className?: string; columns?: number }) {
  const gridColsClass =
    {
      1: "lg:grid-cols-1",
      2: "lg:grid-cols-2",
      3: "lg:grid-cols-3",
      4: "lg:grid-cols-4",
      5: "lg:grid-cols-5",
      6: "lg:grid-cols-6",
    }[columns] || "lg:grid-cols-3";

  return (
    <section className={className}>
      <div className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-x-8 lg:gap-x-12 gap-y-12 lg:gap-y-16`}>
        {items.map((item, index) => (
          <PostCard key={item._id || item.id || index} data={item} index={index} />
        ))}
      </div>
    </section>
  );
}
