import { getRecentPosts } from '@/lib/posts';
import { PostCard } from "@/components/common/PostCard";

export async function RecentPosts() {
  const items = await getRecentPosts();

  if (items.length === 0) {
    return <p className="mt-8 text-center opacity-50">Nothing here yet.</p>;
  }

  return (
    <section className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <PostCard key={`${item.kind}-${item.id}`} item={item} />
      ))}
    </section>
  );
}