import { AnimatedButton } from "@/components/common/animatedComponents/AnimatedButton";

export const BlogButton = () => {
  return (
    <AnimatedButton
      gridSize={32}
      darkColor={"rgb(0 120 32 / 0.68)"}
      lightColor={"#00ff15"}
    >
      BLOG
    </AnimatedButton>
  );
};