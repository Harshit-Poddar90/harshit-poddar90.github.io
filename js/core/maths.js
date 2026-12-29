// Maths: small functions that all the drawings share

export const clamp = (value, low = 0, high = 1) => Math.max(low, Math.min(high, value));

export function ease(value, start = 0, end = 1) {
  const share = clamp((value - start) / (end - start));
  return share * share * (3 - 2 * share);
}

export function mix(a, b, share) {
  return Array.isArray(a) ? a.map((value, i) => mix(value, b[i], share)) : a + (b - a) * share;
}

export function valueAt(rows, time) {
  const next = rows.findIndex(([at]) => at > time);
  if (next <= 0) return rows[next < 0 ? rows.length - 1 : 0][1];
  const [start, a] = rows[next - 1];
  const [end, b] = rows[next];
  return mix(a, b, ease(time, start, end));
}

export function noise(seed) {
  const wild = Math.sin(seed * 127.1) * 43758.5453;
  return wild - Math.floor(wild);
}

export function dice(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}
