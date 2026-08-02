import { PostCard } from "@/components/common/PostCard";
import { FeedItem } from "@/types/FeedItem";

interface PostGridProps {
  items: FeedItem[];
  emptyMessage?: string;
}

export function PostGrid( { items, emptyMessage = "Nothing here yet." }: PostGridProps ) {
  if (items.length === 0) {
    return <p className="mt-8 text-center opacity-50">{emptyMessage}</p>;
  }

  return (
    <section className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map(( item ) => (
        <PostCard key={`${item.kind}-${item.id}`} item={item}/>
      ))}
    </section>
  );
}