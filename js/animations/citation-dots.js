// Citation dots: every dot is one citation. They gather in circles, one circle for every paper
import { clamp, dice, ease, mix } from '../core/maths.js';

const NIGHT_SKY = { travel: 1.2, spread: 1.1 };
const MOVE = { travel: 0.9, spread: 0.35 };
const LARGEST = 13;
const SMALLEST = 3.5;
const NARROW = 760;
const TURN = Math.PI * (3 - Math.sqrt(5));
const FONT = "600 16px 'Familjen Grotesk', sans-serif";
const LINE = 20;
const YELLOW = '#ffd23f';
const BLUE = '#7fb0ff';

export class CitationDots {
  constructor(canvas, papers, isStill) {
    this.canvas = canvas;
    this.pen = canvas.getContext('2d');
    this.papers = papers.map((paper) => ({
      ...paper,
      radius: paper.citations ? Math.sqrt(paper.citations) + 0.5 : 1.5,
      light: 1,
      goal: 1,
      size: 1,
      place: [0, 0],
    }));
    this.by = 'topic';
    this.nameOf = (key) => key;
    this.clock = 0;
    this.isStill = isStill;
    const roll = dice(11);
    this.dots = this.papers.flatMap((paper) =>
      Array.from({ length: paper.citations }, (_, i) => ({
        paper,
        way: Math.sqrt(i + 0.5),
        angle: i * TURN,
        start: [roll(), roll()],
        late: roll(),
        bend: roll() - 0.5,
        shade: 0.72 + roll() * 0.28,
      })),
    );
    this.resize();
    this.scatter();
  }

  get landed() {
    return this.dots.filter((dot) => this.shareOf(dot) >= 1).length;
  }

  resize() {
    this.sharpness = Math.min(2, window.devicePixelRatio || 1);
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.canvas.width = this.width * this.sharpness;
    this.canvas.height = this.height * this.sharpness;
    this.arrange();
  }

  scatter() {
    this.dots.forEach((dot) => {
      dot.from = [dot.start[0] * this.width, dot.start[1] * this.height];
    });
    this.move = { ...NIGHT_SKY, at: this.isStill ? -9 : 0.3 };
  }

  sortBy(by) {
    this.dots.forEach((dot) => {
      dot.from = this.placeOf(dot);
    });
    this.by = by;
    this.arrange();
    this.move = { ...MOVE, at: this.isStill ? -9 : this.clock };
  }

  light(isLit) {
    this.papers.forEach((paper) => {
      paper.goal = isLit(paper) ? 1 : 0.16;
      if (this.isStill) paper.light = paper.goal;
    });
  }

  arrange() {
    const groups = [...new Set(this.papers.map((paper) => paper[this.by]))]
      .sort((a, b) => (this.by === 'year' ? a - b : 0))
      .map((key) => pack(this.papers.filter((paper) => paper[this.by] === key)));
    groups.forEach((group) => {
      group.name = this.nameOf(String(group.papers[0][this.by]));
    });
    this.pen.font = FONT;
    this.unit = LARGEST;
    while (!this.fill(groups) && this.unit > SMALLEST) this.unit -= 0.25;
  }

  fill(groups) {
    const { pen, unit, width } = this;
    const rows = [[]];
    let used = 0;
    groups.forEach((group) => {
      const longest = Math.max(...group.name.split(' ').map((word) => pen.measureText(word).width));
      group.wide = Math.max(group.width * unit, longest) + 18;
      if (width < NARROW && used + group.wide > width && rows.at(-1).length) {
        rows.push([]);
        used = 0;
      }
      rows.at(-1).push(group);
      used += group.wide;
    });
    const heights = rows.map((row) => Math.max(...row.map((group) => group.height)) * unit);
    this.labels = [];
    const lines = rows.map((row) => {
      const space = (width - row.reduce((sum, group) => sum + group.wide, 0)) / row.length;
      const all = row.map((group) => wrap(pen, group.name, group.wide + Math.min(space, 60)));
      return { space, all, most: Math.max(...all.map((list) => list.length)) };
    });
    const total = heights.reduce((sum, height, i) => sum + height + lines[i].most * LINE + 12, 0);
    const isRoomy = rows.every((row) => row.reduce((sum, group) => sum + group.wide, 0) <= width);
    const gap = (this.height - total) / (rows.length + 1);
    let top = Math.max(0, gap);
    rows.forEach((row, i) => {
      const { space, all, most } = lines[i];
      let left = 0;
      row.forEach((group, j) => {
        const middle = [left + (group.wide + space) / 2, top + heights[i] / 2];
        group.papers.forEach((paper, k) => {
          paper.place = [middle[0] + group.places[k][0] * unit, middle[1] + group.places[k][1] * unit];
        });
        this.labels.push({ lines: all[j], x: middle[0], y: top + heights[i] + 12 + LINE * 0.75, group });
        left += group.wide + space;
      });
      top += heights[i] + most * LINE + 12 + Math.max(0, gap);
    });
    return isRoomy && gap >= 6;
  }

  find(x, y) {
    const near = this.papers
      .map((paper) => ({ paper, far: Math.hypot(paper.place[0] - x, paper.place[1] - y) - paper.radius * this.unit }))
      .sort((a, b) => a.far - b.far)[0];
    return near.far < 10 ? near.paper : null;
  }

  shareOf(dot) {
    const { at, travel, spread } = this.move;
    return clamp((this.clock - at - dot.late * spread) / travel);
  }

  homeOf({ paper, way, angle }) {
    const turned = angle + this.clock * (this.isStill ? 0 : 0.09);
    const far = way * this.unit * paper.size;
    return [paper.place[0] + Math.cos(turned) * far, paper.place[1] + Math.sin(turned) * far];
  }

  placeOf(dot) {
    const share = ease(this.shareOf(dot));
    const home = this.homeOf(dot);
    if (share >= 1) return home;
    const bow = Math.sin(share * Math.PI) * dot.bend * 0.5;
    const [x, y] = mix(dot.from, home, share);
    return [x + (home[1] - dot.from[1]) * bow, y - (home[0] - dot.from[0]) * bow];
  }

  step(seconds) {
    this.clock += seconds;
    const quick = Math.min(1, seconds * 7);
    this.papers.forEach((paper) => {
      paper.light += (paper.goal - paper.light) * quick;
      paper.size += ((paper === this.chosen ? 1.05 : 1) - paper.size) * quick;
    });
  }

  draw() {
    const { pen, sharpness, unit, clock } = this;
    pen.setTransform(sharpness, 0, 0, sharpness, 0, 0);
    pen.clearRect(0, 0, this.width, this.height);
    const shown = ease(clock - this.move.at, this.move.travel * 0.6, this.move.travel + this.move.spread);

    pen.lineWidth = 2;
    this.papers.forEach((paper) => {
      const isChosen = paper === this.chosen;
      if (paper.citations && !isChosen) return;
      pen.globalAlpha = shown * paper.light;
      pen.strokeStyle = isChosen ? '#ffffff' : colourOf(paper);
      circle(pen, paper.place, paper.citations ? (paper.radius * paper.size + 0.55) * unit : unit * 0.7);
      pen.stroke();
      if (paper.citations || !isChosen) return;
      circle(pen, paper.place, unit * 1.6);
      pen.stroke();
    });

    this.dots.forEach((dot) => {
      const share = this.shareOf(dot);
      const wave = 0.5 + 0.5 * Math.sin(clock * 1.4 - dot.way * 0.9 + dot.paper.radius);
      pen.globalAlpha = dot.paper.light * mix(0.4, dot.shade * mix(0.85, 1, wave), share);
      pen.fillStyle = colourOf(dot.paper);
      circle(pen, this.placeOf(dot), mix(2.2, unit * mix(0.62, 0.72, wave), share));
      pen.fill();
    });

    pen.font = FONT;
    pen.textAlign = 'center';
    pen.fillStyle = '#ffffff';
    this.labels.forEach(({ lines, x, y, group }) => {
      pen.globalAlpha = shown * Math.max(0.45, ...group.papers.map((paper) => paper.light));
      lines.forEach((line, i) => pen.fillText(line, x, y + i * LINE));
    });
    pen.globalAlpha = 1;
  }
}

const colourOf = (paper) => (paper.isFirst ? YELLOW : BLUE);

function circle(pen, [x, y], radius) {
  pen.beginPath();
  pen.arc(x, y, radius, 0, Math.PI * 2);
}

function pack(papers) {
  const sorted = [...papers].sort((a, b) => b.radius - a.radius);
  const places = [];
  sorted.forEach((paper, i) => {
    if (!i) {
      places.push([0, 0]);
      return;
    }
    const isFree = ([x, y]) =>
      places.every(([a, b], j) => Math.hypot(a - x, b - y) >= sorted[j].radius + paper.radius + 1.4);
    const spots = places.flatMap(([a, b], j) => {
      const far = sorted[j].radius + paper.radius + 1.45;
      return Array.from({ length: 48 }, (_, k) => (k * Math.PI) / 24).map((angle) => [
        a + Math.cos(angle) * far,
        b + Math.sin(angle) * far,
      ]);
    });
    places.push(spots.filter(isFree).sort((a, b) => Math.hypot(a[0], a[1] * 1.5) - Math.hypot(b[0], b[1] * 1.5))[0]);
  });
  const edges = [0, 1].map((axis) => [
    Math.min(...places.map((place, i) => place[axis] - sorted[i].radius)),
    Math.max(...places.map((place, i) => place[axis] + sorted[i].radius)),
  ]);
  const middle = edges.map(([low, high]) => (low + high) / 2);
  return {
    papers: sorted,
    places: places.map((place) => place.map((value, axis) => value - middle[axis])),
    width: edges[0][1] - edges[0][0] + 1.5,
    height: edges[1][1] - edges[1][0] + 1.5,
  };
}

function wrap(pen, text, width) {
  const lines = [''];
  text.split(' ').forEach((word) => {
    const longer = `${lines.at(-1)} ${word}`.trim();
    if (pen.measureText(longer).width <= width || !lines.at(-1)) lines[lines.length - 1] = longer;
    else lines.push(word);
  });
  return lines;
}
