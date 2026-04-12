import config from '@payload-config';
import { getPayload } from 'payload';
import Link from 'next/link';

// TODO: PLEASE FUCKING REFACTOR THIS

type FeedItem = {
  id: number;
  kind: 'shader' | 'visualEffect';
  title: string;
  description?: string | null;
  href: string;
  date: string;
  imageUrl?: string | null;
  imageAlt?: string;
};

type MediaLike = {
  url?: string | null;
  thumbnailURL?: string | null;
  alt?: string;
  mimeType?: string | null;
};

function asMedia(value: unknown): MediaLike | null {
  if (!value || typeof value !== 'object') return null;
  return value as MediaLike;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export async function RecentPostsCards() {
  const payload = await getPayload({ config });

  const [shaderRes, vfxRes] = await Promise.all([
    payload.find({
      collection: 'shaders',
      limit: 100,
      sort: '-publishedDate',
      depth: 1,
    }),
    payload.find({
      collection: 'visualEffects',
      limit: 100,
      sort: '-createdAt',
      depth: 1,
    }),
  ]);

  const shaderItems: FeedItem[] = shaderRes.docs
    .filter((doc) => Boolean(doc.publishedDate))
    .map((doc) => {
      const media = asMedia(doc.thumbnail);
      return {
        id: doc.id,
        kind: 'shader',
        title: doc.title,
        description: doc.description ?? null,
        href: `/shaders/${doc.slug ?? ''}`,
        date: doc.publishedDate as string,
        imageUrl: media?.url ?? null,
        imageAlt: media?.alt ?? doc.title,
      };
    });

  const vfxItems: FeedItem[] = vfxRes.docs.map((doc) => {
    const maybePublished = (doc as { publishedDate?: string | null }).publishedDate;
    const date = maybePublished ?? doc.createdAt;

    const media = asMedia(doc.heroLoop);
    return {
      id: doc.id,
      kind: 'visualEffect',
      title: doc.name,
      description: doc.description ?? null,
      href: `/visualEffects/${doc.slug ?? ''}`,
      date,
      imageUrl: media?.url ?? null,
      imageAlt: media?.alt ?? doc.name,
    };
  });

  const items = [...shaderItems, ...vfxItems].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  if (items.length === 0) {
    return <p className="mt-4 text-sm opacity-70">No posts published yet.</p>;
  }

  return (
    <div className="mt-4 grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => {
        const previewUrl = item.imageUrl ?? null;

        return (
          <Link
            key={`${item.kind}-${item.id}`}
            href={item.href}
            className="rounded-lg border border-white/10 p-4 transition hover:border-white/30 hover:bg-white/5"
          >
            <div className="mb-3 overflow-hidden rounded-md bg-white/5 aspect-video">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={item.imageAlt ?? item.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-xs opacity-60">
                  No thumbnail
                </div>
              )}
            </div>

            <p className="mb-2 text-xs uppercase tracking-wide opacity-70">
              {item.kind === 'shader' ? 'Shader' : 'Visual Effect'} • {formatDate(item.date)}
            </p>
            <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
            {item.description ? (
              <p className="line-clamp-3 text-sm opacity-85">{item.description}</p>
            ) : null}
          </Link>
        );
      })}
    </div>
  );
}
