import { AnimatedButton } from "@/components/common/animatedComponents/AnimatedButton";

export const BlogButton = () => {
  return (
    <AnimatedButton
      gridSize={32}
      darkColor={"#00630c"}
      lightColor={"#00ff15"}
    >
      BLOG
    </AnimatedButton>
  );
};