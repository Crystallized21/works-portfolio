import config from '@payload-config';
import { getPayload } from 'payload';
import { FeedItem } from "@/types/FeedItem";
import { mapDocToFeedItem } from './types';

async function getShaderItems(limit = 10): Promise<FeedItem[]> {
  const payload = await getPayload({ config });

  const res = await payload.find({
    collection: 'shaders',
    limit,
    sort: '-publishedDate',
    depth: 1,
  });

  return res.docs.map((doc) =>
    mapDocToFeedItem(doc, {
      kind: 'shader',
      hrefPrefix: '/shaders',
      titleField: 'title',
      mediaField: 'thumbnail',
      dateField: 'publishedDate',
      fallbackDateField: 'createdAt',
    })
  );
}

export async function getShaderPosts(limit = 10): Promise<FeedItem[]> {
  return getShaderItems(limit);
}

export { getShaderItems };