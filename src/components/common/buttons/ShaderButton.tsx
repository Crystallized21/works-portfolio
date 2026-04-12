import { AnimatedButton } from "@/components/common/animatedComponents/AnimatedButton";

export const ShaderButton = () => {
  return (
    <AnimatedButton
      gridSize={64}
      lightColor={"#bf6c00"}
      darkColor={"#ff9238"}
    >
      SHADERS
    </AnimatedButton>
  );
};