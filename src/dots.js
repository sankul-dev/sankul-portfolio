// One set of dots that rearranges into a different picture for each chapter.
// Shapes live in a box from -1 to 1. A shape returns, for dot i at time t,
// [x, y, strength], where strength (0 to 1) dims the dot.

const TAU = Math.PI * 2;

// Draw something on a hidden canvas and scatter the dots over its painted area.
function fromDrawing(count, draw) {
  const size = 300;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / 2, size / 2);
  ctx.lineCap = ctx.lineJoin = 'round';
  draw(ctx);
  const { data } = ctx.getImageData(0, 0, size, size);
  const filled = [];
  for (let i = 0; i < size * size; i++) if (data[i * 4 + 3] > 128) filled.push(i);
  const spots = Array.from({ length: count }, () => {
    const i = filled[Math.floor(Math.random() * filled.length)] ?? 0;
    return [((i % size) + Math.random()) / (size / 2) - 1, (Math.floor(i / size) + Math.random()) / (size / 2) - 1, 1];
  });
  return (i) => spots[i];
}

function word(count, text) {
  return fromDrawing(count, (ctx) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 1px "Funnel Display Variable", sans-serif';
    const scale = 1.94 / ctx.measureText(text).width;
    ctx.scale(scale, scale);
    ctx.fillText(text, 0, 0);
  });
}

function paperPlane(count) {
  return fromDrawing(count, (ctx) => {
    ctx.lineWidth = 0.045;
    const line = (...points) => {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    };
    line([0.9, -0.7], [-0.75, -0.12], [-0.2, 0.14], [0.9, -0.7], [0.22, 0.62], [-0.2, 0.14]);
    line([-0.2, 0.14], [-0.16, 0.62], [0.02, 0.38]);
    ctx.setLineDash([0.02, 0.1]);
    ctx.beginPath();
    ctx.moveTo(-0.3, 0.75);
    ctx.bezierCurveTo(-0.55, 0.95, -0.95, 0.8, -0.9, 0.4);
    ctx.stroke();
  });
}

function braces(count) {
  return fromDrawing(count, (ctx) => {
    ctx.lineWidth = 0.13;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 0.45, -0.75);
      ctx.bezierCurveTo(side * 0.85, -0.75, side * 0.45, -0.08, side * 0.9, 0);
      ctx.bezierCurveTo(side * 0.45, 0.08, side * 0.85, 0.75, side * 0.45, 0.75);
      ctx.stroke();
    }
    for (const x of [-0.22, 0, 0.22]) {
      ctx.beginPath();
      ctx.arc(x, 0.02, 0.06, 0, TAU);
      ctx.fill();
    }
  });
}

// SKF makes bearings, so the work chapter is one, and it turns.
function bearing(count) {
  const balls = 10;
  const dots = Array.from({ length: count }, (_, i) => {
    const angle = Math.random() * TAU;
    const kind = i % 10;
    if (kind < 3) return { r: 0.86 + Math.random() * 0.08, angle, spin: 0 };
    if (kind < 5) return { r: 0.36 + Math.random() * 0.08, angle, spin: 0.5 };
    return { ball: Math.floor(Math.random() * balls), r: 0.17 * Math.sqrt(Math.random()), angle, spin: 0.25 };
  });
  return (i, t) => {
    const d = dots[i];
    const turn = t * d.spin;
    if (d.ball === undefined) return [Math.cos(d.angle + turn) * d.r, Math.sin(d.angle + turn) * d.r, 1];
    const orbit = (d.ball / balls) * TAU + turn;
    return [
      Math.cos(orbit) * 0.65 + Math.cos(d.angle + t) * d.r,
      Math.sin(orbit) * 0.65 + Math.sin(d.angle + t) * d.r,
      1,
    ];
  };
}

function network(count) {
  const layers = [4, 6, 6, 3].map((n, l) =>
    Array.from({ length: n }, (_, k) => [-0.85 + l * 0.567, n === 1 ? 0 : (k / (n - 1) - 0.5) * (n * 0.29)]),
  );
  const nodes = layers.flat();
  const dots = Array.from({ length: count }, (_, i) => {
    if (i % 5 < 2) {
      const [x, y] = nodes[i % nodes.length];
      const angle = Math.random() * TAU;
      const r = 0.065 * Math.sqrt(Math.random());
      return { x: x + Math.cos(angle) * r, y: y + Math.sin(angle) * r };
    }
    const l = Math.floor(Math.random() * (layers.length - 1));
    const pick = (layer) => layer[Math.floor(Math.random() * layer.length)];
    return { from: pick(layers[l]), to: pick(layers[l + 1]), at: Math.random(), speed: 0.05 + Math.random() * 0.12 };
  });
  return (i, t) => {
    const d = dots[i];
    if (!d.from) return [d.x, d.y, 1];
    const k = (d.at + t * d.speed) % 1;
    return [d.from[0] + (d.to[0] - d.from[0]) * k, d.from[1] + (d.to[1] - d.from[1]) * k, 0.55];
  };
}

// The fill level follows the slider in the CellSort demo.
function battery(count, state) {
  const outline = fromDrawing(count, (ctx) => {
    ctx.lineWidth = 0.05;
    ctx.beginPath();
    ctx.roundRect(-0.48, -0.75, 0.96, 1.65, 0.12);
    ctx.stroke();
    ctx.fillRect(-0.18, -0.92, 0.36, 0.13);
  });
  const inside = Array.from({ length: count }, () => [(Math.random() - 0.5) * 0.8, Math.random()]);
  return (i, t) => {
    if (i % 3 === 0) return outline(i);
    const [x, height] = inside[i];
    const full = height * 100 <= state.health;
    const wave = full ? Math.sin(t * 2 + x * 6) * 0.012 : 0;
    return [x, 0.82 - height * 1.49 + wave, full ? 1 : 0.14];
  };
}

export function createDots(canvas, state) {
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const small = innerWidth < 860;
  const count = small ? 900 : 1700;
  const makers = {
    hero: () => word(count, 'Sankul'),
    school: () => paperPlane(count),
    college: () => braces(count),
    work: () => bearing(count),
    mtech: () => network(count),
    projects: () => battery(count, state),
    contact: () => word(count, 'hello'),
  };
  const shapes = {};
  const dots = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    pull: 0.035 + Math.random() * 0.06,
    size: (small ? 0.9 : 1.1) + Math.random() * 1.3,
  }));
  const pointer = { x: -999, y: -999 };
  let width, height, frame;
  let fade = 1;

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (still.matches) draw(0);
  }

  function draw(ms) {
    const wide = width >= 860;
    const t = still.matches ? 0 : ms / 1000;
    const shape = (shapes[state.chapter] ??= makers[state.chapter]());
    const radius = wide ? Math.min(width * 0.22, height * 0.38) : Math.min(width * 0.42, height * 0.21);
    const cx = wide ? width * 0.75 : width / 2;
    const cy = wide ? height * 0.52 : height * 0.29;
    // On a phone the picture steps back once the text scrolls over it.
    const goal = wide ? 1 : state.reading ? 0.1 : 1;
    fade = still.matches ? goal : fade + (goal - fade) * 0.1;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = getComputedStyle(canvas).color;
    dots.forEach((dot, i) => {
      const [sx, sy, strength] = shape(i, t);
      const tx = cx + sx * radius;
      const ty = cy + sy * radius;
      const k = still.matches ? 1 : dot.pull;
      dot.x += (tx - dot.x) * k;
      dot.y += (ty - dot.y) * k;
      const dx = dot.x - pointer.x;
      const dy = dot.y - pointer.y;
      const near = Math.hypot(dx, dy);
      if (!still.matches && near < 80 && near > 0) {
        const push = (1 - near / 80) * 7;
        dot.x += (dx / near) * push;
        dot.y += (dy / near) * push;
      }
      ctx.globalAlpha = strength * fade;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.size, 0, TAU);
      ctx.fill();
    });
  }

  function loop(ms) {
    draw(ms);
    frame = requestAnimationFrame(loop);
  }
  function start() {
    cancelAnimationFrame(frame);
    if (still.matches) draw(0);
    else frame = requestAnimationFrame(loop);
  }
  const move = (e) => {
    if (e.pointerType === 'mouse') Object.assign(pointer, { x: e.clientX, y: e.clientY });
  };

  resize();
  start();
  addEventListener('resize', resize);
  addEventListener('pointermove', move);
  still.addEventListener('change', start);

  return {
    // Without a running loop, a change of chapter needs its own redraw.
    refresh: () => still.matches && requestAnimationFrame(() => draw(0)),
    stop() {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
      still.removeEventListener('change', start);
    },
  };
}
