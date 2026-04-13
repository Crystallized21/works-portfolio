import Link from 'next/link';
import { formatDate } from '@/lib/utils';
import { FeedItem } from "@/lib/posts";
import Image from "next/image";

export function PostCard( { item }: { item: FeedItem } ) {
  return (
    <Link
      href={item.href}
      className="group rounded-lg border border-white/10 p-4 transition hover:border-white/30 hover:bg-white/5"
    >
      <div className="mb-3 overflow-hidden rounded-md bg-white/5 aspect-video relative">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.imageAlt}
            fill={true}
            className="h-full w-full object-cover transition group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs opacity-60 italic">
            No preview available
          </div>
        )}
      </div>

      <p className="mb-2 text-[10px] uppercase tracking-widest opacity-50">
        {item.kind === 'shader' ? 'Shader' : 'VFX'} • {formatDate(item.date)}
      </p>
      <h3 className="text-lg font-medium leading-tight">{item.title}</h3>
    </Link>
  );
}