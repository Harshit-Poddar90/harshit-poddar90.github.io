// Materials: what the things in the 3D scenes are made of
import {
  CanvasTexture,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  SRGBColorSpace,
} from '../../vendor/three.min.js';
import { dice } from '../../core/maths.js';

export function picture(width, height, paint, { repeat = null } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  paint(canvas.getContext('2d'), width, height);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  if (repeat) {
    texture.wrapS = RepeatWrapping;
    texture.wrapT = RepeatWrapping;
    texture.repeat.set(...repeat);
  }
  return texture;
}

export function skyPicture() {
  return picture(16, 512, (c, width, height) => {
    const colour = c.createLinearGradient(0, 0, 0, height);
    colour.addColorStop(0, '#0e1a2e');
    colour.addColorStop(0.24, '#1d3a66');
    colour.addColorStop(0.38, '#5a7fb0');
    colour.addColorStop(0.455, '#d9a27c');
    colour.addColorStop(0.492, '#ffd9a0');
    colour.addColorStop(0.505, '#8a7f86');
    colour.addColorStop(0.56, '#3a4356');
    colour.addColorStop(1, '#1b2436');
    c.fillStyle = colour;
    c.fillRect(0, 0, width, height);
  });
}

export function stainedPicture(colour, seed, strength = 0.07) {
  return (c, width, height) => {
    const next = dice(seed);
    c.fillStyle = colour;
    c.fillRect(0, 0, width, height);
    for (let i = 0; i < 1400; i += 1) {
      const size = 1 + next() ** 3 * width * 0.09;
      c.globalAlpha = strength * next();
      c.fillStyle = next() > 0.5 ? '#ffffff' : '#000000';
      c.beginPath();
      c.ellipse(next() * width, next() * height, size, size * (0.3 + next()), next() * 3, 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
  };
}

const matte = (color, more = {}) => new MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...more });
const metal = (color, more = {}) => new MeshStandardMaterial({ color, roughness: 0.38, metalness: 0.85, ...more });

export function makeMaterials() {
  const concrete = picture(256, 256, stainedPicture('#b9bcc2', 7), { repeat: [0.35, 0.35] });
  const plaster = picture(256, 256, stainedPicture('#8fa6bf', 11, 0.045), { repeat: [0.3, 0.3] });
  return {
    concrete: matte('#ffffff', { map: concrete }),
    plaster: matte('#ffffff', { map: plaster }),
    side: matte('#5d6f88', { map: plaster }),
    frame: metal('#27344a', { roughness: 0.5, metalness: 0.4 }),
    steel: metal('#c3cad4', { roughness: 0.32 }),
    box: metal('#8b95a6', { roughness: 0.42, metalness: 0.7 }),
    carbon: metal('#4a5262', { roughness: 0.35, metalness: 0.55 }),
    dark: matte('#151c2b', { roughness: 0.6 }),
    yellow: matte('#ffd23f', { roughness: 0.6 }),
    red: matte('#c9281b', { roughness: 0.6 }),
    white: matte('#f4f6f8', { roughness: 0.7 }),
    wood: matte('#b98a55'),
    brick: matte('#a8543a'),
    leaf: matte('#2f5a45'),
    glass: new MeshPhysicalMaterial({
      color: '#a9c4dd',
      roughness: 0.05,
      metalness: 0,
      transparent: true,
      opacity: 0.22,
    }),
    lamp: new MeshBasicMaterial({ color: '#ffd98a' }),
  };
}

export function roomPicture(seed, isLit) {
  const next = dice(seed);
  return picture(128, 160, (c, width, height) => {
    const light = c.createLinearGradient(0, 0, 0, height);
    light.addColorStop(0, isLit ? '#ffe3a6' : '#3a4e6b');
    light.addColorStop(1, isLit ? '#c98f4e' : '#1a263a');
    c.fillStyle = light;
    c.fillRect(0, 0, width, height);
    if (isLit) {
      const x = width * (0.3 + 0.4 * next());
      const glow = c.createRadialGradient(x, 44, 2, x, 44, 70);
      glow.addColorStop(0, '#fffdf2');
      glow.addColorStop(1, 'rgba(255, 240, 200, 0)');
      c.fillStyle = glow;
      c.fillRect(0, 0, width, height);
      c.fillStyle = 'rgba(70, 44, 30, 0.55)';
      c.fillRect(width * (0.1 + 0.4 * next()), height * 0.68, width * 0.4, height * 0.32);
    }
    c.fillStyle = isLit ? 'rgba(255, 248, 230, 0.55)' : 'rgba(150, 170, 200, 0.18)';
    const curtain = width * (0.12 + 0.16 * next());
    for (let fold = 0; fold < curtain; fold += 6) {
      c.fillRect(fold, 0, 4, height);
      c.fillRect(width - fold - 4, 0, 4, height);
    }
  });
}
