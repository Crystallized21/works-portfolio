export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export type MediaLike = {
  url?: string | null;
  alt?: string;
};

export function asMedia(value: unknown): MediaLike | null {
  if (!value || typeof value !== 'object') return null;
  return value as MediaLike;
}