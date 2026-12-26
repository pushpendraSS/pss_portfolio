let lastTime = performance.now();

/**
 * Returns elapsed frame time in seconds, clamped to 50ms so tab switches
 * or background pauses never cause physics/animation jumps on resume.
 */
const DeltaTime = (): number => {
  const currentTime = performance.now();
  const deltaTime = (currentTime - lastTime) / 1000;
  lastTime = currentTime;
  return Math.min(0.05, Math.max(0, deltaTime));
};

export function resetDeltaTime(): void {
  lastTime = performance.now();
}

export default DeltaTime;