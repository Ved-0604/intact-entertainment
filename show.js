const q = (s) => document.querySelector(s),
  photos = document.querySelectorAll(".stage img"),
  reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const slides = [
  [
    "Karandeep Singh|Mattou",
    "I celebrate myself, and sing myself,",
    "Walt Whitman",
    "Song of Myself",
    "https://www.instagram.com/karandeepmattou",
  ],
  [
    "Adhiroha|The Band",
    "If music be the food of love, play on;",
    "William Shakespeare",
    "Twelfth Night",
    "https://www.instagram.com/adhirohahtheband",
  ],
  [
    "Adidev|Sufi Band",
    "Thou hast made me endless, such is thy pleasure.",
    "Rabindranath Tagore",
    "Gitanjali",
    "https://www.instagram.com/adidevsufiofficial",
  ],
  [
    "Shivani",
    "Hope is the thing with feathers",
    "Emily Dickinson",
    "Poems",
    "https://www.instagram.com/livebyshivani",
  ],
  [
    "Trilok",
    "The music in my heart I bore,",
    "William Wordsworth",
    "The Solitary Reaper",
    "https://www.instagram.com/trilok.dvjband",
  ],
  [
    "Rohan|Pathak",
    "Music, when soft voices die, Vibrates in the memory—",
    "Percy Bysshe Shelley",
    "Music, When Soft Voices Die",
    "https://www.instagram.com/imrohanhq",
  ],
  [
    "DVJ Mohit",
    "O for a Muse of fire,",
    "William Shakespeare",
    "Henry V",
    "https://www.instagram.com/dvjmohit",
  ],
  [
    "Malhar",
    "Heard melodies are sweet, but those unheard Are sweeter;",
    "John Keats",
    "Ode on a Grecian Urn",
    "https://www.instagram.com/malhar_the_music_band",
  ],
  [
    "Mangal|Fere",
    "Love looks not with the eyes, but with the mind,",
    "William Shakespeare",
    "A Midsummer Night’s Dream",
    "https://www.instagram.com/mangal.fere",
  ],
];
const dialog = q("dialog");
q("#details").onclick = () => {
  const [name, , , , url] = slides[index];
  q("#act").textContent = name.replace("|", " ");
  q("#social").replaceChildren();
  const ig = document.createElement("a");
  ig.href = url;
  ig.textContent = "Instagram ↗";
  q("#social").append(ig);
  if (index < 3)
    q("#social").append(
      document
        .querySelectorAll("article .links a:last-child")
        [index].cloneNode(true),
    );
  dialog.showModal();
};
q("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog && !e.target.matches(":hover")) dialog.close();
};
let index = 0,
  time = 0,
  last = 0,
  playing = !reduced,
  x = 0,
  y = 0,
  start;
const pause = q("#pause"),
  menu = q("#menu"),
  nav = q("nav"),
  home = q("#home");
function show(delta) {
  index = (index + delta + slides.length) % slides.length;
  photos.forEach((el, j) => el.classList.toggle("on", j === index));
  const [name, line, writer, book] = slides[index];
  const parts = name.split("|");
  q("h1").innerHTML =
    parts.length === 1 ? name : parts[0] + "<br><em>" + parts[1] + "</em>";
  q("blockquote").textContent = "“" + line.replace(/[,;—]$/, "") + "”";
  q("cite").textContent = writer + " · " + book;
  home.dataset.slide = index;
  q("output").textContent = "0" + (index + 1);
  if (!reduced)
    q("main").animate(
      [
        {
          transform: "perspective(900px) rotateX(-22deg) translateY(45px)",
          opacity: 0,
        },
        { transform: "none", opacity: 1 },
      ],
      { duration: 850, easing: "ease-out" },
    );
  time = 0;
}
function state() {
  pause.textContent = playing ? "Ⅱ" : "▶";
  pause.setAttribute(
    "aria-label",
    playing ? "Pause slideshow" : "Play slideshow",
  );
}
state();
show(0);
pause.onclick = () => {
  playing = !playing;
  state();
};
document
  .querySelectorAll("aside div:first-child button")
  .forEach((b, i) => (b.onclick = () => show(i ? 1 : -1)));
menu.onclick = () => {
  nav.hidden = !nav.hidden;
  menu.setAttribute("aria-expanded", !nav.hidden);
  menu.lastChild.textContent = nav.hidden ? "Menu" : "Close";
};
nav.onclick = () => menu.click();
document.addEventListener("keydown", (e) => {
  if (dialog.open) return;
  if (!nav.hidden) {
    if (e.key === "Escape") menu.click();
    return;
  }
  if (
    home.getBoundingClientRect().bottom > 0 &&
    ["ArrowLeft", "ArrowRight"].includes(e.key)
  )
    show(e.key === "ArrowLeft" ? -1 : 1);
});
home.ontouchstart = (e) => (start = e.touches[0]);
home.ontouchend = (e) => {
  const end = e.changedTouches[0],
    dx = end.clientX - start.clientX;
  if (
    nav.hidden &&
    !dialog.open &&
    Math.abs(dx) > Math.max(48, Math.abs(end.clientY - start.clientY))
  )
    show(dx < 0 ? 1 : -1);
};
home.onpointermove = (e) => {
  if (!reduced) {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
  }
};
const canvas = q("canvas"),
  ctx = canvas.getContext("2d");
let w,
  h,
  angle = 0,
  tilt = 0;
function size() {
  w = canvas.width = home.clientWidth;
  h = canvas.height = home.clientHeight;
}
size();
addEventListener("resize", size);
const shape = [
  [-0.6, -1],
  [0.6, -1],
  [0.6, 0.42],
  [0, 1],
  [-0.6, 0.42],
];
function draw(t) {
  ctx.clearRect(0, 0, w, h);
  angle += (x * 0.95 + Math.sin(t / 2400) * 0.18 - angle) * 0.055;
  tilt += (y * 0.65 - tilt) * 0.055;
  const scale = Math.min(w * 0.5, h * 0.37);
  function project([a, b], z) {
    let depth = z * Math.cos(angle) - a * Math.sin(angle),
      k = (scale * 5) / (5 - depth * Math.cos(tilt) - b * Math.sin(tilt));
    return [
      w * (w > 760 ? 0.745 : 0.5) +
        k * (a * Math.cos(angle) + z * Math.sin(angle)),
      h * 0.51 + k * (b * Math.cos(tilt) - depth * Math.sin(tilt)),
    ];
  }
  let gold = ctx.createLinearGradient(w * 0.3, 0, w * 0.7, h);
  gold.addColorStop(0, "#bb8737");
  gold.addColorStop(0.5 + angle * 0.4, "#fff4c5");
  gold.addColorStop(1, "#b77c22");
  function face(points, opacity) {
    ctx.beginPath();
    points.forEach((p) => ctx.lineTo(...p));
    ctx.closePath();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = gold;
    ctx.fill();
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = gold;
    ctx.stroke();
  }
  let front = shape.map((p) => project(p, 0.09)),
    back = shape.map((p) => project(p, -0.09));
  front.forEach((p, i) => {
    let j = (i + 1) % 5;
    let a = front[j],
      b = back[i];
    if ((a[0] - p[0]) * (b[1] - p[1]) < (a[1] - p[1]) * (b[0] - p[0]))
      face([p, a, back[j], b], 0.18);
  });
  face(front, 0.082);
  for (let rect of [
    [-0.04, -0.7, 0.04, 0.26],
    [-0.3, 0.36, 0.3, 0.43],
  ]) {
    let [a, b, c, d] = rect;
    face(
      [
        [a, b],
        [c, b],
        [c, d],
        [a, d],
      ].map((p) => project(p, 0.1)),
      0.15,
    );
  }
  ctx.globalAlpha = 1;
}
draw(0);
function frame(t) {
  if (
    nav.hidden &&
    !dialog.open &&
    home.getBoundingClientRect().bottom > 0 &&
    !document.hidden
  ) {
    if (playing) {
      time += Math.min(t - last, 80);
      if (time >= 3000) show(1);
    }
    q("progress").value = time / 3000;
    if (!reduced && playing) draw(t);
  }
  last = t;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
