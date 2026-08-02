import { getShaderPosts } from "@/lib/posts/shaders";
import { PostGrid } from "@/components/posts/PostGrid";

export async function ShaderPosts() {
  const items = await getShaderPosts();

  return (
    <PostGrid items={items}/>
  );
}