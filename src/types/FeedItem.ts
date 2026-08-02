export type FeedItem = {
  id: string | number;
  kind: 'shader' | 'visualEffect' | 'post';
  title: string;
  href: string;
  date: string;
  imageUrl: string | null;
  imageAlt: string;
};
