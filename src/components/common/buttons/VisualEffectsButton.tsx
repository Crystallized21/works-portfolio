import { AnimatedButton } from "@/components/common/animatedComponents/AnimatedButton";

export const VisualEffectsButton = () => {
  return (
    <AnimatedButton
      gridSize={32}
      darkColor={"rgb(0 5 255 / 0.68)"}
      lightColor={"#3855ff"}
    >
      VISUAL EFFECTS
    </AnimatedButton>
  );
};