import { Composition } from "remotion";
import { StifledLaugh } from "./StifledLaugh";

export const RemotionRoot = () => {
  return (
    <Composition
      id="StifledLaugh"
      component={StifledLaugh}
      durationInFrames={150}
      fps={30}
      width={466}
      height={410}
    />
  );
};
