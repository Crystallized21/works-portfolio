import config from '@payload-config';
import { getPayload } from 'payload';
import { FeedItem } from "@/types/FeedItem";
import { mapDocToFeedItem } from './types';

async function getVisualEffectItems(limit = 10): Promise<FeedItem[]> {
  const payload = await getPayload({ config });

  const res = await payload.find({
    collection: 'visualEffects',
    limit,
    sort: '-createdAt',
    depth: 1,
  });

  return res.docs.map((doc) =>
    mapDocToFeedItem(doc, {
      kind: 'visualEffect',
      hrefPrefix: '/visualEffects',
      titleField: 'name',
      mediaField: 'heroLoop',
      dateField: 'createdAt',
    })
  );
}

export async function getVisualEffectPosts(limit = 10): Promise<FeedItem[]> {
  return getVisualEffectItems(limit);
}

export { getVisualEffectItems };