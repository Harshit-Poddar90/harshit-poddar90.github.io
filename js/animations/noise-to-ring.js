// Noise to ring: random dots flow through a neural network and become a ring
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

export class NoiseToData {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.layers = [4, 6, 6, 4];
    this.points = Array.from({ length: 3000 }, () => this.newPoint());
    this.clock = 20;
    this.resize();
  }

  newPoint() {
    const around = Math.random() * 2 * Math.PI,
      tube = Math.random() * 2 * Math.PI;
    const ring = 0.75 + 0.25 * Math.cos(tube);
    return {
      offset: Math.random(),
      noise: [gauss() * 0.42, gauss() * 0.42],
      route: this.layers.map((n) => Math.floor(Math.random() * n)),
      ring: [ring * Math.cos(around), ring * Math.sin(around), 0.25 * Math.sin(tube)],
    };
  }

  resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    this.w = this.canvas.clientWidth;
    this.h = this.canvas.clientHeight;
    this.canvas.width = this.w * dpr;
    this.canvas.height = this.h * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.flat = this.w > 620;
    this.unit = this.flat ? Math.min(this.h * 0.42, this.w * 0.14) : Math.min(this.w * 0.34, this.h * 0.15);
    this.noiseAt = this.at(0.135, 0.5);
    this.ringAt = this.at(0.85, 0.5);
    this.nodes = this.layers.map((n, l) =>
      Array.from({ length: n }, (_, i) => this.at(0.35 + l * 0.095, 0.5 + (i - (n - 1) / 2) * 0.145)),
    );
  }

  at(along, across) {
    return this.flat ? [along * this.w, across * this.h] : [across * this.w, along * this.h];
  }

  ringPoint(p) {
    const spin = this.clock * 0.35,
      tilt = 1.05;
    const x = p.ring[0] * Math.cos(spin) - p.ring[1] * Math.sin(spin);
    const y = p.ring[0] * Math.sin(spin) + p.ring[1] * Math.cos(spin);
    return [
      this.ringAt[0] + x * this.unit,
      this.ringAt[1] + (y * Math.cos(tilt) - p.ring[2] * Math.sin(tilt)) * this.unit,
    ];
  }

  place(p) {
    const life = (p.offset + this.clock / 16) % 1;
    const noise = [
      this.noiseAt[0] + p.noise[0] * this.unit + Math.sin(this.clock * 1.3 + p.offset * 40) * 5,
      this.noiseAt[1] + p.noise[1] * this.unit + Math.cos(this.clock * 1.1 + p.offset * 70) * 5,
    ];
    const fade = Math.min(1, life / 0.03, (1 - life) / 0.03);
    if (life < 0.18) return [noise, 0, fade];
    if (life >= 0.45) return [this.ringPoint(p), 2, fade];
    const stops = [noise, ...p.route.map((i, l) => this.nodes[l][i]), this.ringPoint(p)];
    const s = ((life - 0.18) / 0.27) * (stops.length - 1),
      k = Math.min(Math.floor(s), stops.length - 2),
      f = s - k;
    return [
      [stops[k][0] + (stops[k + 1][0] - stops[k][0]) * f, stops[k][1] + (stops[k + 1][1] - stops[k][1]) * f],
      1,
      1,
    ];
  }

  step(dt) {
    this.clock += dt;
  }

  draw() {
    const c = this.ctx;
    c.clearRect(0, 0, this.w, this.h);
    c.strokeStyle = 'rgba(176,216,203,.34)';
    c.lineWidth = 1;
    c.beginPath();
    for (let l = 0; l < this.nodes.length - 1; l++)
      for (const a of this.nodes[l])
        for (const b of this.nodes[l + 1]) {
          c.moveTo(a[0], a[1]);
          c.lineTo(b[0], b[1]);
        }
    c.stroke();
    const colors = ['#9CC7B8', '#FFD23F', '#FFFFFF'],
      placed = [[], [], []];
    for (const p of this.points) {
      const [xy, stage, fade] = this.place(p);
      placed[stage].push([xy, fade]);
    }
    placed.forEach((list, stage) => {
      c.fillStyle = colors[stage];
      const size = stage === 1 ? 3 : 2.3;
      for (const [xy, fade] of list) {
        const d = size * fade;
        c.fillRect(xy[0] - d / 2, xy[1] - d / 2, d, d);
      }
    });
    const r = this.flat ? 11 : 9;
    this.nodes.forEach((layer, l) =>
      layer.forEach((n, i) => {
        const glow = Math.max(0, Math.sin(this.clock * 2.4 - l * 1.1 + i * 0.5));
        c.beginPath();
        c.arc(n[0], n[1], r, 0, 2 * Math.PI);
        c.fillStyle = '#113A34';
        c.fill();
        c.globalAlpha = glow;
        c.fillStyle = '#FFD23F';
        c.fill();
        c.globalAlpha = 1;
        c.strokeStyle = '#FFFFFF';
        c.lineWidth = 2;
        c.stroke();
      }),
    );
  }
}
