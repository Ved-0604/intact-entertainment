(() => {
  const q = (s) => document.querySelector(s),
    photos = document.querySelectorAll(".stage img"),
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dialog = q("dialog");
  q("#details").onclick = () => {
    const { name, instagram: url } = artists[index];
    q("#act").textContent = name.replace("|", " ");
    q("#social").replaceChildren();
    const ig = document.createElement("a");
    ig.href = url;
    ig.textContent = "Instagram ↗";
    q("#social").append(ig);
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
    start;
  const pause = q("#pause"),
    menu = q("#menu"),
    nav = q("nav"),
    home = q("#home");
  function show(delta) {
    index = (index + delta + artists.length) % artists.length;
    photos.forEach((el, j) => el.classList.toggle("on", j === index));
    const { name, quote: line, author: writer, work: book } = artists[index];
    const parts = name.split("|");
    q("h1").innerHTML =
      parts.length === 1 ? name : parts[0] + "<br><em>" + parts[1] + "</em>";
    q("blockquote").textContent = "“" + line.replace(/[,;—]$/, "") + "”";
    q("cite").textContent = writer + " · " + book;
    home.dataset.slide = index;
    q("output").textContent = String(index + 1).padStart(2, "0");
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
  q("#slide-total").textContent = String(artists.length).padStart(2, "0");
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
  const draw = createCrest(home, reduced);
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
})();
