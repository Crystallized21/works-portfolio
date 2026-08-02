import { asMedia } from '@/lib/utils';
import { FeedItem } from "@/types/FeedItem";

interface MapConfig<T> {
  kind: FeedItem['kind'];
  hrefPrefix: string;
  titleField: keyof T;
  mediaField: keyof T;
  dateField: keyof T;
  fallbackDateField?: keyof T;
}

export function mapDocToFeedItem<T extends { id: string | number; slug?: string | null }>(
  doc: T,
  config: MapConfig<T>
): FeedItem {
  const media = asMedia(doc[config.mediaField] as never);
  const title = doc[config.titleField] as unknown as string;
  const date =
    (doc[config.dateField] as unknown as string) ||
    (config.fallbackDateField ? (doc[config.fallbackDateField] as unknown as string) : undefined);

  return {
    id: doc.id,
    kind: config.kind,
    title,
    href: `${config.hrefPrefix}/${doc.slug}`,
    date: date as string,
    imageUrl: media?.url ?? null,
    imageAlt: media?.alt ?? title,
  };
}