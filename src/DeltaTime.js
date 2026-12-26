let lastTime = performance.now();

const DeltaTime = () => {
  const currentTime = performance.now();
  const deltaTime = (currentTime - lastTime) / 1000;
  lastTime = currentTime;
  return Math.min(0.05, Math.max(0, deltaTime));
};

export function resetDeltaTime() {
  lastTime = performance.now();
}

export default DeltaTime;