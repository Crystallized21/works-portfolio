import { FeedItem } from "@/types/FeedItem";
import { getShaderItems } from './shaders';
import { getVisualEffectItems } from './visual-effects';
import { getBlogItems } from './posts';

export async function getRecentPosts(): Promise<FeedItem[]> {
  const [shaderItems, vfxItems, blogItems] = await Promise.all([
    getShaderItems(),
    getVisualEffectItems(),
    getBlogItems(),
  ]);

  return [...shaderItems, ...vfxItems, ...blogItems].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}