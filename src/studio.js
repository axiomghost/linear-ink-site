import { scenes as SCN, paintings } from "./scenes.js";
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TAU = Math.PI * 2;
const mk = (w, h) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};
const mulberry = (a) => () => {
  a |= 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const cl = (v) => (v < 0 ? 0 : v > 255 ? 255 : v);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (m) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        m
      ],
  );
const sstep = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
/* ---------- reference scenes (small, flat drawings the painter samples) ---------- */
const RW = 160,
  RH = 120;
function dot(x, X, Y, r, c) {
  x.fillStyle = c;
  x.beginPath();
  x.arc(X, Y, r, 0, TAU);
  x.fill();
}
const SC = {
  field(x, W, H) {
    let g = x.createLinearGradient(0, 0, 0, H * 0.5);
    g.addColorStop(0, "#5d93cf");
    g.addColorStop(1, "#d6e6ee");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H * 0.5);
    x.fillStyle = "#fff";
    [
      [0.22, 0.16, 0.12, 0.05],
      [0.3, 0.13, 0.08, 0.04],
      [0.7, 0.22, 0.14, 0.05],
      [0.62, 0.2, 0.07, 0.035],
    ].forEach(([a, b, c, d]) => {
      x.beginPath();
      x.ellipse(a * W, b * H, c * W, d * H, 0, 0, TAU);
      x.fill();
    });
    x.fillStyle = "#2f5b34";
    x.beginPath();
    x.moveTo(0, H * 0.5);
    for (let i = 0; i <= 20; i++)
      x.lineTo(
        (i / 20) * W,
        H * (0.45 + 0.02 * Math.sin(i * 1.7) - (i % 3 ? 0 : 0.02)),
      );
    x.lineTo(W, H * 0.5);
    x.closePath();
    x.fill();
    g = x.createLinearGradient(0, H * 0.48, 0, H);
    g.addColorStop(0, "#e3c018");
    g.addColorStop(1, "#f7dc2e");
    x.fillStyle = g;
    x.fillRect(0, H * 0.48, W, H * 0.52);
    x.strokeStyle = "#c9a90e";
    x.lineWidth = 1.2;
    for (let i = -10; i <= 10; i++) {
      x.beginPath();
      x.moveTo(W * 0.55 + i * 2, H * 0.48);
      x.lineTo(W * 0.55 + i * 26, H);
      x.stroke();
    }
    x.fillStyle = "#b3322a";
    x.fillRect(W * 0.66, H * 0.41, W * 0.1, H * 0.065);
    x.fillStyle = "#3a2a26";
    x.beginPath();
    x.moveTo(W * 0.65, H * 0.415);
    x.lineTo(W * 0.71, H * 0.37);
    x.lineTo(W * 0.77, H * 0.415);
    x.fill();
    x.fillStyle = "#f4efe6";
    x.fillRect(W * 0.69, H * 0.43, W * 0.015, H * 0.025);
    x.fillStyle = "#6f8f2a";
    x.fillRect(0, H * 0.94, W, H * 0.06);
  },
  stilllife(x, W, H) {
    let g = x.createLinearGradient(0, 0, W, H * 0.6);
    g.addColorStop(0, "#d9cfbd");
    g.addColorStop(1, "#a99d88");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H * 0.62);
    g = x.createLinearGradient(0, H * 0.62, 0, H);
    g.addColorStop(0, "#7a4b2e");
    g.addColorStop(1, "#4d2c1a");
    x.fillStyle = g;
    x.fillRect(0, H * 0.62, W, H * 0.38);
    x.fillStyle = "rgba(40,25,15,.45)";
    x.beginPath();
    x.ellipse(W * 0.53, H * 0.8, W * 0.3, H * 0.06, 0, 0, TAU);
    x.fill();
    x.fillStyle = "#9bbf3a";
    x.beginPath();
    x.ellipse(W * 0.5, H * 0.43, W * 0.035, H * 0.075, 0, 0, TAU);
    x.fill();
    x.strokeStyle = "#4d2c1a";
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(W * 0.5, H * 0.36);
    x.lineTo(W * 0.515, H * 0.3);
    x.stroke();
    const fr = [
      ["#9bbf3a", 0.5, 0.53, 0.07],
      ["#e9832a", 0.41, 0.61, 0.085],
      ["#c8322b", 0.58, 0.61, 0.08],
    ];
    fr.forEach(([c, a, b, r]) => {
      const gg = x.createRadialGradient(
        W * (a - r * 0.3),
        H * (b - r * 0.5),
        1,
        W * a,
        H * b,
        W * r,
      );
      gg.addColorStop(0, "#fff3d6");
      gg.addColorStop(0.25, c);
      gg.addColorStop(1, "#3b1f14");
      x.fillStyle = gg;
      x.beginPath();
      x.arc(W * a, H * b, W * r, 0, TAU);
      x.fill();
    });
    x.fillStyle = "#dfe8ec";
    x.beginPath();
    x.ellipse(W * 0.5, H * 0.7, W * 0.25, H * 0.12, 0, 0, Math.PI);
    x.fill();
    x.fillStyle = "#b9cdd6";
    x.beginPath();
    x.ellipse(W * 0.5, H * 0.7, W * 0.25, H * 0.03, 0, 0, TAU);
    x.fill();
  },
  harbour(x, W, H) {
    let g = x.createLinearGradient(0, 0, 0, H * 0.56);
    g.addColorStop(0, "#081733");
    g.addColorStop(1, "#2a557c");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H * 0.56);
    g = x.createLinearGradient(0, H * 0.56, 0, H);
    g.addColorStop(0, "#173a5c");
    g.addColorStop(1, "#050f1f");
    x.fillStyle = g;
    x.fillRect(0, H * 0.56, W, H * 0.44);
    dot(x, W * 0.18, H * 0.18, W * 0.035, "#f3ead2");
    const dy = (a) => H * (0.54 - 0.03 * a);
    x.strokeStyle = "#0a1426";
    x.lineWidth = 2.4;
    x.beginPath();
    x.moveTo(-5, dy(0));
    x.lineTo(W + 5, dy(1));
    x.stroke();
    [
      [0.5, 0.2],
      [0.78, 0.18],
    ].forEach(([a, top]) => {
      const X = W * a,
        Y = dy(a);
      x.strokeStyle = "#0a1426";
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(X - 2, Y + 6);
      x.lineTo(X - 1, H * top);
      x.moveTo(X + 2, Y + 6);
      x.lineTo(X + 1, H * top);
      x.stroke();
      x.lineWidth = 0.6;
      x.strokeStyle = "#4b73a0";
      for (let i = 1; i <= 6; i++) {
        x.beginPath();
        x.moveTo(X, H * top + 2);
        x.lineTo(X - i * W * 0.03, dy(a - i * 0.03));
        x.moveTo(X, H * top + 2);
        x.lineTo(X + i * W * 0.03, dy(a + i * 0.03));
        x.stroke();
      }
    });
    for (let i = 0; i < 24; i++) {
      const a = i / 23;
      dot(x, W * a, dy(a) - 1.2, 0.9, "#ffb347");
    }
    for (let i = 0; i < 40; i++) {
      const a = ((i * 37) % 100) / 100;
      x.fillStyle = i % 3 ? "rgba(255,179,71,.6)" : "rgba(255,230,160,.55)";
      x.fillRect(
        W * a,
        H * (0.6 + ((i * 13) % 40) / 100),
        W * 0.02 + (i % 4),
        1.2,
      );
    }
    x.fillStyle = "#04080f";
    x.beginPath();
    x.moveTo(0, H * 0.78);
    x.lineTo(W * 0.62, H * 0.86);
    x.lineTo(W * 0.62, H);
    x.lineTo(0, H);
    x.fill();
    x.lineWidth = 2.2;
    x.strokeStyle = "#ffe9a8";
    x.beginPath();
    x.moveTo(W * 0.05, H * 0.81);
    x.lineTo(W * 0.42, H * 0.845);
    x.stroke();
    x.lineWidth = 1.6;
    x.strokeStyle = "#ff3b2f";
    x.beginPath();
    x.moveTo(W * 0.42, H * 0.845);
    x.lineTo(W * 0.5, H * 0.853);
    x.stroke();
  },
  party(x, W, H) {
    let g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#ff5fa2");
    g.addColorStop(1, "#ffd23f");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    const R = mulberry(11);
    x.globalAlpha = 0.75;
    for (let i = 0; i < 14; i++)
      dot(
        x,
        R() * W,
        R() * H * 0.6,
        4 + R() * 14,
        ["#2dd4f0", "#ffffff", "#2d3bff", "#19c37d"][i % 4],
      );
    x.globalAlpha = 1;
    [
      ["#2d3bff", 0.2],
      ["#19c37d", 0.42],
      ["#ff7a1a", 0.62],
      ["#161616", 0.83],
    ].forEach(([c, a], i) => {
      const X = W * a,
        Y = H * (0.74 + (i % 2) * 0.04),
        r = W * 0.095;
      x.fillStyle = c;
      x.beginPath();
      x.ellipse(X, Y, r, r * 1.05, 0, 0, TAU);
      x.fill();
      dot(x, X - r * 0.35, Y - r * 0.2, r * 0.28, "#fff");
      dot(x, X + r * 0.35, Y - r * 0.2, r * 0.28, "#fff");
      dot(x, X - r * 0.3, Y - r * 0.15, r * 0.13, "#111");
      dot(x, X + r * 0.4, Y - r * 0.15, r * 0.13, "#111");
      x.strokeStyle = i === 3 ? "#fff" : "#111";
      x.lineWidth = 1.4;
      x.beginPath();
      x.arc(X, Y + r * 0.2, r * 0.3, 0.2, Math.PI - 0.2);
      x.stroke();
    });
    for (let i = 0; i < 30; i++) {
      x.fillStyle = ["#fff", "#2d3bff", "#111", "#19c37d"][i % 4];
      x.setTransform(1, 0, 0, 1, R() * W, R() * H);
      x.rotate(R() * 3);
      x.fillRect(-2, -1, 4, 2);
    }
    x.setTransform(1, 0, 0, 1, 0, 0);
  },
  cliff(x, W, H) {
    x.fillStyle = "#8fc6ea";
    x.fillRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#d1ab74");
    g.addColorStop(0.6, "#a68b6c");
    g.addColorStop(1, "#6f6458");
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(0, 0);
    x.lineTo(W * 0.62, 0);
    x.lineTo(W * 0.7, H * 0.18);
    x.lineTo(W * 0.86, H * 0.3);
    x.lineTo(W, H * 0.28);
    x.lineTo(W, H);
    x.lineTo(0, H);
    x.fill();
    const R = mulberry(5);
    x.strokeStyle = "rgba(50,38,30,.7)";
    x.lineWidth = 1.3;
    for (let i = 0; i < 9; i++) {
      let X = R() * W,
        Y = R() * H * 0.3 + H * 0.1;
      x.beginPath();
      x.moveTo(X, Y);
      for (let j = 0; j < 5; j++) {
        X += (R() - 0.3) * 14;
        Y += 10 + R() * 10;
        x.lineTo(X, Y);
      }
      x.stroke();
    }
    for (let i = 0; i < 22; i++) {
      const X = W * (0.12 + R() * 0.75),
        Y = H * (0.15 + R() * 0.8),
        a = 2.5 + R() * 2.5,
        b = 2 + R() * 2,
        c = R() * 3;
      if (X > W * 0.6 && Y < H * 0.32) continue;
      x.fillStyle = ["#ff4b1f", "#2d3bff", "#19c37d", "#ffd23f"][i % 4];
      x.beginPath();
      x.ellipse(X, Y, a, b, c, 0, TAU);
      x.fill();
    }
    x.strokeStyle = "#f6f1e7";
    x.lineWidth = 1.6;
    x.beginPath();
    x.moveTo(W * 0.38, 0);
    x.bezierCurveTo(W * 0.45, H * 0.35, W * 0.32, H * 0.6, W * 0.44, H);
    x.stroke();
    dot(x, W * 0.41, H * 0.38, 2.6, "#111");
    x.strokeStyle = "#111";
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(W * 0.41, H * 0.4);
    x.lineTo(W * 0.415, H * 0.47);
    x.moveTo(W * 0.41, H * 0.42);
    x.lineTo(W * 0.38, H * 0.37);
    x.moveTo(W * 0.41, H * 0.42);
    x.lineTo(W * 0.44, H * 0.44);
    x.moveTo(W * 0.415, H * 0.47);
    x.lineTo(W * 0.39, H * 0.52);
    x.moveTo(W * 0.415, H * 0.47);
    x.lineTo(W * 0.44, H * 0.5);
    x.stroke();
  },
  garden(x, W, H) {
    let g = x.createLinearGradient(0, 0, 0, H * 0.6);
    g.addColorStop(0, "#fbefc8");
    g.addColorStop(1, "#f2cf98");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H * 0.6);
    dot(x, W * 0.78, H * 0.24, W * 0.09, "#ff8c42");
    g = x.createLinearGradient(0, H * 0.58, 0, H);
    g.addColorStop(0, "#2f6b3a");
    g.addColorStop(1, "#163a22");
    x.fillStyle = g;
    x.fillRect(0, H * 0.58, W, H * 0.42);
    const cols = ["#ff4b1f", "#2d3bff", "#ffd23f", "#ff5fa2", "#f6f1e7"],
      R = mulberry(9);
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 8; c++) {
        const skip = R() < 0.25,
          X = W * (0.08 + c * 0.12),
          Yb = H * (0.66 + r * 0.12),
          h = H * (0.12 + R() * 0.2),
          rr = 2.5 + R() * 4;
        if (skip) continue;
        x.strokeStyle = "#5d9b4a";
        x.lineWidth = 1.4;
        x.beginPath();
        x.moveTo(X, Yb);
        x.lineTo(X, Yb - h);
        x.stroke();
        dot(x, X, Yb - h, rr, cols[(r * 3 + c) % 5]);
      }
  },
};
const REF = {};
function getRef(s) {
  if (!REF[s]) {
    const c = mk(RW, RH),
      x = c.getContext("2d");
    SC[s](x, RW, RH);
    REF[s] = { c, d: x.getImageData(0, 0, RW, RH).data };
  }
  return REF[s];
}

/* ---------- the painter: brush strokes sampled from a reference, coarse to fine ---------- */
function paintInto(x, W, H, ref, o = {}) {
  const R = mulberry(o.seed || 1),
    d = ref.d,
    sx = RW / W,
    sy = RH / H,
    k = W / 800;
  if (o.base === false) {
    x.fillStyle = "#f1ede4";
    x.fillRect(0, 0, W, H);
  } else {
    x.imageSmoothingEnabled = true;
    x.drawImage(ref.c, 0, 0, W, H);
  }
  const lum = (i, j) => {
    i = i < 0 ? 0 : i >= RW ? RW - 1 : i;
    j = j < 0 ? 0 : j >= RH ? RH - 1 : j;
    const p = (j * RW + i) * 4;
    return d[p] * 0.3 + d[p + 1] * 0.59 + d[p + 2] * 0.11;
  };
  const passes = o.passes || [
    [900, 46, 80, 16, 26],
    [2600, 22, 40, 7, 13],
    [4200, 8, 18, 3, 6],
  ];
  x.lineCap = "round";
  for (const [n0, l0, l1, w0, w1] of passes) {
    const n = Math.round(n0 * (o.dens || 1));
    for (let q = 0; q < n; q++) {
      const px = R() * W,
        py = R() * H,
        i = Math.floor(px * sx),
        j = Math.floor(py * sy),
        p = (j * RW + i) * 4;
      const gx = lum(i + 1, j) - lum(i - 1, j),
        gy = lum(i, j + 1) - lum(i, j - 1);
      let a =
        Math.hypot(gx, gy) > 6
          ? Math.atan2(gy, gx) + Math.PI / 2
          : (R() - 0.5) * 0.6;
      a += (R() - 0.5) * 0.35;
      let l,
        w,
        jt = 18;
      if (o.uniform) {
        a = 0;
        l = W * 0.05;
        w = W * 0.016;
        jt = 0;
      } else {
        l = (l0 + R() * (l1 - l0)) * k;
        w = (w0 + R() * (w1 - w0)) * k;
      }
      const r = cl(d[p] + (R() - 0.5) * jt) | 0,
        g = cl(d[p + 1] + (R() - 0.5) * jt) | 0,
        b = cl(d[p + 2] + (R() - 0.5) * jt) | 0,
        bend = (R() - 0.5) * w * 1.4;
      const c = Math.cos(a),
        s = Math.sin(a);
      x.setTransform(c, s, -s, c, px, py);
      x.strokeStyle = `rgba(${r},${g},${b},.9)`;
      x.lineWidth = w;
      x.beginPath();
      x.moveTo(-l / 2, 0);
      if (o.uniform) x.lineTo(l / 2, 0);
      else x.quadraticCurveTo(0, bend, l / 2, 0);
      x.stroke();
    }
  }
  x.setTransform(1, 0, 0, 1, 0, 0);
}
const PAINT = {};
function getP(s) {
  if (!PAINT[s]) {
    const c = mk(800, 600);
    paintInto(c.getContext("2d"), 800, 600, getRef(s), {
      seed: s.length * 7 + 3,
    });
    const lv = [c];
    let w = 800,
      h = 600,
      cur = c;
    while (w > 8) {
      w = Math.max(6, Math.round(w / 2));
      h = Math.max(4, Math.round(h / 2));
      const n = mk(w, h);
      n.getContext("2d").drawImage(cur, 0, 0, w, h);
      lv.unshift(n);
      cur = n;
    }
    PAINT[s] = { c, lv };
  }
  return PAINT[s];
}

/* ---------- noise and the denoise view ---------- */
const NZ = [0].map((s) => {
  const c = mk(400, 300),
    x = c.getContext("2d"),
    im = x.createImageData(400, 300),
    R = mulberry(100 + s),
    D = im.data;
  for (let i = 0; i < D.length; i += 4) {
    D[i] = cl(128 + (R() + R() + R() - 1.5) * 150);
    D[i + 1] = cl(128 + (R() + R() + R() - 1.5) * 150);
    D[i + 2] = cl(128 + (R() + R() + R() - 1.5) * 150);
    D[i + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  return c;
});
const PLAYSC = paintings.map(([id]) => id);
const ABOUT =
  "Linjär Ink is a sketchbook for games, code and AI drawing experiments. An AI agent makes the Krita sketches one stroke at a time.";
const studies = new Map();
/* ---------- the object: one particle per texture pixel ---------- */
const GW = innerWidth < 700 ? 72 : 96,
  GH = (GW * 3) / 4,
  N = GW * GH,
  GR = 0.74,
  PW = 1.6,
  PH = 1.2,
  CD = 3.4;
const gx = new Float32Array(N),
  gy = new Float32Array(N),
  gz = new Float32Array(N),
  qx = new Float32Array(N),
  qy = new Float32Array(N);
const nx = new Float32Array(N),
  ny = new Float32Array(N),
  nz = new Float32Array(N),
  ps = new Float32Array(N),
  sx = new Float32Array(N),
  sy = new Float32Array(N);
const tc = new Uint8Array(N * 3),
  nc = new Uint8Array(N * 3);
{
  const R = mulberry(42),
    gauss = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(TAU * R());
  for (let v = 0; v < GH; v++)
    for (let u = 0; u < GW; u++) {
      const i = v * GW + u,
        lon = (u / (GW - 1) - 0.5) * TAU * 0.985,
        lat = (v / (GH - 1) - 0.5) * Math.PI * 0.96;
      gx[i] = GR * Math.cos(lat) * Math.sin(lon);
      gy[i] = -GR * Math.sin(lat);
      gz[i] = GR * Math.cos(lat) * Math.cos(lon);
      qx[i] = (u / (GW - 1) - 0.5) * PW;
      qy[i] = -(v / (GH - 1) - 0.5) * PH;
      nx[i] = gauss();
      ny[i] = gauss();
      nz[i] = gauss();
      for (let c = 0; c < 3; c++) nc[i * 3 + c] = cl(128 + gauss() * 80);
    }
}
const tcv = mk(GW, GH),
  tx = tcv.getContext("2d", { willReadFrequently: true });
let ovImg = null,
  noOv = false;
function setTex(src) {
  const small = src.lv ? src.lv[4] : src;
  ovImg = src.c || src;
  tx.clearRect(0, 0, GW, GH);
  tx.imageSmoothingEnabled = true;
  tx.drawImage(small, 0, 0, GW, GH);
  const d = tx.getImageData(0, 0, GW, GH).data;
  for (let i = 0; i < N; i++) {
    tc[i * 3] = d[i * 4];
    tc[i * 3 + 1] = d[i * 4 + 1];
    tc[i * 3 + 2] = d[i * 4 + 2];
  }
  dirty = true;
}
const cv = $("#cv"),
  ctx = cv.getContext("2d");
let img = null,
  buf = null,
  zb = null,
  cvW = 0,
  DPR = 1,
  F = 0;
let SIG = 1,
  E = 0,
  spin = 0.6,
  dYaw = 0,
  dPitch = 0,
  ph = 0,
  dirty = true,
  tw = null;
function size() {
  const r = cv.getBoundingClientRect();
  if (!r.width) return;
  DPR = Math.min(1.5, devicePixelRatio || 1);
  cvW = r.width;
  cv.width = Math.round(r.width * DPR);
  cv.height = Math.round(r.height * DPR);
  img = ctx.createImageData(cv.width, cv.height);
  buf = new Uint32Array(img.data.buffer);
  zb = new Float32Array(cv.width * cv.height);
  F = (cv.width * 0.74 * CD) / PW;
  dirty = true;
}
const wrap = (a) => ((((a + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
function render() {
  if (!img) return;
  const W = cv.width,
    H = cv.height,
    cx = W / 2,
    cy = H * 0.4,
    ee = E * E * (3 - 2 * E),
    fl = Math.round(cy + ((GR * (1 - ee) + (PH / 2) * ee) * F) / CD + 12 * DPR),
    yaw = wrap(spin) * (1 - ee) + dYaw,
    pitch = 0.32 * (1 - ee) + dPitch;
  const cyw = Math.cos(yaw),
    syw = Math.sin(yaw),
    cp = Math.cos(pitch),
    sp = Math.sin(pitch),
    ch = Math.cos(ph),
    sh = Math.sin(ph);
  const bul = Math.sin(Math.PI * ee) * 0.28,
    sp0 = ((PW / (GW - 1)) * F) / CD,
    kk = (0.58 + 0.47 * ee) * sp0;
  buf.fill(0);
  zb.fill(-1e9);
  for (let i = 0; i < N; i++) {
    const pn = ps[i],
      sg = SIG > pn ? SIG : pn,
      a = 0.26 * SIG + 0.05 * pn,
      g0 = gx[i],
      g1 = gy[i],
      g2 = gz[i];
    let x = g0 + (qx[i] - g0) * ee + g0 * bul,
      y = g1 + (qy[i] - g1) * ee + g1 * bul,
      z = g2 * (1 - ee) + g2 * bul;
    if (a > 0) {
      x += (nx[i] * ch + nz[i] * sh) * a;
      y += (ny[i] * ch - nx[i] * sh) * a;
      z += (nz[i] * ch - ny[i] * sh) * a;
    }
    const xr = x * cyw + z * syw,
      zr = z * cyw - x * syw,
      yr = y * cp - zr * sp,
      zz = y * sp + zr * cp,
      dd = CD - zz,
      sc = F / dd,
      X = cx + xr * sc,
      Y = cy - yr * sc;
    sx[i] = X / DPR;
    sy[i] = Y / DPR;
    const s = Math.max(1, Math.round((kk * CD) / dd)),
      cm = sg > 0 ? Math.min(1, Math.pow(sg, 1.1)) : 0,
      j = i * 3;
    let r = tc[j] + (nc[j] - tc[j]) * cm,
      g = tc[j + 1] + (nc[j + 1] - tc[j + 1]) * cm,
      b = tc[j + 2] + (nc[j + 2] - tc[j + 2]) * cm;
    const ex = Math.abs(X - cx) / (W * 0.5),
      ey = Y < cy ? (cy - Y) / cy : (Y - cy) / (fl - cy);
    let A = 1 - sstep(0.86, 1.02, ex > ey ? ex : ey);
    if (zz < 0 && ee < 1) A *= 1 - Math.min(0.8, (-zz / GR) * 0.75) * (1 - ee);
    if (A < 0.02) continue;
    const col =
      ((((A * 255) | 0) << 24) | ((b | 0) << 16) | ((g | 0) << 8) | (r | 0)) >>>
      0;
    let x0 = Math.round(X - s / 2),
      y0 = Math.round(Y - s / 2),
      xe = x0 + s,
      ye = y0 + s;
    if (x0 < 0) x0 = 0;
    if (y0 < 0) y0 = 0;
    if (xe > W) xe = W;
    if (ye > H) ye = H;
    for (let yy = y0; yy < ye; yy++) {
      let o = yy * W + x0;
      for (let xx = x0; xx < xe; xx++, o++)
        if (zz > zb[o]) {
          zb[o] = zz;
          buf[o] = col;
        }
    }
  }
  ctx.putImageData(img, 0, 0);
  if (!noOv && ovImg) {
    const a =
      sstep(0.93, 1, E) *
      (1 - Math.min(1, SIG * 5)) *
      (1 - Math.min(1, (Math.abs(dYaw) + Math.abs(dPitch)) * 4));
    if (a > 0.01) {
      const hw = ((PW / 2) * F) / CD + sp0 / 2,
        hh = (hw * ovImg.height) / ovImg.width;
      ctx.globalAlpha = a;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(ovImg, cx - hw, cy - hh, hw * 2, hh * 2);
      ctx.globalAlpha = 1;
    }
  }
  if (fl < H) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.setTransform(1, 0, 0, -1, 0, 2 * fl);
    ctx.drawImage(cv, 0, 0, W, fl, 0, 0, W, fl);
    ctx.restore();
    ctx.globalCompositeOperation = "destination-out";
    const gr = ctx.createLinearGradient(0, fl, 0, H);
    gr.addColorStop(0, "rgba(0,0,0,0)");
    gr.addColorStop(0.7, "rgba(0,0,0,1)");
    ctx.fillStyle = gr;
    ctx.fillRect(0, fl, W, H - fl);
    ctx.globalCompositeOperation = "source-over";
  }
}
function tween(s, e, dur, cb) {
  if (RM) {
    SIG = s;
    E = e;
    dirty = true;
    cb && cb();
    return;
  }
  tw = { s0: SIG, e0: E, s, e, t0: performance.now(), dur: dur * 1000, cb };
}

/* ---------- scenes and panels ---------- */
const Lp = $("#left"),
  Rp = $("#right");
let at = -1,
  tgt = 0,
  busy = false;
const lab = (t) => `<p class="lab">${esc(t)}</p>`;
const list = (items, act, cls) =>
  `<ul class="lst ${cls}">${items.map(([t, i]) => `<li><button data-go="${i}" aria-current="${i === act}">${esc(t)}</button></li>`).join("")}</ul>`;
function leftHTML(sc) {
  return (
    lab("Index") +
    list(SCN.map((item, i) => [item.title, i]).slice(1), SCN.indexOf(sc), "")
  );
}
function rightHTML(sc) {
  if (sc.k === "intro")
    return '<p class="cap"><b>Rapeseed field</b>Drag the globe to turn it. Scroll, swipe or use the arrow keys to unfold the painting.</p><p class="note">The lines behind it follow the ridges of K2.</p>';
  if (sc.k === "gallery")
    return (
      '<p class="meta">Canvas · Six scenes</p><h2 class="h" id="painting-title">Rapeseed field</h2><p>The browser paints each scene with thousands of short strokes. Drag the painting to see the particles underneath.</p>' +
      selector(
        paintings.map((x) => x[1]),
        "Painting",
      )
    );
  if (sc.k === "study")
    return (
      '<p class="meta">Artist Apprentice · Pencil test</p><h2 class="h">One curve, four marks</h2><p>An AI agent sent the same path to Krita four times. In the top pair, easing the pressure at both ends made the second stroke taper.</p><p>In the bottom pair, tilting the pencil 65° turned a fine line into a broad band of graphite.</p><p class="note"><a href="' +
      import.meta.env.BASE_URL +
      'curves.png">See the full study ↗</a></p>'
    );
  if (sc.k === "about")
    return `<p class="big" id="big">${ABOUT.split(" ")
      .map((w) => `<span>${esc(w)}</span>`)
      .join(" ")}</p>`;
  return `<h2 class="h">Beat the denoiser</h2><p>How much of a hidden painting can you uncover in 15 seconds?</p><div class="hud" id="hud" hidden><span id="ht">15.0 s</span><span id="hp">0% clean</span></div><div id="pc"><p class="res" id="res">Sweep your pointer across the noise or drag a finger over it.</p><button class="go" id="goB">Start</button><p class="note" id="best"></p></div>`;
}
function selector(labels, name) {
  return (
    '<div class="scrub" role="group" aria-label="' +
    name +
    '">' +
    labels
      .map(
        (title, i) =>
          '<button data-at="' +
          i +
          '" aria-pressed="' +
          (i === 0) +
          '" aria-label="' +
          name +
          " " +
          (i + 1) +
          ", " +
          esc(title) +
          '">' +
          (i + 1) +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
let words = [];
function applyScene(i) {
  const sc = SCN[i];
  document.documentElement.style.setProperty("--tint", sc.tint);
  const src = sc.images
    ? studies.get(sc.images[0].path)
    : sc.k === "play"
      ? getP(PLAYSC[PG.n % PLAYSC.length])
      : getP("field");
  dYaw = dPitch = 0;
  setTex(src);
  noOv = sc.k === "play";
  if (sc.k === "play") {
    PG.cnt = 0;
    ps.fill(1);
    PG.st = "idle";
  } else {
    ps.fill(0);
    PG.st = "off";
  }
  Lp.innerHTML = `<div class="in">${leftHTML(sc)}</div>`;
  Rp.innerHTML = `<div class="in">${rightHTML(sc)}</div>`;
  if (sc.k === "intro" || sc.k === "study") {
    const links = $("#journal").content.cloneNode(true);
    if (sc.k === "study") Rp.firstElementChild.prepend(links);
    else Rp.firstElementChild.append(links);
  }
  Rp.scrollTop = 0;
  words = sc.k === "about" ? $$("#big span") : [];
  lastLit = -1;
  if (sc.k === "play") bestLine();
  $("#cnt").textContent = i + 1 + " / " + SCN.length;
  $("#prev").disabled = i === 0;
  $("#next").disabled = i === SCN.length - 1;
  $("#hint").textContent =
    sc.k === "play" ? "move across it to clear the noise" : "drag to rotate";
  cv.setAttribute(
    "aria-label",
    sc.images?.[0].label ??
      (sc.e === 0
        ? "A rotating globe of coloured particles"
        : sc.k === "play"
          ? "Denoising game canvas"
          : paintings[0][1]),
  );
  cv.classList.toggle("brush", sc.k === "play");
}
function markList() {
  $$("#left [data-go]").forEach((b) =>
    b.setAttribute("aria-current", String(+b.dataset.go === tgt)),
  );
}
function setHash(id) {
  if (location.hash.slice(1) !== id) {
    try {
      history.pushState(null, "", "#" + id);
    } catch (e) {}
  }
}
function go(i, push = true) {
  i = Math.max(0, Math.min(SCN.length - 1, i));
  tgt = i;
  markList();
  if (push) setHash(SCN[i].id);
  if (busy || i === at) return;
  busy = true;
  if (PG.st === "play") PG.st = "off";
  const first = at < 0;
  const land = () => {
    at = tgt;
    applyScene(at);
    const s = SCN[at];
    tween(s.sig, s.e, first ? 1.05 : 0.65, () => {
      busy = false;
      if (tgt !== at) go(tgt, false);
    });
  };
  if (first) {
    SIG = 1;
    E = 0;
    land();
  } else tween(Math.max(SIG, 0.85), 0, 0.36, land);
}
function setAttempt(j) {
  const sc = SCN[at];
  if (tgt !== at) return;
  const [id, label] = paintings[j] || [];
  const img = sc.images?.[j];
  const src = img ? studies.get(img.path) : getP(id);
  if (!src) return;
  $$("#right [data-at]").forEach((b) =>
    b.setAttribute("aria-pressed", String(+b.dataset.at === j)),
  );
  if ($("#painting-title")) $("#painting-title").textContent = label;
  cv.setAttribute("aria-label", img?.label || label);
  busy = false;
  tw = null;
  E = 1;
  SIG = 0;
  dYaw = dPitch = 0;
  setTex(src);
}
function route() {
  const id = location.hash.slice(1);
  const i = SCN.findIndex((s) => s.id === id);
  go(i < 0 ? 0 : i, false);
}
addEventListener("hashchange", route);

/* ---------- play: brush the noise off particle by particle ---------- */
const PG = { st: "off", t0: 0, cnt: 0, best: 0, n: 0 };
let lastB = null;
try {
  PG.best = +localStorage.getItem("linear-ink-denoise-best") || 0;
} catch (e) {}
function bestLine() {
  const b = $("#best");
  if (b) b.textContent = PG.best ? `Your best: ${PG.best}% clean` : "";
}
function startPlay() {
  if (SCN[at].k !== "play" || tgt !== at || PG.st === "play") return;
  tw = null;
  busy = false;
  SIG = 0;
  E = 1;
  dYaw = dPitch = 0;
  PG.n++;
  setTex(getP(PLAYSC[PG.n % PLAYSC.length]));
  ps.fill(1);
  PG.cnt = 0;
  PG.st = "play";
  PG.t0 = performance.now();
  lastB = null;
  $("#hud").hidden = false;
  $("#pc").hidden = true;
}
function brushAt(X, Y) {
  const r = cvW * 0.055,
    r2 = r * r,
    r1 = r2 * 0.36;
  for (let i = 0; i < N; i++) {
    if (ps[i] === 0) continue;
    const dx = sx[i] - X,
      dy = sy[i] - Y,
      d = dx * dx + dy * dy;
    if (d < r1) {
      ps[i] = 0;
      PG.cnt++;
    } else if (d < r2 && ps[i] > 0.45) ps[i] = 0.45;
  }
  dirty = true;
}
function brushTo(X, Y) {
  const r = cvW * 0.055;
  if (lastB) {
    const [lx, ly] = lastB,
      n = Math.max(1, Math.ceil(Math.hypot(X - lx, Y - ly) / (r * 0.4)));
    for (let k = 1; k <= n; k++)
      brushAt(lx + ((X - lx) * k) / n, ly + ((Y - ly) * k) / n);
  } else brushAt(X, Y);
  lastB = [X, Y];
}
function endPlay() {
  PG.st = "done";
  const pct = Math.round((PG.cnt / N) * 100);
  if (pct > PG.best) {
    PG.best = pct;
    try {
      localStorage.setItem("linear-ink-denoise-best", String(pct));
    } catch (e) {}
  }
  $("#hud").hidden = true;
  $("#pc").hidden = false;
  $("#res").innerHTML =
    `<b>${pct}% clean</b>${pct < 35 ? "Try a wider sweep across the picture." : pct < 70 ? "Respectable. Most of the picture made it out." : "You out-painted the machine."}`;
  $("#goB").textContent = "Play again";
  bestLine();
}

/* ---------- input ---------- */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-go],[data-at],#goB");
  if (!b) return;
  e.preventDefault();
  if (b.id === "goB") return startPlay();
  if (b.dataset.at != null) return setAttempt(+b.dataset.at);
  if (!$("#dir").hidden) closeDir();
  go(+b.dataset.go);
});
$("#prev").onclick = () => go(tgt - 1);
$("#next").onclick = () => go(tgt + 1);
const dir = $("#dir");
function modal(active) {
  $$("header,main,footer,.legend").forEach((el) => (el.inert = active));
}
function openDir() {
  modal(true);
  dir.hidden = false;
  $("#dirX").focus();
}
function closeDir() {
  modal(false);
  dir.hidden = true;
  $("#dirB").focus();
}
$("#dirB").onclick = openDir;
$("#dirX").onclick = closeDir;
let wLock = false,
  wAcc = 0,
  wIdle = 0;
addEventListener(
  "wheel",
  (e) => {
    if (!dir.hidden) return;
    const sc = e.target.closest(".right");
    if (sc && sc.scrollHeight > sc.clientHeight + 2) {
      const top = sc.scrollTop <= 0,
        end = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 1;
      if ((e.deltaY < 0 && !top) || (e.deltaY > 0 && !end)) return;
    }
    e.preventDefault();
    clearTimeout(wIdle);
    wIdle = setTimeout(() => {
      wLock = false;
      wAcc = 0;
    }, 220);
    if (wLock) return;
    wAcc += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    if (Math.abs(wAcc) > 40) {
      wLock = true;
      go(tgt + (wAcc > 0 ? 1 : -1));
      wAcc = 0;
    }
  },
  { passive: false },
);
addEventListener("keydown", (e) => {
  if (!dir.hidden) {
    if (e.key === "Escape") closeDir();
    return;
  }
  const k = e.key;
  if (["ArrowDown", "ArrowRight", "PageDown"].includes(k)) {
    e.preventDefault();
    go(tgt + 1);
  } else if (["ArrowUp", "ArrowLeft", "PageUp"].includes(k)) {
    e.preventDefault();
    go(tgt - 1);
  } else if (k === "Home") {
    e.preventDefault();
    go(0);
  } else if (k === "End") {
    e.preventDefault();
    go(SCN.length - 1);
  }
});
let ts = null;
addEventListener(
  "touchstart",
  (e) => {
    if (e.target === cv || !dir.hidden) {
      ts = null;
      return;
    }
    const t = e.touches[0];
    ts = [t.clientX, t.clientY, e.target.closest(".right,.lst")];
  },
  { passive: true },
);
addEventListener(
  "touchend",
  (e) => {
    if (!ts) return;
    const t = e.changedTouches[0],
      dx = t.clientX - ts[0],
      dy = t.clientY - ts[1],
      sc = ts[2];
    ts = null;
    if (
      sc &&
      (sc.scrollHeight > sc.clientHeight + 2 ||
        (sc.classList.contains("lst") && Math.abs(dx) > Math.abs(dy)))
    )
      return;
    if (Math.abs(dy) > 50 && Math.abs(dy) > Math.abs(dx))
      go(tgt + (dy < 0 ? 1 : -1));
  },
  { passive: true },
);
let drag = null;
const cpos = (e) => {
  const r = cv.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
};
cv.addEventListener("pointerdown", (e) => {
  try {
    cv.setPointerCapture(e.pointerId);
  } catch (_) {}
  drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, m: null };
  if (PG.st === "play") {
    lastB = null;
    brushTo(...cpos(e));
  } else cv.style.cursor = PG.st === "off" ? "grabbing" : "";
});
cv.addEventListener("pointermove", (e) => {
  if (PG.st === "play") {
    if (e.pointerType === "mouse" || drag) brushTo(...cpos(e));
    return;
  }
  if (!drag) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  drag.x = e.clientX;
  drag.y = e.clientY;
  if (!drag.m) {
    const tx0 = e.clientX - drag.x0,
      ty0 = e.clientY - drag.y0;
    if (Math.abs(tx0) + Math.abs(ty0) < 6) return;
    drag.m =
      e.pointerType !== "mouse" && Math.abs(ty0) > Math.abs(tx0) * 1.2
        ? "swipe"
        : "rot";
  }
  if (drag.m === "rot") {
    const ee = E * E * (3 - 2 * E);
    if (ee < 0.5) spin += dx * 0.01;
    else {
      dYaw = Math.max(-0.9, Math.min(0.9, dYaw + dx * 0.006));
      dPitch = Math.max(-0.6, Math.min(0.6, dPitch - dy * 0.005));
    }
    dirty = true;
  }
});
const up = (e) => {
  if (drag && drag.m === "swipe") {
    const ty = e.clientY - drag.y0;
    if (Math.abs(ty) > 40) go(tgt + (ty < 0 ? 1 : -1));
  }
  drag = null;
  lastB = null;
  cv.style.cursor = "";
};
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", () => {
  drag = null;
  lastB = null;
});
cv.addEventListener("pointerleave", () => {
  if (PG.st === "play") lastB = null;
});

/* ---------- K2 in pencil: terrain modelled on its ridges, glaciers and neighbours ---------- */
const topo = $("#topo"),
  tg = topo.getContext("2d"),
  lc = document.createElement("canvas"),
  lx = lc.getContext("2d");
let tW = 0,
  tH = 0,
  tD = 1,
  TPx = null,
  TPy = null,
  TOx = null,
  TOy = null,
  TVx = null,
  TVy = null,
  TLN = [],
  tmx = -1e4,
  tmy = -1e4,
  tsx = -1e4,
  tsy = -1e4,
  ths = 0,
  tht = 0,
  tDirty = true,
  tMoving = false;
const G0 = { ppk: 1, ox: 0, oy: 0 };
const D2R = Math.PI / 180;
/* ridges of K2 by compass bearing: N, NE, SE (Abruzzi Spur), S, SSW, W, NW */
const RIDGES = [
  [0, 0.5, 0.2],
  [45, 0.75, 0.22],
  [135, 0.6, 0.2],
  [170, 0.3, 0.16],
  [200, 0.5, 0.2],
  [270, 0.55, 0.22],
  [315, 0.4, 0.2],
];
/* neighbours: x east km, y south km, height m, base radius km, N-S stretch */
const PEAKS = [
  [6.2, 6.6, 8051, 3.6, 1.6],
  [-3.8, 4.0, 6858, 2.2, 1],
  [-5.6, 7.0, 7360, 2.6, 1.1],
  [-12.5, -2.5, 6900, 2.8, 1],
  [-15.5, 4.4, 6400, 2.5, 1.2],
  [5.5, -4.5, 7545, 3, 1],
  [-9, -7, 6600, 2.4, 1],
];
/* glaciers: centre line, surface height at head and foot, half width km */
const GLAC = [
  {
    p: [
      [1.8, -6],
      [2.8, -2.5],
      [3.3, 0.8],
      [3.6, 4],
      [3.4, 7.5],
      [2.5, 11],
    ],
    h0: 5500,
    h1: 4760,
    w: 0.6,
  },
  {
    p: [
      [-2, -5.5],
      [-3.2, -1.5],
      [-5, 1.8],
      [-6.8, 3.2],
      [-8.5, 6.5],
      [-9.5, 10],
    ],
    h0: 5750,
    h1: 4800,
    w: 0.5,
  },
  {
    p: [
      [-24, 9.8],
      [-12, 10.1],
      [-4, 10.7],
      [2.5, 11],
      [8, 11.6],
    ],
    h0: 4820,
    h1: 4700,
    w: 1.1,
  },
];
GLAC.forEach((g) => {
  const P = g.p,
    Q = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)],
      p1 = P[i],
      p2 = P[i + 1],
      p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < 8; k++) {
      const t = k / 8,
        t2 = t * t,
        t3 = t2 * t;
      Q.push(
        [0, 1].map(
          (c) =>
            0.5 *
            (2 * p1[c] +
              (-p0[c] + p2[c]) * t +
              (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 +
              (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3),
        ),
      );
    }
  }
  Q.push(P[P.length - 1]);
  g.p = Q;
});
GLAC.forEach((g) => {
  let L = 0;
  g.c = [0];
  for (let i = 1; i < g.p.length; i++) {
    L += Math.hypot(g.p[i][0] - g.p[i - 1][0], g.p[i][1] - g.p[i - 1][1]);
    g.c.push(L);
  }
  g.L = L;
});
function hKm(x, y) {
  const r = Math.hypot(x, y),
    br = Math.atan2(x, -y);
  let rf = 1;
  for (const [deg, a, w] of RIDGES) {
    let d = br - deg * D2R;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    rf += a * Math.exp(-((d / w) ** 2));
  }
  const re = r / rf;
  let h = re < 4.3 ? 5000 + 3611 * (1 - re / 4.3) ** 1.3 : 5000;
  for (const [px, py, ph, R0, el] of PEAKS) {
    const an = Math.atan2(y - py, x - px),
      rr =
        Math.hypot(x - px, (y - py) / el) *
        (1 + 0.16 * Math.sin(3 * an + px) + 0.08 * Math.sin(5 * an + py));
    if (rr < R0) {
      const v = 5000 + (ph - 5000) * (1 - rr / R0) ** 1.25;
      if (v > h) h = v;
    }
  }
  const base = 5100 + 90 * Math.sin(x * 0.25 + 1.1) * Math.cos(y * 0.22 + 0.3);
  if (base > h) h = base;
  h +=
    sstep(5300, 6300, h) *
    (14 * Math.sin(x * 3.1 + y * 2.3) + 8 * Math.cos(x * 5.7 - y * 4.1));
  for (const g of GLAC) {
    let best = 1e9,
      bs = 0;
    for (let i = 1; i < g.p.length; i++) {
      const [ax, ay] = g.p[i - 1],
        [bx, by] = g.p[i],
        vx = bx - ax,
        vy = by - ay,
        l2 = vx * vx + vy * vy,
        t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / l2)),
        dx = x - ax - vx * t,
        dy = y - ay - vy * t,
        d = dx * dx + dy * dy;
      if (d < best) {
        best = d;
        bs = g.c[i - 1] + t * Math.sqrt(l2);
      }
    }
    const d = Math.sqrt(best),
      fl = g.h0 + ((g.h1 - g.h0) * bs) / g.L,
      v = fl + 2600 * Math.max(0, d - g.w) ** 1.5;
    if (v < h) h = v;
  }
  return h;
}
const field = (X, Y) => hKm((X - G0.ox) / G0.ppk, (Y - G0.oy) / G0.ppk);
function grain(seed, coarse, density) {
  const S = 256,
    G = 16,
    c = mk(S, S),
    x = c.getContext("2d"),
    im = x.createImageData(S, S),
    R = mulberry(seed),
    cg = new Float32Array(G * G);
  for (let i = 0; i < G * G; i++) cg[i] = R();
  for (let y = 0; y < S; y++)
    for (let xx = 0; xx < S; xx++) {
      const fx = (xx / S) * G,
        fy = (y / S) * G,
        i0 = Math.floor(fx),
        j0 = Math.floor(fy),
        tx = fx - i0,
        ty = fy - j0,
        i1 = (i0 + 1) % G,
        j1 = (j0 + 1) % G;
      const cv0 = cg[j0 * G + i0] * (1 - tx) + cg[j0 * G + i1] * tx,
        cv1 = cg[j1 * G + i0] * (1 - tx) + cg[j1 * G + i1] * tx,
        co = cv0 * (1 - ty) + cv1 * ty;
      const v = R() * (1 - coarse) + co * coarse,
        a = Math.max(0, Math.min(1, ((v - (1 - density)) / density) * 1.7));
      im.data[(y * S + xx) * 4 + 3] = a * 255;
    }
  x.putImageData(im, 0, 0);
  return c;
}
const PENS = {
  "2B": {
    wN: 1.4,
    wI: 1.9,
    aN: 0.66,
    aI: 1,
    alpha: 0.28,
    g: grain(11, 0.35, 0.82),
  },
  "1B": {
    wN: 1.05,
    wI: 1.45,
    aN: 0.6,
    aI: 0.92,
    alpha: 0.22,
    g: grain(7, 0.25, 0.8),
  },
};
let pen = "2B";
try {
  if (localStorage.getItem("linear-ink-k2-pen") === "1B") pen = "1B";
} catch (e) {}
function buildTopo() {
  tD = Math.min(2, devicePixelRatio || 1);
  tW = innerWidth;
  tH = innerHeight;
  topo.width = lc.width = Math.round(tW * tD);
  topo.height = lc.height = Math.round(tH * tD);
  G0.ppk = Math.max(tW, tH) / 23;
  G0.ox = tW * (tW < 900 ? 0.7 : 0.78);
  G0.oy = tH * (tW < 900 ? 0.62 : 0.34);
  const cs = 4,
    nx = Math.ceil(tW / cs),
    ny = Math.ceil(tH / cs),
    W1 = nx + 1,
    Vv = new Float32Array(W1 * (ny + 1));
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) Vv[j * W1 + i] = field(i * cs, j * cs);
  const X = [],
    Y = [],
    lines = [],
    R = mulberry(77);
  for (let lev = 4800; lev <= 8600; lev += 200) {
    const adj = new Map(),
      sa = [],
      sb = [],
      ix = lev % 1000 === 0;
    const add = (e1, e2) => {
      const q = sa.length;
      sa.push(e1);
      sb.push(e2);
      for (const e of [e1, e2]) {
        let l = adj.get(e);
        if (!l) adj.set(e, (l = []));
        l.push(q);
      }
    };
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const a = Vv[j * W1 + i],
          b = Vv[j * W1 + i + 1],
          c = Vv[(j + 1) * W1 + i + 1],
          d = Vv[(j + 1) * W1 + i];
        const k =
          (a > lev ? 8 : 0) |
          (b > lev ? 4 : 0) |
          (c > lev ? 2 : 0) |
          (d > lev ? 1 : 0);
        if (k === 0 || k === 15) continue;
        const T = (j * W1 + i) * 2,
          B = ((j + 1) * W1 + i) * 2,
          Lf = (j * W1 + i) * 2 + 1,
          Rt = (j * W1 + i + 1) * 2 + 1,
          ctr = (a + b + c + d) / 4 > lev;
        switch (k) {
          case 1:
          case 14:
            add(Lf, B);
            break;
          case 2:
          case 13:
            add(B, Rt);
            break;
          case 3:
          case 12:
            add(Lf, Rt);
            break;
          case 4:
          case 11:
            add(T, Rt);
            break;
          case 6:
          case 9:
            add(T, B);
            break;
          case 7:
          case 8:
            add(Lf, T);
            break;
          case 5:
            if (ctr) {
              add(Lf, T);
              add(B, Rt);
            } else {
              add(T, Rt);
              add(Lf, B);
            }
            break;
          case 10:
            if (ctr) {
              add(T, Rt);
              add(Lf, B);
            } else {
              add(Lf, T);
              add(B, Rt);
            }
            break;
        }
      }
    const used = new Uint8Array(sa.length);
    const pt = (e) => {
      const n = e >> 1,
        i = n % W1,
        j = (n - i) / W1,
        v0 = Vv[n];
      if (e & 1) {
        const t = (lev - v0) / (Vv[n + W1] - v0);
        return [i * cs, (j + t) * cs];
      }
      const t = (lev - v0) / (Vv[n + 1] - v0);
      return [(i + t) * cs, j * cs];
    };
    const chain = (e) => {
      const out = [e];
      for (;;) {
        const l = adj.get(e);
        let q = -1;
        for (const z of l)
          if (!used[z]) {
            q = z;
            break;
          }
        if (q < 0) break;
        used[q] = 1;
        e = sa[q] === e ? sb[q] : sa[q];
        out.push(e);
      }
      return out;
    };
    const push = (ch) => {
      if (ch.length < 4) return;
      let P = ch.map(pt);
      const closed = ch[0] === ch[ch.length - 1];
      P = P.map((p, m) => {
        if ((m === 0 || m === P.length - 1) && !closed) return p;
        const a = P[(m - 1 + P.length) % P.length],
          c = P[(m + 1) % P.length];
        return [(a[0] + 2 * p[0] + c[0]) / 4, (a[1] + 2 * p[1] + c[1]) / 4];
      });
      const s0 = X.length;
      let lx0 = -1e9,
        ly0 = -1e9;
      P.forEach((p, m) => {
        if (m === P.length - 1 || Math.hypot(p[0] - lx0, p[1] - ly0) >= 4.5) {
          X.push(p[0] + (R() - 0.5) * 0.5);
          Y.push(p[1] + (R() - 0.5) * 0.5);
          lx0 = p[0];
          ly0 = p[1];
        }
      });
      if (X.length - s0 > 1) lines.push([s0, X.length, ix]);
      else {
        X.length = s0;
        Y.length = s0;
      }
    };
    for (const [e, l] of adj) if (l.length === 1 && !used[l[0]]) push(chain(e));
    for (let q = 0; q < sa.length; q++) if (!used[q]) push(chain(sa[q]));
  }
  TPx = Float32Array.from(X);
  TPy = Float32Array.from(Y);
  TOx = new Float32Array(X.length);
  TOy = new Float32Array(X.length);
  TVx = new Float32Array(X.length);
  TVy = new Float32Array(X.length);
  TLN = lines;
  tDirty = true;
  const bar = $("#lg-bar");
  if (bar) bar.style.width = Math.round(2 * G0.ppk) + "px";
}
function drawTopo() {
  const P = PENS[pen],
    W = lc.width,
    H = lc.height;
  lx.globalCompositeOperation = "source-over";
  lx.setTransform(1, 0, 0, 1, 0, 0);
  lx.clearRect(0, 0, W, H);
  lx.setTransform(tD, 0, 0, tD, 0, 0);
  lx.lineJoin = "round";
  lx.lineCap = "round";
  for (const idx of [false, true]) {
    lx.beginPath();
    for (const [a, b, ix] of TLN) {
      if (ix !== idx) continue;
      lx.moveTo(TPx[a] + TOx[a], TPy[a] + TOy[a]);
      for (let m = a + 1; m < b; m++)
        lx.lineTo(TPx[m] + TOx[m], TPy[m] + TOy[m]);
    }
    lx.strokeStyle = `rgba(38,38,44,${idx ? P.aI : P.aN})`;
    lx.lineWidth = idx ? P.wI : P.wN;
    lx.stroke();
  }
  lx.setTransform(1, 0, 0, 1, 0, 0);
  lx.globalCompositeOperation = "destination-in";
  lx.fillStyle = lx.createPattern(P.g, "repeat");
  lx.fillRect(0, 0, W, H);
  tg.setTransform(1, 0, 0, 1, 0, 0);
  tg.clearRect(0, 0, W, H);
  tg.globalAlpha = P.alpha;
  tg.drawImage(lc, 0, 0);
  tg.globalAlpha = 1;
}
function stepTopo(dt) {
  const R0 = 130,
    R2 = R0 * R0,
    PF = 30,
    K = 170,
    C = 12,
    h = Math.min(0.033, dt || 0.016);
  let mv = false;
  const k = Math.min(1, (dt || 0.016) * 16);
  tsx += (tmx - tsx) * k;
  tsy += (tmy - tsy) * k;
  if (Math.abs(tmx - tsx) + Math.abs(tmy - tsy) > 0.5) mv = true;
  for (let i = 0; i < TPx.length; i++) {
    let tx = 0,
      ty = 0;
    const dx = TPx[i] - tsx,
      dy = TPy[i] - tsy,
      d2 = dx * dx + dy * dy;
    if (ths > 0.001 && d2 < R2) {
      const d = Math.sqrt(d2) + 1e-3,
        f = (1 - d / R0) ** 2 * PF * ths;
      tx = (dx / d) * f;
      ty = (dy / d) * f;
    }
    const ox = TOx[i],
      oy = TOy[i],
      vx0 = TVx[i],
      vy0 = TVy[i];
    if (tx === 0 && ty === 0 && ox === 0 && oy === 0 && vx0 === 0 && vy0 === 0)
      continue;
    const vx = vx0 + ((tx - ox) * K - vx0 * C) * h,
      vy = vy0 + ((ty - oy) * K - vy0 * C) * h,
      nx2 = ox + vx * h,
      ny2 = oy + vy * h;
    if (
      tx === 0 &&
      ty === 0 &&
      Math.abs(nx2) + Math.abs(ny2) + Math.abs(vx) + Math.abs(vy) < 0.03
    ) {
      TOx[i] = TOy[i] = TVx[i] = TVy[i] = 0;
    } else {
      TOx[i] = nx2;
      TOy[i] = ny2;
      TVx[i] = vx;
      TVy[i] = vy;
      mv = true;
    }
  }
  return mv;
}
function topoMouse(e) {
  tmx = e.clientX;
  tmy = e.clientY;
  if (ths < 0.01 && tht === 0) {
    tsx = tmx;
    tsy = tmy;
  }
  tht = 1;
  tDirty = true;
}
if (!RM) {
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "mouse" || e.buttons) topoMouse(e);
    },
    { passive: true },
  );
  addEventListener("pointerdown", topoMouse, { passive: true });
  addEventListener(
    "pointerup",
    (e) => {
      if (e.pointerType !== "mouse") {
        tht = 0;
        tDirty = true;
      }
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    tht = 0;
    tDirty = true;
  });
}
function topoFrame(dt) {
  if (Math.abs(ths - tht) > 0.001) {
    ths += (tht - ths) * Math.min(1, dt * 5);
    if (Math.abs(ths - tht) < 0.002) ths = tht;
    tDirty = true;
  }
  if (tDirty || tMoving) {
    tMoving = RM ? false : stepTopo(dt);
    drawTopo();
    tDirty = false;
  }
}
function setPen(p) {
  pen = p;
  $$("#pens button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.pen === p)),
  );
  try {
    localStorage.setItem("linear-ink-k2-pen", p);
  } catch (e) {}
  tDirty = true;
}
$$("#pens button").forEach((b) =>
  b.addEventListener("click", () => setPen(b.dataset.pen)),
);
setPen(pen);
let tRs = 0;
addEventListener("resize", () => {
  clearTimeout(tRs);
  tRs = setTimeout(buildTopo, 150);
});
buildTopo();

/* ---------- loop ---------- */
let lastT = 0,
  lastSnr = null,
  lastBars = -1,
  lastLit = -1;
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000 || 0);
  lastT = now;
  if (tw) {
    const k = Math.min(1, (now - tw.t0) / tw.dur),
      q = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
    SIG = tw.s0 + (tw.s - tw.s0) * q;
    E = tw.e0 + (tw.e - tw.e0) * q;
    dirty = true;
    if (k >= 1) {
      const cb = tw.cb;
      tw = null;
      cb && cb();
    }
  }
  const ee = E * E * (3 - 2 * E);
  if (!RM && !tw && ee < 0.999 && !(drag && drag.m === "rot")) {
    spin += dt * 0.28;
    dirty = true;
  }
  if (
    !(drag && drag.m === "rot") &&
    (Math.abs(dYaw) > 1e-3 || Math.abs(dPitch) > 1e-3)
  ) {
    const f = Math.exp(-dt * 4);
    dYaw *= f;
    dPitch *= f;
    if (Math.abs(dYaw) < 1e-3) dYaw = 0;
    if (Math.abs(dPitch) < 1e-3) dPitch = 0;
    dirty = true;
  }
  if (!RM && (SIG > 0.01 || PG.st !== "off")) {
    ph += dt * 0.6;
    dirty = true;
  }
  if (PG.st === "play") {
    const left = Math.max(0, 15 - (now - PG.t0) / 1000);
    $("#ht").textContent = left.toFixed(1) + " s";
    $("#hp").textContent = Math.round((PG.cnt / N) * 100) + "% clean";
    if (left <= 0) endPlay();
  }
  if (dirty) {
    render();
    dirty = false;
  }
  topoFrame(dt);
  const eff = PG.st === "off" ? SIG : Math.max(SIG, 1 - PG.cnt / N),
    snr = Math.round(30 - 32 * eff);
  if (snr !== lastSnr) {
    lastSnr = snr;
    $("#snr").textContent = `SNR ${snr} dB`;
    const nb = snr > 24 ? 4 : snr > 14 ? 3 : snr > 5 ? 2 : snr > -1 ? 1 : 0;
    if (nb !== lastBars) {
      lastBars = nb;
      $$("#bars i").forEach((b, j) => b.classList.toggle("on", j < nb));
    }
  }
  if (words.length) {
    const lit = RM
      ? words.length
      : Math.round(
          Math.min(1, Math.max(0, (0.88 - SIG) / 0.55)) * words.length,
        );
    if (lit !== lastLit) {
      lastLit = lit;
      words.forEach((w, j) => w.classList.toggle("on", j < lit));
    }
  }
  requestAnimationFrame(frame);
}
const ro = new ResizeObserver(size);
ro.observe(cv);

{
  const l = $("#lnz").getContext("2d");
  l.drawImage(NZ[0], 0, 0);
}
async function start() {
  const jobs = [
    () => getP("field"),
    ...SCN.flatMap((sc) =>
      (sc.images || []).map(({ path }) => async () => {
        const img = new Image();
        img.src = import.meta.env.BASE_URL + path;
        await img.decode();
        studies.set(path, img);
      }),
    ),
  ];
  for (const [i, job] of jobs.entries()) {
    await job();
    $("#lp").textContent = Math.round(((i + 1) / jobs.length) * 100) + "%";
  }
  size();
  $("#load").classList.add("done");
  route();
  requestAnimationFrame(frame);
}
start().catch((e) => {
  console.error(e);
  $("#lp").innerHTML =
    'A study could not load. <a href="./">Reload Linjär Ink</a>';
  $("#load").style.pointerEvents = "auto";
});
