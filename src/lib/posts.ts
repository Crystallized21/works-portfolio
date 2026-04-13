import config from '@payload-config';
import { getPayload } from 'payload';
import { asMedia } from '@/lib/utils';

export type FeedItem = {
  id: string | number;
  kind: 'shader' | 'visualEffect';
  title: string;
  href: string;
  date: string;
  imageUrl: string | null;
  imageAlt: string;
};

export async function getRecentPosts(): Promise<FeedItem[]> {
  const payload = await getPayload({ config });

  const [shaderRes, vfxRes] = await Promise.all([
    payload.find({
      collection: 'shaders',
      limit: 10,
      sort: '-publishedDate',
      depth: 1
    }),
    payload.find({
      collection: 'visualEffects',
      limit: 10,
      sort: '-createdAt',
      depth: 1
    }),
  ]);

  const shaderItems: FeedItem[] = shaderRes.docs.map(( doc ) => {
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

  const vfxItems: FeedItem[] = vfxRes.docs.map(( doc ) => {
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

  return [...shaderItems, ...vfxItems].sort(
    ( a, b ) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}