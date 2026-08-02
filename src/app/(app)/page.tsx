import { Suspense } from "react";
import { RecentPosts } from "@/components/posts/postComponents/RecentPosts";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-start ml-8">
      <p className="text-lg mb-4">
        Welcome to my area of learning. You can think of this as a &#34;blog&#34; documentating my learning on shaders, VFX or
        whatever technical artist things related.
        <br/>
        Games, and especially game development still holds a special place in my heart. Which is why I am trying my best
        to learn as much as I can about the technical side of game development.
        <br/>
        I am hoping that this will not only help
        me to learn more about games but also help others who are interested in learning about these topics.
      </p>

      <h1 className="text-4xl font-bold">Recent Posts</h1>
      
      <Suspense>
        <RecentPosts/>
      </Suspense>
      {/* payload stuff here */}
    </div>
  );
}
