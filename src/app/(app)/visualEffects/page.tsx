import { Suspense } from "react";
import { VisualEffectPosts } from "@/components/posts/postComponents/VisualEffectPosts";

export default function VisualEffectsPage() {
  return (
    <div className="flex flex-1 flex-col items-start ml-8">
      <h1 className="text-4xl font-bold">Visual Effects</h1>
      <Suspense>
        <VisualEffectPosts />
      </Suspense>
    </div>
  );
}