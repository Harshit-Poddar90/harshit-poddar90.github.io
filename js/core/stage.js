// Stage: one animation loop for all drawings on the page

const LONGEST_STEP = 0.05;

export class Stage {
  constructor({ playing = true } = {}) {
    this.playing = playing;
    this.scenes = new Map();
    this.onResize = new ResizeObserver((entries) => entries.forEach(({ target }) => this.resize(target)));
    this.onView = new IntersectionObserver((entries) => entries.forEach((entry) => this.setVisible(entry)), {
      threshold: 0.2,
    });
  }

  add(canvas, create, afterDraw = () => {}) {
    try {
      const drawing = create(canvas);
      drawing.draw();
      this.scenes.set(canvas, { drawing, visible: false, afterDraw });
      this.onResize.observe(canvas);
      this.onView.observe(canvas);
      return drawing;
    } catch (problem) {
      console.error(`The drawing "${canvas.id}" could not start`, problem);
      return null;
    }
  }

  resize(canvas) {
    const { drawing } = this.scenes.get(canvas);
    drawing.resize();
    drawing.draw();
  }

  setVisible({ target, isIntersecting }) {
    this.scenes.get(target).visible = isIntersecting;
    this.run();
  }

  setRunning(canvas, isRunning) {
    this.onView.unobserve(canvas);
    this.scenes.get(canvas).visible = isRunning;
    this.run();
  }

  drawIfPaused(drawing) {
    if (!this.playing) drawing?.draw();
  }

  run() {
    cancelAnimationFrame(this.frame);
    let last = 0;
    const tick = (now) => {
      const active = [...this.scenes.values()].filter((scene) => scene.visible);
      if (!this.playing || !active.length) return;
      const seconds = last ? Math.min((now - last) / 1000, LONGEST_STEP) : 0;
      last = now;
      active.forEach(({ drawing, afterDraw }) => {
        drawing.step(seconds);
        drawing.draw();
        afterDraw();
      });
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }
}
