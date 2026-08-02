import { PostGrid } from '@/components/posts/PostGrid';
import { getRecentPosts } from "@/lib/posts/posts";

export async function RecentPosts() {
  const items = await getRecentPosts();

  return (
    <PostGrid items={items}/>
  );
}