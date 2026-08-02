import { getBlogPosts } from '@/lib/posts/posts';
import { PostGrid } from "@/components/posts/PostGrid";

export async function BlogPosts() {
  const items = await getBlogPosts();
  return <PostGrid items={items} emptyMessage="No blog posts yet." />;
}