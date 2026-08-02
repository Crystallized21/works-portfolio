import { Suspense } from "react";
import { BlogPosts } from "@/components/posts/postComponents/BlogPosts";

export default function BlogPage() {
  return (
    <div className="flex flex-1 flex-col items-start ml-8">
      <h1 className="text-4xl font-bold">Blog</h1>
      <Suspense>
        <BlogPosts />
      </Suspense>
    </div>
  );
}