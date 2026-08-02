import { getVisualEffectPosts } from '@/lib/posts/visual-effects';
import { PostGrid } from '@/components/posts/PostGrid';

export async function VisualEffectPosts() {
  const items = await getVisualEffectPosts();
  return <PostGrid items={items} emptyMessage="No visual effect posts yet." />;
}