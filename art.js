// The picture-maker. Same seed + same screen + same mood = same picture, always.
function makeRandom(seed) {
  let a = seed;
  return function () {
    a = (a * 16807) % 2147483647;
    return a / 2147483647;
  };
}

function buildCircles(seed, W, H, mood) {
  const random = makeRandom(seed);
  const minCount = W < 400 ? 8 : 12;
  const maxCount = W < 600 ? 30 : 70;
  const base = Math.min(maxCount, Math.max(minCount, Math.round((W * H) / 16000)));
  const count = Math.round(base * mood.density);
  const circles = [];
  for (let i = 0; i < count; i++) {
    circles.push({
      x: random() * W,
      y: random() * H,
      size: 20 + random() * 60,
      colour: mood.colours[Math.floor(random() * mood.colours.length)],
      phase: random() * 6.28
    });
  }
  return circles;
}
