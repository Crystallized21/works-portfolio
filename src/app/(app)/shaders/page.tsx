import { Suspense } from "react";
import { ShaderPosts } from "@/components/posts/postComponents/ShaderPosts";

export default function ShaderPage() {
  return (
    <div className="flex flex-1 flex-col items-start ml-8">
      <h1 className="text-4xl font-bold">
        Shaders
      </h1>

      <Suspense>
        <ShaderPosts/>
      </Suspense>
    </div>
  );
}