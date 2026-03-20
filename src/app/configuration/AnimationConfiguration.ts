export namespace AnimationConfiguration {
  export const enableAnimations: boolean = true;
  export const defaults: {
    duration: number;
    delay: number;
    damping: number;
    stiffness: number;
    scale: number;
  } = {
    duration: 1000,
    delay: 0,
    damping: 60,
    stiffness: 0,
    scale: 0.6,
  };
}

export const useAnimation = () => {
  return AnimationConfiguration.enableAnimations
    ? AnimationConfiguration.defaults
    : null;
};
