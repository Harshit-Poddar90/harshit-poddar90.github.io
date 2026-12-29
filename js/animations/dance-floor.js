// Dance or tempo: a small ballroom where eight couples dance to one beat

const DANCE_TURN = 2 * Math.PI;

function danceWave(beat, beats) {
  return Math.sin((beat / beats) * DANCE_TURN);
}

function danceLand(beat, share = 0.6) {
  const moved = Math.max(0, ((beat % 1) - 1 + share) / share);
  return Math.floor(beat) + moved * moved * (3 - 2 * moved);
}

function dancePoint(who, ahead, left, height) {
  const z = who.z + who.sin * ahead - who.cos * left;
  return { x: who.x + who.cos * ahead + who.sin * left, y: z * DanceFloor.TILT - height - who.lift, z };
}

export class DanceFloor {
  static COLOR = {
    sky: '#D5E3F0',
    white: '#FFFFFF',
    ink: '#0E1A2E',
    cobalt: '#1B45D7',
    yellow: '#FFD23F',
    red: '#C9281B',
    pink: '#F7AFC6',
    light: '#9AD0F5',
    leaf: '#A9D18E',
    deep: '#113A34',
  };
  static SKIN = ['#6B422B', '#8D5A3B', '#A56B45', '#C98B62', '#E8B48C', '#F0C6A0'];
  static HAIR = ['#20150F', '#3A241A', '#8A4B22', '#B9793A'];

  static BEATS_PER_SECOND = 1.9;
  static FIRST_BEAT = 3.08;
  static EASE = 0.3;
  static CATCH_UP = 0.1;
  static TILT = 0.34;
  static ONE_ROW = 2.1;
  static BODY = { head: 0.87, neck: 0.76, shoulder: 0.7, waist: 0.55, hip: 0.4 };

  static REST = {
    x: 0,
    turn: 0,
    gap: 0.14,
    open: 0,
    spin: 0,
    lift: 0,
    lean: 0,
    sway: 0,
    flare: 0,
    stride: 0.05,
    reach: 0.62,
    hold: 'closed',
  };

  static COUPLES = [
    {
      name: 'waltz',
      suit: 'ink',
      legs: 'ink',
      dress: 'pink',
      hem: 0.08,
      skin: [4, 5],
      hair: [1, 2],
      dance: (b) => ({
        turn: (danceLand(b) * DANCE_TURN) / 6,
        lift: 0.03 - 0.03 * danceWave(b + 0.75, 3),
        flare: 0.03,
        steps: b,
      }),
    },
    {
      name: 'jive',
      suit: 'red',
      legs: 'ink',
      dress: 'yellow',
      hem: 0.3,
      skin: [1, 2],
      hair: [0, 0],
      dance: (b) => ({
        hold: 'open',
        gap: 0.2 + 0.05 * danceWave(b, 2),
        spin: danceLand(b / 4, 0.4) * DANCE_TURN,
        lean: 0.07 * danceWave(b, 2),
        lift: 0.09 * Math.abs(danceWave(b, 2)),
        flare: 0.05,
        stride: 0.13,
        reach: 0.5,
        steps: 2 * b,
      }),
    },
    {
      name: 'tango',
      suit: 'ink',
      legs: 'ink',
      dress: 'red',
      hem: 0.14,
      skin: [3, 4],
      hair: [0, 1],
      dance: (b) => {
        const side = danceWave(danceLand(b / 4, 0.15) + 0.5, 2);
        const walked = 4 - Math.abs((danceLand(b, 0.35) % 8) - 4);
        return { x: 0.08 * (walked - 2), turn: 0.8 * side, lean: 0.09 * side, lift: -0.04, stride: 0.12, steps: b };
      },
    },
    {
      name: 'samba',
      suit: 'yellow',
      legs: 'cobalt',
      dress: 'light',
      hem: 0.32,
      skin: [0, 1],
      hair: [0, 0],
      dance: (b) => ({
        hold: 'free',
        x: 0.06 * danceWave(b, 4),
        gap: 0.19,
        open: DANCE_TURN / 4,
        lean: 0.1 * danceWave(b, 4),
        lift: 0.05 * Math.abs(danceWave(b, 2)),
        sway: 0.05 * danceWave(b, 2),
        reach: 0.92,
        steps: b,
      }),
    },
    {
      name: 'viennese waltz',
      suit: 'cobalt',
      legs: 'cobalt',
      dress: 'leaf',
      hem: 0.07,
      skin: [5, 3],
      hair: [3, 1],
      dance: (b) => ({
        x: 0.1 * danceWave(b, 12),
        turn: (b * DANCE_TURN) / 3,
        lean: 0.06 * danceWave(b, 12),
        flare: 0.09,
        steps: b,
      }),
    },
    {
      name: 'cha-cha',
      suit: 'white',
      legs: 'ink',
      dress: 'cobalt',
      hem: 0.3,
      skin: [2, 5],
      hair: [0, 3],
      dance: (b) => ({
        hold: 'open',
        x: 0.11 * danceWave(danceLand(b), 8),
        gap: 0.18,
        open: 0.5,
        sway: 0.03 * danceWave(b, 1),
        stride: 0.07,
        reach: 0.85 + 0.1 * danceWave(b, 4),
        steps: b % 4 < 2 ? b : 2 * b,
      }),
    },
    {
      name: 'quickstep',
      suit: 'deep',
      legs: 'deep',
      dress: 'yellow',
      hem: 0.12,
      skin: [5, 0],
      hair: [2, 0],
      dance: (b) => ({
        x: 0.12 * danceWave(b, 8),
        turn: 0.5 * danceWave(b + 2, 8),
        lean: 0.08 * danceWave(b + 2, 8),
        lift: 0.06 * Math.abs(danceWave(b, 2)),
        stride: 0.09,
        steps: 2 * b,
      }),
    },
    {
      name: 'rumba',
      suit: 'pink',
      legs: 'ink',
      dress: 'red',
      hem: 0.22,
      skin: [4, 2],
      hair: [2, 0],
      dance: (b) => ({
        hold: 'open',
        gap: 0.18 + 0.04 * danceWave(b, 4),
        turn: 0.5 * danceWave(b, 8),
        open: 0.7 + 0.5 * danceWave(b, 8),
        sway: 0.07 * danceWave(b, 2),
        steps: b,
      }),
    },
  ];

  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tempo = 1;
    this.speed = 1;
    this.beat = this.lampBeat = DanceFloor.FIRST_BEAT;
    this.resize();
  }

  setTempo(rate) {
    this.tempo = Math.min(1.1, Math.max(0.9, rate));
  }

  resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.canvas.width = Math.round(this.width * ratio);
    this.canvas.height = Math.round(this.height * ratio);
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.arrange();
  }

  arrange() {
    const { width, height } = this,
      { COUPLES, ONE_ROW } = DanceFloor;
    const oneRow = width > height * ONE_ROW,
      perRow = oneRow ? COUPLES.length : COUPLES.length / 2;
    const [back, front] = oneRow ? [0.66, 0.79] : [0.445, 0.79];
    this.wall = height * (oneRow ? 0.4 : 0.29);
    this.stage = height * 0.87;
    this.size = Math.min((width / perRow) * 1.38, height * (oneRow ? 0.5 : 0.34));
    const margin = this.size * 0.15,
      column = (width - 2 * margin) / perRow;
    this.spots = COUPLES.map((couple, i) => {
      const inFront = oneRow ? i % 2 === 0 : i >= perRow;
      return { couple, x: margin + ((i % perRow) + 0.5) * column, y: height * (inFront ? front : back) };
    }).sort((a, b) => a.y - b.y);
  }

  step(dt) {
    const { BEATS_PER_SECOND, EASE, CATCH_UP } = DanceFloor;
    let wanted = this.tempo;
    if (Math.abs(this.tempo - 1) < 0.005) {
      wanted = 1 - Math.min(CATCH_UP, Math.max(-CATCH_UP, 0.4 * this.drift()));
    }
    this.speed += (wanted - this.speed) * (1 - Math.exp(-dt / EASE));
    this.beat += dt * BEATS_PER_SECOND * this.speed;
    this.lampBeat += dt * BEATS_PER_SECOND;
  }

  drift() {
    const ahead = this.beat - this.lampBeat;
    return ahead - Math.round(ahead);
  }

  pulse(beat) {
    const t = beat % 1;
    return t < 0.08 ? t / 0.08 : ((1 - t) / 0.92) ** 2;
  }

  draw() {
    if (this.width < 1 || this.height < 1) return;
    this.drawRoom();
    this.spots.forEach((spot) => this.drawBeat(spot));
    this.spots.forEach((spot) => this.drawCouple(spot));
    this.drawLamps();
  }

  rect(color, x, y, width, height) {
    this.ctx.fillStyle = DanceFloor.COLOR[color];
    this.ctx.fillRect(x, y, width, height);
  }

  oval(color, x, y, radiusX, radiusY, line) {
    this.ctx.fillStyle = this.ctx.strokeStyle = DanceFloor.COLOR[color] || color;
    this.ctx.lineWidth = line;
    this.ctx.beginPath();
    this.ctx.ellipse(x, y, radiusX, radiusY, 0, 0, DANCE_TURN);
    if (line) this.ctx.stroke();
    else this.ctx.fill();
  }

  limb(color, line, from, bend, to) {
    this.ctx.strokeStyle = DanceFloor.COLOR[color] || color;
    this.ctx.lineWidth = line;
    this.ctx.beginPath();
    this.ctx.moveTo(from.x, from.y);
    this.ctx.quadraticCurveTo(bend.x, bend.y, to.x, to.y);
    this.ctx.stroke();
  }

  drawRoom() {
    const { width, height, wall, beat } = this;
    const count = Math.round(width / 14),
      space = width / count;
    this.rect('deep', 0, 0, width, wall);
    for (let i = 0; i < count; i++) {
      const own = beat + (i % 3 === 1 ? 0.5 : 0);
      const strength = (Math.sin(i * 12.9 + Math.floor(own) * 78.2) + 1) / 2;
      const level = 0.28 + 0.08 * Math.sin(i * 0.8 + beat) + this.pulse(own) * (0.15 + 0.35 * strength);
      this.rect('leaf', (i + 0.2) * space, wall * (1 - level), space * 0.6, wall * level);
    }
    this.rect('sky', 0, wall, width, height - wall);
  }

  drawBeat({ x, y }) {
    const age = this.beat % 1,
      spot = this.size * 0.36,
      radius = spot + this.size * 0.16 * age,
      { TILT } = DanceFloor;
    this.oval('cobalt', x, y, radius, radius * TILT, this.size * 0.035 * (1 - age));
    this.oval('white', x, y, spot, spot * TILT);
  }

  drawCouple({ couple, x, y }) {
    const { ctx, size } = this,
      pose = { ...DanceFloor.REST, ...couple.dance(this.beat) };
    const middle = { x: 0, z: 0, lift: pose.lift, cos: Math.cos(pose.turn), sin: Math.sin(pose.turn) };
    const dancer = (ahead, facing, i) => ({
      ...middle,
      ...dancePoint(middle, ahead, 0, 0),
      cos: Math.cos(facing),
      sin: Math.sin(facing),
      skin: DanceFloor.SKIN[couple.skin[i]],
      hair: DanceFloor.HAIR[couple.hair[i]],
    });
    const leader = dancer(-pose.gap, pose.turn + pose.open, 0);
    const partner = dancer(pose.gap, pose.turn + Math.PI - pose.open + pose.spin, 1);
    const parts = this.hands(pose, middle, leader, partner).map((hand, i) => {
      const who = i < 2 ? leader : partner,
        sleeve = i < 2 ? couple.suit : who.skin;
      const shoulder = dancePoint(who, 0, i % 2 ? -0.08 : 0.08, DanceFloor.BODY.shoulder);
      return { z: (who.z + hand.z) / 2 + 0.001, draw: () => this.drawArm(sleeve, who.skin, shoulder, hand) };
    });
    parts.push({ z: leader.z, draw: () => this.drawLeader(leader, couple, pose) });
    parts.push({ z: partner.z, draw: () => this.drawPartner(partner, couple, pose) });

    ctx.save();
    ctx.translate(x + pose.x * size, y);
    ctx.scale(size, size);
    ctx.rotate(pose.lean);
    ctx.lineCap = 'round';
    parts.sort((a, b) => a.z - b.z).forEach((part) => part.draw());
    ctx.restore();
  }

  hands({ hold, gap, reach, spin }, middle, leader, partner) {
    if (hold === 'free') {
      const wave = 0.06 * danceWave(this.beat, 2);
      const raised = (who) => [dancePoint(who, 0, 0.2, reach + wave), dancePoint(who, 0, -0.2, reach - wave)];
      return [...raised(leader), ...raised(partner)];
    }
    if (hold === 'open') {
      const meet = dancePoint(middle, 0, 0, 0.55 + 0.5 * Math.abs(Math.sin(spin / 2)));
      return [meet, dancePoint(middle, -gap - 0.24, 0, reach), dancePoint(middle, gap + 0.24, 0, reach), meet];
    }
    const meet = dancePoint(middle, 0, 0.34, 0.72);
    return [meet, dancePoint(partner, -0.03, 0.08, 0.6), dancePoint(leader, 0, -0.1, 0.7), meet];
  }

  drawArm(sleeve, skin, shoulder, hand) {
    this.limb(sleeve, 0.055, shoulder, { x: (shoulder.x + hand.x) / 2, y: (shoulder.y + hand.y) / 2 + 0.06 }, hand);
    this.oval(skin, hand.x, hand.y, 0.034, 0.034);
  }

  drawLegs(who, { steps, stride, lift }, color, shoe, line) {
    const t = steps % 1,
      movingSide = Math.floor(steps) % 2 ? -1 : 1;
    for (const side of [1, -1]) {
      const moving = side === movingSide,
        swing = Math.cos(t * Math.PI) * (moving ? -stride : stride);
      const height = 0.03 + (moving ? Math.sin(t * Math.PI) * 0.06 : 0);
      const foot = dancePoint(who, swing, side * 0.05, height - lift);
      const hip = dancePoint(who, 0, side * 0.04, DanceFloor.BODY.hip);
      this.limb(color, line, hip, { x: (hip.x + foot.x) / 2 + who.cos * 0.05, y: foot.y - 0.17 }, foot);
      this.oval(shoe, foot.x + who.cos * 0.02, foot.y + 0.012, 0.034 + 0.02 * Math.abs(who.cos), 0.024);
    }
  }

  drawLeader(who, couple, pose) {
    const { ctx } = this,
      { neck, hip } = DanceFloor.BODY,
      { x, y } = dancePoint(who, 0, 0, neck);
    const half = 0.075 + 0.03 * Math.abs(who.sin);
    this.drawLegs(who, pose, couple.legs, 'ink', 0.075);
    ctx.fillStyle = DanceFloor.COLOR[couple.suit];
    ctx.beginPath();
    ctx.roundRect(x - half, y, half * 2, neck - hip + 0.04, [0.07, 0.07, 0.03, 0.03]);
    ctx.fill();
    if (couple.suit === couple.legs) {
      this.oval('white', x + who.cos * 0.05, y + 0.05, 0.05 * Math.max(0, who.sin - 0.25), 0.11);
    }
    this.drawHead(who);
  }

  drawPartner(who, couple, pose) {
    const { ctx } = this,
      { neck, waist } = DanceFloor.BODY,
      { x, y } = dancePoint(who, 0, 0, waist);
    const top = y - neck + waist,
      hem = y + waist - couple.hem,
      half = 0.15 + pose.flare,
      { sway } = pose;
    this.drawLegs(who, pose, who.skin, couple.dress, 0.05);
    ctx.fillStyle = DanceFloor.COLOR[couple.dress];
    ctx.beginPath();
    ctx.moveTo(x - 0.07, top);
    ctx.lineTo(x - 0.055, y);
    ctx.quadraticCurveTo(x + sway - 0.1, y + 0.08, x - sway - half, hem);
    ctx.quadraticCurveTo(x, hem + 0.09, x - sway + half, hem);
    ctx.quadraticCurveTo(x + sway + 0.1, y + 0.08, x + 0.055, y);
    ctx.lineTo(x + 0.07, top);
    ctx.fill();
    this.drawHead(who, 0.05);
  }

  drawHead(who, bun = 0) {
    const { x, y } = dancePoint(who, 0, 0, DanceFloor.BODY.head),
      away = Math.max(0, -who.sin);
    const face = Math.min(0.085, 0.07 + 0.03 * who.sin - 0.09 * away);
    const drawBun = () => this.oval(who.hair, x - who.cos * 0.1, y - 0.05, bun, bun);
    if (who.sin > 0) drawBun();
    this.oval(who.hair, x, y, 0.1, 0.1);
    if (face > 0.01) this.oval(who.skin, x + who.cos * (0.035 + 0.07 * away), y + 0.022, face, 0.078 - 0.05 * away);
    if (who.sin <= 0) drawBun();
  }

  drawLamps() {
    const { width, height, stage } = this,
      total = DanceFloor.COUPLES.length;
    const space = width / total,
      y = (stage + height) / 2,
      unit = (height - stage) * 0.2;
    const lamp = unit * (0.7 + 0.5 * this.pulse(this.lampBeat)),
      ring = unit * (1.5 + 0.3 * this.pulse(this.beat));
    this.rect('deep', 0, stage, width, height - stage);
    for (let i = -1; i <= total; i++) {
      this.oval('yellow', (i + 0.5) * space, y, lamp, lamp);
      this.oval('pink', (i + 0.5 + this.drift()) * space, y, ring, ring, unit * 0.4);
    }
  }
}
