import TextLogo from "@/components/TextLogo";
import Link from "next/link";
import { ShaderButton } from "@/components/common/buttons/ShaderButton";
import { VisualEffectsButton } from "@/components/common/buttons/VisualEffectsButton";
import { BlogButton } from "@/components/common/buttons/BlogButton";

export const NavigationBar = () => {
  return (
    <div className="flex flex-row items-center px-8 gap-4 mb-4">
      <TextLogo/>

      <span
        aria-hidden="true"
        className="text-6xl leading-none select-none"
      >
        /
      </span>

      <div className="pt-2 flex items-center gap-2">
        <Link href="/shaders">
          <ShaderButton/>
        </Link>
        <Link href="/visualEffects">
          <VisualEffectsButton/>
        </Link>
        <Link href="/blog">
          <BlogButton/>
        </Link>
      </div>
    </div>
  );
};