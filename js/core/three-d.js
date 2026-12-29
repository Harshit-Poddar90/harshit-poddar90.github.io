// 3D: gives a drawing its 3D version when it comes near the window
const NEAR = '900px';

export function add3D(canvas, drawing, load) {
  if (!drawing) return;
  const watcher = new IntersectionObserver(
    async ([{ isIntersecting }]) => {
      if (!isIntersecting) return;
      watcher.disconnect();
      try {
        drawing.model = await load(drawing);
        drawing.draw();
      } catch (problem) {
        console.info(`"${canvas.id}" stays flat: ${problem.message}`);
      }
    },
    { rootMargin: NEAR },
  );
  watcher.observe(canvas);
}
