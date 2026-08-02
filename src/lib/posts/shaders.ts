import config from '@payload-config';
import { getPayload } from 'payload';
import { FeedItem } from "@/types/FeedItem";
import { mapDocToFeedItem } from './types';
import { Shader } from "../../../payload-types";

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

export async function getShaderBySlug(slug: string): Promise<Shader | null> {
  const payload = await getPayload({ config });
  const res = await payload.find({
    collection: 'shaders',
    where: { slug: { equals: slug } },
    depth: 2,
    limit: 1,
  });
  return res.docs[0] ?? null;
}

export { getShaderItems };