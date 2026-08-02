import config from '@payload-config';
import { getPayload } from 'payload';
import { asMedia } from '@/lib/utils';
import { FeedItem } from "@/types/FeedItem";

async function getShaderItems(limit = 10): Promise<FeedItem[]> {
  const payload = await getPayload({ config });

  const res = await payload.find({
    collection: 'shaders',
    limit,
    sort: '-publishedDate',
    depth: 1,
  });

  return res.docs.map((doc) => {
    const media = asMedia(doc.thumbnail);
    return {
      id: doc.id,
      kind: 'shader',
      title: doc.title,
      href: `/shaders/${doc.slug}`,
      date: (doc.publishedDate as string) || (doc.createdAt as string),
      imageUrl: media?.url ?? null,
      imageAlt: media?.alt ?? doc.title,
    };
  });
}

async function getVisualEffectItems(limit = 10): Promise<FeedItem[]> {
  const payload = await getPayload({ config });

  const res = await payload.find({
    collection: 'visualEffects',
    limit,
    sort: '-createdAt',
    depth: 1,
  });

  return res.docs.map((doc) => {
    const media = asMedia(doc.heroLoop);
    return {
      id: doc.id,
      kind: 'visualEffect',
      title: doc.name,
      href: `/visualEffects/${doc.slug}`,
      date: doc.createdAt as string,
      imageUrl: media?.url ?? null,
      imageAlt: media?.alt ?? doc.name,
    };
  });
}

export async function getRecentPosts(): Promise<FeedItem[]> {
  const [shaderItems, vfxItems] = await Promise.all([
    getShaderItems(),
    getVisualEffectItems(),
  ]);

  return [...shaderItems, ...vfxItems].sort(
    ( a, b ) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export async function getShaderPosts(limit = 10): Promise<FeedItem[]> {
  return getShaderItems(limit);
}