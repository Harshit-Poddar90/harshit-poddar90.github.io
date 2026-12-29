// Points on a ball
export const dotProduct = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export const spreadOnBall = (count) =>
  Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count,
      ring = Math.sqrt(1 - y * y),
      angle = i * 2.399963;
    return [Math.cos(angle) * ring, y, Math.sin(angle) * ring];
  });

export const between = (a, b, t) => {
  const v = a.map((x, i) => x + (b[i] - x) * t),
    length = Math.hypot(...v) || 1;
  return v.map((x) => x / length);
};

export const onEarth = (longitude, latitude) => {
  const lon = (longitude * Math.PI) / 180,
    lat = (latitude * Math.PI) / 180;
  return [Math.cos(lat) * Math.sin(lon), -Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
};
