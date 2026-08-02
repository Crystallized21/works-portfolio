import config from '@payload-config';
import { getPayload } from 'payload';
import { FeedItem } from "@/types/FeedItem";
import { mapDocToFeedItem } from './types';

async function getBlogItems(limit = 10): Promise<FeedItem[]> {
  const payload = await getPayload({ config });

  const res = await payload.find({
    collection: 'posts',
    limit,
    sort: '-publishedDate',
    depth: 1,
  });

  return res.docs.map((doc) =>
    mapDocToFeedItem(doc, {
      kind: 'post',
      hrefPrefix: '/blog',
      titleField: 'title',
      mediaField: 'thumbnail',
      dateField: 'publishedDate',
    })
  );
}

export async function getBlogPosts(limit = 10): Promise<FeedItem[]> {
  return getBlogItems(limit);
}

export { getBlogItems };