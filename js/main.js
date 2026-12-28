const AR = [
    [
      "skin glow",
      "Skin glow",
      49.5,
      16.5,
      2.5,
      "#f8dfe3",
      "The brightness that’s already yours.",
      "For dullness, uneven tone and tired-looking skin.",
      [
        ["Skin rejuvenation", "skin/skin-rejuvenation"],
        ["Pigmentation and uneven tone", "skin/pigmentation-uneven-skin-tone"],
        ["Medi facials", "skin/medi-facials"],
        ["Under-eye concerns", "skin/under-eye-concerns"],
      ],
      "chemical peels, laser toning, skin boosters",
    ],
    [
      "fine lines",
      "Fine lines",
      61,
      11.5,
      2.7,
      "#e9dff4",
      "Softer lines, still your face.",
      "Planned around the way your face moves.",
      [
        ["Anti-ageing", "skin/anti-ageing"],
        ["Injectables", "injectables/injectables"],
      ],
      "thread lift",
    ],
    [
      "pores and scars",
      "Pores and scars",
      42.5,
      28.5,
      2.1,
      "#fbe3da",
      "Smoother texture.",
      "For enlarged pores, marks and scars.",
      [
        ["Acne scars", "skin/acne-scars"],
        ["Skin rejuvenation", "skin/skin-rejuvenation"],
      ],
      "RF microneedling, CO₂ laser",
    ],
    [
      "hair",
      "Hair",
      44,
      9,
      2.3,
      "#dcefe3",
      "More where you want it. Less where you don’t.",
      "Restoration for hair loss, and laser for unwanted hair.",
      [
        ["Hair transplantation", "hair/baldness-hair-transplantation"],
        ["Hair loss", "hair/hair-loss"],
        ["Laser hair reduction", "skin/laser-hair-reduction"],
      ],
      "PRP and PRF",
    ],
    [
      "a skin condition",
      "Skin conditions",
      57,
      57,
      1.9,
      "#e4eee0",
      "A proper diagnosis first.",
      "A doctor looks before anything is prescribed.",
      [["Clinical dermatology", "clinical-dermatology/clinical-dermatology"]],
      "eczema, psoriasis, vitiligo, fungal infections, allergies, warts",
    ],
    [
      "body contouring",
      "Body",
      55,
      45,
      1.35,
      "#efe0ee",
      "Shape, with care.",
      "Surgery only after a full check that it is right for you.",
      [
        ["360° abdominal liposuction", "cosmetic-and-body-contouring/360-abdominal-liposuction"],
        ["Tummy tuck", "cosmetic-and-body-contouring/abdominoplasty-tummy-tuck"],
        ["Mommy makeover", "cosmetic-and-body-contouring/mommy-makeover"],
        ["Post-weight-loss contouring", "cosmetic-and-body-contouring/post-weight-loss-body-contouring"],
        ["Buttock fat grafting", "cosmetic-and-body-contouring/buttock-fat-grafting"],
        ["Lipoma surgery", "cosmetic-and-body-contouring/lipoma-surgery"],
      ],
      "fat dissolving",
    ],
    [
      "breast and chest care",
      "Breast and chest",
      54,
      36,
      1.3,
      "#f6dfe8",
      "Your comfort leads.",
      "A private conversation before any decision.",
      [
        ["Breast lift", "breast-and-chest/breast-lift"],
        ["Breast reduction", "breast-and-chest/breast-reduction"],
        ["Breast fat transfer", "breast-and-chest/breast-fat-transfer"],
        ["Breast lump removal", "breast-and-chest/breast-lump-removal"],
      ],
      "",
    ],
    [
      "intimate care",
      "Intimate care",
      52,
      50,
      1,
      "#e6e4f3",
      "Private, always.",
      "Discuss it one to one with a doctor.",
      [
        ["Vaginal tightening", "intimate-surgeries/vaginal-tightening"],
        ["Hymen restoration", "intimate-surgeries/hymen-restoration"],
      ],
      "",
    ],
  ],
  EX = ["Xerf skin tightening", "acne", "care after pregnancy", "skin changes linked to a health condition"],
  TOUR = [
    ["reception", "Reception", "Your first hello.", 57, 50],
    ["lobby", "Lobby", "Warm light, soft chairs.", 84, 49],
    ["waiting", "Waiting area", "A calm pause before your consultation.", 90, 49],
    ["counselling", "Counselling room", "Where we listen and plan with you.", 90, 49],
    ["consult", "Consultation room", "Time with your doctor.", 91, 49],
    ["procedure", "Procedure room", "Treatment, one person at a time.", 90, 49],
    ["iv", "IV room", "Lie back and rest.", 91, 49],
    ["lounge", "Private lounge", "A quiet corner of your own.", 90.5, 49],
    ["private", "Private room", "For when you want the door closed.", 90.6, 49],
  ],
  U = "https://migakki.com/services/";

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  calm = matchMedia("(prefers-reduced-motion:reduce)").matches,
  rnd = (a, b) => a + Math.random() * (b - a);
/* ---- opening: rub the dust away to uncover her ---- */
const top_ = $("#top"),
  cv = $("#dust"),
  cx = cv.getContext("2d"),
  she = $("#she"),
  pearl = $("#pearl"),
  B = document.body,
  fls = $$("#she .fl");
let W,
  H,
  D,
  box,
  R,
  cells,
  hit = 0,
  last = null,
  done = false,
  touched = false,
  fr = 0,
  dull = new Image(),
  brush,
  px = 0,
  py = 0;
B.classList.add("dusty");
function face(n) {
  fr = n;
  $("#face").style.backgroundPosition = ((n % 4) * 100) / 3 + "% " + ((n >> 2) * 100) / 3 + "%";
}
function paint() {
  const r = top_.getBoundingClientRect();
  W = r.width;
  H = r.height;
  D = Math.min(devicePixelRatio || 1, W > 900 ? 1.5 : 2);
  cv.width = W * D;
  cv.height = H * D;
  cx.setTransform(D, 0, 0, D, 0, 0);
  cx.globalCompositeOperation = "source-over";
  const s = she.getBoundingClientRect();
  box = { x: s.left - r.left, y: s.top - r.top, w: s.width, h: s.height };
  R = Math.max(38, Math.min(W, H) * 0.082);
  const g = cx.createRadialGradient(W * 0.62, H * 0.3, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.8);
  g.addColorStop(0, "#827c82");
  g.addColorStop(1, "#565057");
  cx.fillStyle = g;
  cx.fillRect(0, 0, W, H);
  let sd = 7;
  const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < (W * H) / 900; i++) {
    cx.fillStyle = rr() > 0.5 ? `rgba(255,250,252,${rr() * 0.13})` : `rgba(20,14,20,${rr() * 0.13})`;
    const q = rr() * rr() * 3.2 + 0.4;
    cx.beginPath();
    cx.arc(rr() * W, rr() * H, q, 0, 7);
    cx.fill();
  }
  cx.lineWidth = 0.8;
  for (let i = 0; i < 26; i++) {
    cx.strokeStyle = `rgba(255,250,252,${0.05 + rr() * 0.13})`;
    let x = rr() * W,
      y = rr() * H;
    cx.beginPath();
    cx.moveTo(x, y);
    cx.bezierCurveTo(
      x + rr() * 90 - 45,
      y + rr() * 60,
      x + rr() * 120 - 60,
      y + rr() * 90 - 45,
      x + rr() * 140 - 70,
      y + rr() * 120 - 60,
    );
    cx.stroke();
  }
  if (dull.naturalWidth) cx.drawImage(dull, box.x, box.y, box.w, box.h);
  const v = W / H < 1,
    G = parseFloat(getComputedStyle(document.querySelector("header")).paddingLeft),
    fs = v ? Math.min(110, Math.max(46, W * 0.136)) : Math.min(140, Math.max(54, W * 0.079));
  cx.font = `350 ${fs}px Newsreader, Georgia, serif`;
  try {
    cx.letterSpacing = -fs * 0.032 + "px";
  } catch {}
  cx.fillStyle = "#fff";
  cx.textBaseline = "alphabetic";
  const L = ["Her glow", "never left.", "Uncover it."],
    lh = fs * 0.99,
    y0 = v ? 84 + fs * 0.86 : H - Math.max(150, H * 0.2) - (L.length - 1) * lh;
  L.forEach((t, i) => cx.fillText(t, G, y0 + i * lh));
  try {
    cx.letterSpacing = "0px";
  } catch {}
  brush = document.createElement("canvas");
  brush.width = brush.height = 128;
  const b = brush.getContext("2d"),
    q = b.createRadialGradient(64, 64, 10, 64, 64, 64);
  q.addColorStop(0, "rgba(0,0,0,1)");
  q.addColorStop(0.62, "rgba(0,0,0,.92)");
  q.addColorStop(1, "rgba(0,0,0,0)");
  b.fillStyle = q;
  b.fillRect(0, 0, 128, 128);
  cells = new Uint8Array(20 * 28);
  hit = 0;
}
function rub(x, y, quiet) {
  if (done) return;
  if (x < box.x - box.w * 0.13 || y < box.y - box.h * 0.04) {
    last = null;
    return;
  }
  cx.globalCompositeOperation = "destination-out";
  const a = last || [x, y],
    d = Math.hypot(x - a[0], y - a[1]),
    n = Math.max(1, Math.ceil(d / (R * 0.22)));
  for (let i = 1; i <= n; i++) {
    const u = a[0] + ((x - a[0]) * i) / n,
      v = a[1] + ((y - a[1]) * i) / n;
    cx.drawImage(brush, u - R, v - R, R * 2, R * 2);
    for (let c = 0; c < 20; c++)
      for (let e = 0; e < 28; e++) {
        const k = e * 20 + c;
        if (
          !cells[k] &&
          Math.hypot(box.x + ((c + 0.5) / 20) * box.w - u, box.y + ((e + 0.5) / 28) * box.h - v) < R * 0.8
        ) {
          cells[k] = 1;
          hit++;
        }
      }
    for (const f of fls)
      if (
        !f.on &&
        Math.hypot(box.x + (f.dataset.x / 100) * box.w - u, box.y + (f.dataset.y / 100) * box.h - v) < R * 1.25
      ) {
        f.on = 1;
        f.classList.add("on");
      }
  }
  if (d > 9 || !last) star(x + rnd(-R, R) * 0.8, y + rnd(-R, R) * 0.8);
  last = [x, y];
  const p = Math.min(1, hit / 560 / 0.46);
  $("#bar b").style.width = p * 100 + "%";
  if (touched || hit > 90) $("#pct").textContent = p < 0.35 ? "Keep going" : p < 0.75 ? "There she is" : "Almost there";
  if (p >= 1) finish(x, y);
}
const stars = Array.from({ length: 18 }, () => {
  const s = document.createElement("div");
  s.className = "st";
  top_.append(s);
  return s;
});
let si = 0;
function star(x, y, big) {
  if (calm) return;
  const s = stars[si++ % 18],
    z = rnd(0.5, big || 1.5);
  s.style.left = x + "px";
  s.style.top = y + "px";
  s.animate(
    [
      { opacity: 0, transform: "scale(0) rotate(-30deg)" },
      { opacity: 1, transform: `scale(${z})`, offset: 0.35 },
      { opacity: 0, transform: `scale(0) rotate(40deg)` },
    ],
    { duration: rnd(550, 950), easing: "ease-out" },
  );
}
function petals(x, y, n) {
  if (calm) return;
  const N = ["rose", "poppy", "snow", "coral", "peony", "zinnia", "aster", "red"];
  for (let i = 0; i < n; i++) {
    const p = new Image();
    p.src = `art/f-${N[i % 8]}.webp`;
    p.alt = "";
    p.className = "pt";
    const w = rnd(18, 54);
    p.style.cssText = `left:${x - w / 2}px;top:${y - w / 2}px;width:${w}px`;
    top_.append(p);
    const a = rnd(0, 6.28),
      r = rnd(0.2, 0.62) * Math.max(W * 0.62, H * 0.6),
      X = Math.cos(a) * r,
      Y = Math.sin(a) * r * 0.7 - H * 0.12;
    p.animate(
      [
        { transform: "scale(0)", easing: "cubic-bezier(.1,.8,.3,1)" },
        { transform: `translate(${X}px,${Y}px) rotate(${rnd(-300, 300)}deg)`, offset: 0.32, easing: "ease-in" },
        { transform: `translate(${X + rnd(-60, 60)}px,${H + 80 - y}px) rotate(${rnd(-600, 600)}deg)` },
      ],
      { duration: rnd(2300, 3900), fill: "both" },
    ).onfinish = () => p.remove();
  }
}
let busy = 0;
function wink() {
  if (busy) return;
  busy = 1;
  [10, 11, 12, 13, 13, 13, 13, 12, 11, 9].forEach((n, i, a) =>
    setTimeout(() => {
      face(n);
      if (i == a.length - 1) busy = 0;
    }, i * 52),
  );
  const r = box;
  setTimeout(() => star(r.x + r.w * 0.36, r.y + r.h * 0.33, 3), 150);
}
function finish(x, y) {
  if (done) return;
  done = true;
  const t0 = performance.now(),
    M = Math.hypot(W, H);
  fls.forEach((f, i) => setTimeout(() => f.classList.add("on"), 300 + i * 60));
  B.classList.remove("dusty");
  petals(box.x + box.w * 0.4, box.y + box.h * 0.42, 30);
  const say = $("#say");
  if (!calm)
    [...say.children].forEach((e, i) =>
      e.animate(
        [
          { opacity: 0, transform: "translateY(34px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 900, delay: 350 + i * 130, fill: "backwards", easing: "cubic-bezier(.2,.9,.2,1)" },
      ),
    );
  (function go(t) {
    const k = calm ? 1 : Math.min(1, (t - t0) / 900);
    cx.globalCompositeOperation = "destination-out";
    cx.beginPath();
    cx.arc(x, y, M * k * k, 0, 7);
    cx.fill();
    if (k < 1) requestAnimationFrame(go);
    else {
      B.classList.add("done");
      for (let i = 1; i < 10; i++) setTimeout(() => face(i), i * 45);
      setTimeout(wink, 1000);
    }
  })(t0);
}
/* the pearl shows how, until you take over */
function guide() {
  if (calm || done) return;
  const P = [
    [0.12, 0.36],
    [0.34, 0.3],
    [0.14, 0.4],
    [0.42, 0.4],
    [0.16, 0.47],
    [0.44, 0.5],
    [0.18, 0.55],
    [0.5, 0.6],
    [0.6, 0.4],
    [0.45, 0.2],
    [0.7, 0.15],
    [0.75, 0.5],
    [0.8, 0.8],
    [0.4, 0.75],
    [0.2, 0.9],
    [0.6, 0.95],
    [1, 0.3],
    [0.2, 0.1],
  ];
  let i = 0,
    k = 0,
    t1 = 0;
  last = null;
  (function go(t) {
    if (touched || done) return;
    const dt = t1 ? Math.min(40, t - t1) : 0;
    t1 = t;
    k += dt / (i < 6 ? 330 : 620);
    if (k >= 1) {
      k = 0;
      i++;
      if (i == 6) {
        setTimeout(() => {
          t1 = 0;
          requestAnimationFrame(go);
        }, 2600);
        return;
      }
      if (i >= P.length - 1) return finish(px, py);
    }
    const e = k * k * (3 - 2 * k),
      a = P[i],
      b = P[i + 1];
    px = box.x + (a[0] + (b[0] - a[0]) * e) * box.w;
    py = box.y + (a[1] + (b[1] - a[1]) * e) * box.h;
    pearl.style.transform = `translate(${px}px,${py}px)`;
    rub(px, py);
    requestAnimationFrame(go);
  })(performance.now());
}
const at = (e) => {
  const r = cv.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
};
cv.addEventListener("pointerdown", (e) => {
  if (!touched) {
    touched = true;
    last = null;
  }
  try {
    cv.setPointerCapture(e.pointerId);
  } catch {}
  last = null;
  const [x, y] = at(e);
  pearl.style.transform = `translate(${x}px,${y}px)`;
  rub(x, y);
});
cv.addEventListener("pointermove", (e) => {
  const [x, y] = at(e);
  if (e.pointerType == "mouse" || e.buttons) {
    if (!touched) {
      touched = true;
      last = null;
    }
    pearl.style.transform = `translate(${x}px,${y}px)`;
    rub(x, y);
  }
});
cv.addEventListener("pointerleave", () => (last = null));
cv.addEventListener("pointerup", () => {
  if (matchMedia("(pointer:coarse)").matches) last = null;
});
$("#skip").addEventListener("click", () => finish(box.x + box.w * 0.3, box.y + box.h * 0.4));
she.addEventListener("click", (e) => {
  if (!done) return;
  const r = top_.getBoundingClientRect();
  wink();
  petals(e.clientX - r.left, e.clientY - r.top, 9);
});
$$('header a[href^="#"],#menu a[href^="#"],#say a').forEach((a) =>
  a.addEventListener("click", () => {
    if (!done) finish(W / 2, H / 2);
  }),
);
addEventListener(
  "scroll",
  () => {
    if (!done && scrollY > H * 0.45) finish(W / 2, H / 2);
  },
  { passive: true },
);
let lw = innerWidth;
addEventListener("resize", () => {
  if (innerWidth == lw) return;
  lw = innerWidth;
  const o = hit;
  paint();
  if (done) return;
});
const img = new Promise((r) => {
  dull.onload = dull.onerror = r;
  dull.src = "art/dull.webp";
});
W = 1;
paint();
Promise.all([
  img,
  Promise.race([
    document.fonts ? document.fonts.load("350 60px Newsreader", "Her glow") : 0,
    new Promise((r) => setTimeout(r, 1500)),
  ]).catch(() => {}),
]).then(() => {
  if (!hit) paint();
  if (calm) finish(0, 0);
  else if (!window.__manual) setTimeout(guide, 500);
});
/* ---- your turn ---- */
const lady = $("#lady"),
  win = $("#win");
let cur = -1;
function view() {
  if (cur < 0) return;
  const a = AR[cur],
    lw = lady.offsetWidth,
    lh = lady.offsetHeight,
    ww = win.clientWidth,
    wh = win.clientHeight,
    z = a[4],
    X = (a[2] / 100) * lw,
    Y = (a[3] / 100) * lh;
  lady.style.transformOrigin = "0 0";
  let tx = -X * z + lw / 2 - lw / 2,
    ty = wh * 0.47 - Y * z - (wh - lh);
  ty = Math.max(ty, lh - lh * z);
  lady.style.setProperty("--z", z);
  lady.style.transform = `translate(${tx}px,${ty}px) scale(${z})`;
}
function pick(i) {
  cur = i;
  const a = AR[i];
  $("#yours").style.setProperty("--c", a[5]);
  $$("[data-i]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.i == i));
  view();
  $("#ans").innerHTML =
    `<h3>${a[6]}</h3><p>${a[7]}</p><ul>${a[8].map((t, j) => `<li style="--i:${j}"><a href="${U + t[1]}" target="_blank" rel="noopener">${t[0]}</a></li>`).join("")}</ul>${a[9] ? `<p class="also">Also: ${a[9]}.</p>` : ""}<button class="btn" type="button" id="add"></button>`;
  lab();
  $("#add").onclick = () => {
    const c = $("#c" + i);
    c.checked = !c.checked;
    lab();
    slab();
    msg();
  };
}
function lab() {
  const b = $("#add");
  if (b) b.textContent = $("#c" + cur).checked ? "Added to your consultation" : "Add to my consultation";
}
function slab() {
  $$(".sadd").forEach(
    (b) => (b.textContent = $("#c" + b.dataset.c).checked ? "Added to your consultation" : "Add to my consultation"),
  );
}
$$("[data-i]").forEach((b) => b.addEventListener("click", () => pick(+b.dataset.i)));
addEventListener("resize", view);
$("#ans").innerHTML = "<h3>Tap a pearl on the painting, or choose here.</h3>";
new IntersectionObserver(
  (e, o) =>
    e.forEach((q) => {
      if (q.isIntersecting) {
        q.target.classList.add("on");
        o.disconnect();
      }
    }),
  { threshold: 0.45 },
).observe($("#reach"));
$("#reach button").addEventListener("click", (e) => {
  if (!calm)
    e.currentTarget.animate(
      [
        { transform: "none" },
        { transform: "translateY(-70px) scale(1.06)", easing: "cubic-bezier(.5,0,1,.6)" },
        { transform: "translateY(0) scale(1.08,.9)" },
        { transform: "translateY(-22px)" },
        { transform: "none" },
      ],
      { duration: 950, easing: "cubic-bezier(.1,.7,.4,1)" },
    );
});

/* ---- stories ---- */
const wall = $("#stories"),
  pns = $$(".pn");
let sg = "f",
  open_ = -1,
  auto = 1,
  tm = 0;
const vis = (p) => sg == "f" || !p.classList.contains("her");
function strings(p) {
  const c = p.querySelector(".str"),
    x = c.getContext("2d"),
    t0 = performance.now(),
    N = 2;
  let D = Math.min(2, devicePixelRatio || 1);
  p.sid = t0;
  const pearl = document.createElement("canvas");
  pearl.width = pearl.height = 64;
  const q = pearl.getContext("2d"),
    g = q.createRadialGradient(22, 18, 1, 32, 32, 31);
  g.addColorStop(0, "#fff");
  g.addColorStop(0.25, "#fff6f8");
  g.addColorStop(0.55, "#f0dbe6");
  g.addColorStop(0.82, "#c9b9d6");
  g.addColorStop(1, "#a9c9bd");
  q.fillStyle = g;
  q.beginPath();
  q.arc(32, 32, 31, 0, 7);
  q.fill();
  (function f(t) {
    if (p.sid !== t0 || !p.classList.contains("on")) {
      x.clearRect(0, 0, c.width, c.height);
      return;
    }
    const w = c.clientWidth,
      h = c.clientHeight;
    if (c.width != Math.round(w * D) || c.height != Math.round(h * D)) {
      c.width = w * D;
      c.height = h * D;
    }
    x.setTransform(D, 0, 0, D, 0, 0);
    x.clearRect(0, 0, w, h);
    const v = w < 620,
      s = (t - t0) / 1000,
      k = calm ? 1 : Math.min(1, Math.max(0, (s - 1.5) / 1.5)),
      e = k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.pow(2, -9 * k) * Math.cos(k * 11),
      X0 = v ? -10 : w * 0.43,
      X1 = w + 10,
      sw = v ? 13 : 17;
    for (let n = 0; n < N; n++) {
      const y0 = v ? h * (0.835 + n * 0.05) : h * (0.6 + n * 0.115),
        sag = (v ? h * 0.085 : h * 0.27) * (1 - e * 1.0) - (v ? h * 0.012 : h * 0.02) * e,
        L = Math.round((X1 - X0) / (sw * 0.98));
      for (let i = 0; i <= L; i++) {
        const u = i / L,
          a = Math.max(0, s - 1.4),
          amp = calm ? 0 : Math.exp(-a * 0.55) * 9 * (a > 0) + 1.2,
          y = y0 + sag * 4 * u * (1 - u) + Math.sin(u * (n ? 9 : 21) - s * (n ? 4.5 : 8)) * amp * Math.sin(u * Math.PI),
          z = sw * (i % 2 ? 0.94 : 1.06),
          r = calm ? 1 : Math.min(1, Math.max(0, s * 2.4 - u * 1.2));
        if (r <= 0) continue;
        x.globalAlpha = r;
        x.drawImage(pearl, X0 + (X1 - X0) * u - z / 2, y - z / 2, z, z);
      }
    }
    x.globalAlpha = 1;
    if (!calm) requestAnimationFrame(f);
  })(t0);
}
function fly(p) {
  const f = p.querySelector(".fig." + sg),
    B = [...f.querySelectorAll(".bug")];
  B.forEach((b, i) => {
    b.getAnimations().forEach((a) => a.cancel());
    b.classList.remove("up");
    if (calm) {
      b.style.opacity = i < 1 ? 1 : 0;
      return;
    }
    clearTimeout(b.t);
    b.t = setTimeout(
      () => {
        if (!p.classList.contains("run")) return;
        b.classList.add("up");
        const d = i % 2 ? 1 : -1,
          W = f.offsetWidth;
        b.animate(
          [
            { transform: "none", easing: "cubic-bezier(.5,0,.8,.6)" },
            {
              transform: `rotate(${-parseFloat(getComputedStyle(b).getPropertyValue("--r"))}deg) translate(${d * W * 0.12}px,${-W * 0.16}px) scale(1.25)`,
              offset: 0.3,
            },
            {
              transform: `rotate(${-parseFloat(getComputedStyle(b).getPropertyValue("--r"))}deg) translate(${-d * W * 0.06}px,${-W * 0.5}px) scale(1.4)`,
              offset: 0.6,
            },
            {
              transform: `rotate(${-parseFloat(getComputedStyle(b).getPropertyValue("--r"))}deg) translate(${d * W * 0.5}px,${-W * 1.35}px) scale(1.7)`,
            },
          ],
          { duration: 1900 + i * 90, fill: "forwards" },
        );
      },
      1300 + i * 330,
    );
  });
}
function whole(p) {
  const f = p.querySelector(".fig." + sg);
  f.getAnimations()
    .filter((a) => a.id == "w")
    .forEach((a) => a.cancel());
  const im = f.querySelector(".im");
  im.getAnimations().forEach((a) => a.cancel());
  if (calm) return;
  const o = sg == "f" ? [79, 70] : [22, 37];
  im.style.transformOrigin = o[0] + "% " + o[1] + "%";
  const k = [50 - o[0], 48 - o[1]];
  im.animate(
    [
      { transform: `translate(${k[0]}%,${k[1]}%) scale(3.1)`, offset: 0 },
      { transform: `translate(${k[0]}%,${k[1]}%) scale(2.9)`, offset: 0.42, easing: "cubic-bezier(.6,0,.15,1)" },
      { transform: "none" },
    ],
    { duration: 3300 },
  );
  const a = f.animate(
    [
      { clipPath: "circle(0% at 50% 48%)", easing: "cubic-bezier(.2,.9,.2,1)" },
      { clipPath: "circle(27% at 50% 48%)", offset: 0.18 },
      { clipPath: "circle(27% at 50% 48%)", offset: 0.42, easing: "cubic-bezier(.6,0,.15,1)" },
      { clipPath: "circle(100% at 50% 48%)" },
    ],
    { duration: 3300 },
  );
  a.id = "w";
}
function show(i, user) {
  if (user) auto = 0;
  clearTimeout(tm);
  const p = pns[i],
    same = open_ == i && p.classList.contains("on");
  open_ = i;
  pns.forEach((q, j) => {
    q.classList.toggle("on", j == i);
    q.firstElementChild.setAttribute("aria-expanded", j == i);
    if (j != i || same || user == "sex") q.classList.remove("run");
  });
  p.offsetWidth;
  const k = p.dataset.k;
  pns.forEach((q) => {
    if (q !== p && q.dataset.k == "acne")
      q.querySelectorAll(".bug").forEach((b) => {
        clearTimeout(b.t);
        b.getAnimations().forEach((a) => a.cancel());
        b.classList.remove("up");
      });
  });
  setTimeout(
    () => {
      if (open_ == i) p.classList.add("run");
      if (k == "acne" && open_ == i) fly(p);
    },
    k == "hair" ? 750 : 60,
  );
  if (k == "xerf") strings(p);
  if (k == "whole") whole(p);
  if (auto && !calm && !window.__manual)
    tm = setTimeout(() => {
      let n = i;
      do n = (n + 1) % pns.length;
      while (!vis(pns[n]));
      if (auto) show(n);
    }, 6200);
}
pns.forEach((p, i) => {
  p.firstElementChild.addEventListener("click", () => show(i, 1));
  p.querySelectorAll(".fig").forEach((f) => f.addEventListener("click", () => show(i, 1)));
  p.addEventListener("pointerdown", () => {
    auto = 0;
    clearTimeout(tm);
  });
});
$$(".fm button").forEach((b) =>
  b.addEventListener("click", () => {
    sg = b.dataset.s;
    wall.dataset.g = sg;
    $$(".fm button").forEach((q) => q.setAttribute("aria-pressed", q == b));
    show(vis(pns[open_ < 0 ? 0 : open_]) ? Math.max(0, open_) : 1, "sex");
  }),
);
$$(".sadd").forEach((b) =>
  b.addEventListener("click", () => {
    const c = $("#c" + b.dataset.c);
    c.checked = !c.checked;
    slab();
    lab();
    msg();
  }),
);
new IntersectionObserver(
  (e, o) =>
    e.forEach((q) => {
      if (q.isIntersecting) {
        o.disconnect();
        $$("#stories img").forEach((i) => (i.loading = "eager"));
        if (open_ < 0)
          setTimeout(() => {
            if (open_ < 0) show(0);
          }, 250);
      }
    }),
  { threshold: 0.35 },
).observe($(".wall"));
let seenW = 0;
new IntersectionObserver(
  (e) => {
    const v = e[0].isIntersecting;
    if (!v && seenW) clearTimeout(tm);
    else if (v && seenW && auto && open_ >= 0) show(open_);
    if (v) seenW = 1;
  },
  { threshold: 0.2 },
).observe($(".wall"));
/* ---- menu ---- */
$("#mb").onclick = () => $("#menu").classList.add("on");
$$("#mx,#menu a").forEach((e) => e.addEventListener("click", () => $("#menu").classList.remove("on")));
/* ---- ages: colour returns as they come into view ---- */
const io = new IntersectionObserver(
  (e) =>
    e.forEach((q) => {
      if (q.isIntersecting) {
        io.unobserve(q.target);
        setTimeout(() => q.target.classList.add("on"), 250 + [...q.target.parentNode.children].indexOf(q.target) * 320);
      }
    }),
  { threshold: 0.45 },
);
$$(".arches figure").forEach((f) => io.observe(f));
/* ---- clinic tour ---- */
const vw_ = $("#view"),
  panes = $$(".pane"),
  rooms = $$("#rooms button");
let rm = 0,
  pan = 0.5,
  to = 0.5,
  drag = null,
  moved = 0,
  idle = 1,
  seen = false,
  tl = 0;
function sizeP() {
  panes.forEach((p) => {
    const i = p.firstElementChild,
      h = vw_.clientHeight,
      a = i.naturalWidth ? i.naturalWidth / i.naturalHeight : 1.7;
    p.style.width = Math.max(h * a, vw_.clientWidth * 1.16) + "px";
  });
}
function room(n) {
  rm = (n + panes.length) % panes.length;
  panes.forEach((p, i) => p.classList.toggle("on", i == rm));
  rooms.forEach((b, i) => b.setAttribute("aria-pressed", i == rm));
  $("#here b").textContent = TOUR[rm][1];
  $("#here span").textContent = TOUR[rm][2];
  pan = to = rm ? 0.3 : innerWidth > 800 ? 0 : 0.1;
  idle = 1;
  const b = rooms[rm],
    q = b.parentNode;
  if (q.scrollWidth > q.clientWidth + 4)
    q.scrollTo({ left: b.offsetLeft - q.offsetLeft - q.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" });
  if (seen) [rm + 1, rm].forEach((i) => (panes[i % panes.length].firstElementChild.loading = "eager"));
}
panes.forEach((p, i) => {
  p.firstElementChild.addEventListener("load", sizeP);
  p.querySelector(".go").addEventListener("click", () => {
    if (moved < 8) room(i + 1);
  });
});
rooms.forEach((b, i) => b.addEventListener("click", () => room(i)));
vw_.addEventListener("pointerdown", (e) => {
  drag = [e.clientX, to];
  moved = 0;
  idle = 0;
});
addEventListener("pointermove", (e) => {
  if (!drag) return;
  const d = e.clientX - drag[0],
    w = panes[rm].offsetWidth - vw_.clientWidth;
  moved = Math.max(moved, Math.abs(d));
  to = Math.min(1, Math.max(0, drag[1] - d / Math.max(w, 1)));
});
["pointerup", "pointercancel"].forEach((t) => addEventListener(t, () => (drag = null)));
function tick(t) {
  if (!seen) return;
  const dt = tl && t ? Math.min(50, t - tl) : 16;
  tl = t;
  if (idle && !calm) to = Math.min(1, to + dt / 5500);
  pan += (to - pan) * Math.min(1, dt / 110);
  const p = panes[rm];
  p.style.transform = `translateX(${-(p.offsetWidth - vw_.clientWidth) * pan}px)`;
  requestAnimationFrame(tick);
}
new IntersectionObserver(
  (e) => {
    const v = e[0].isIntersecting;
    if (v && !seen) {
      seen = true;
      panes[(rm + 1) % panes.length].firstElementChild.loading = "eager";
      tick();
    } else seen = v;
  },
  { threshold: 0.1 },
).observe(vw_);
addEventListener("resize", sizeP);
sizeP();
room(0);
/* ---- booking ---- */
function msg() {
  const c = AR.map((a) => a[0])
      .concat(EX)
      .filter((a, i) => $("#c" + i).checked),
    w = ["morning", "afternoon", "evening"].find((t, i) => $("#w" + i).checked),
    n = $("#who").value.trim(),
    p = $("#ph").value.trim(),
    q = $("#rm").value.trim();
  const l = c.length > 1 ? c.slice(0, -1).join(", ") + " and " + c.at(-1) : c[0],
    m =
      "Hi Migakki, I would like to book a consultation" +
      (l ? " about " + l : "") +
      "." +
      (w ? ` The ${w} suits me best.` : "") +
      (n ? ` My name is ${n}.` : "") +
      (p ? ` Please call me on ${p}.` : "") +
      (q ? ` ${q}` : "");
  $("#msg").textContent = m;
  $("#hb").innerHTML = "Book<span>&nbsp;a consultation</span>" + (c.length ? `&nbsp;(${c.length})` : "");
  $("#mail").href =
    "mailto:support@migakki.in?subject=" +
    encodeURIComponent("Consultation request") +
    "&body=" +
    encodeURIComponent(m);
}
$("#f").addEventListener("input", () => {
  msg();
  lab();
  slab();
});
$("#f").addEventListener("submit", (e) => e.preventDefault());
msg();
$("#copy").addEventListener("click", async (e) => {
  const b = e.currentTarget;
  try {
    await navigator.clipboard.writeText($("#msg").textContent);
    b.textContent = "Copied";
  } catch {
    b.textContent = "Select the text above";
  }
  setTimeout(() => (b.textContent = "Copy text"), 1800);
});
