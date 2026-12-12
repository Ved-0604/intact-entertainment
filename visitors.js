(async function visitors() {
  const label = document.querySelector("#visitor-count");
  if (location.protocol !== "https:") {
    label.textContent = "Offline";
    return;
  }
  const key = "intact-67b931fbe51a/visitors";
  async function update() {
    let store;
    try {
      store = localStorage;
      store.getItem(key);
    } catch {
      store = sessionStorage;
    }
    const seen = store.getItem(key);
    if (seen) label.textContent = Number(seen).toLocaleString("en-US");
    const res = await fetch(
      "https://abacus.jasoncameron.dev/" + (seen ? "get" : "hit") + "/" + key,
      {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!res.ok) throw Error();
    const { value } = await res.json();
    if (!Number.isSafeInteger(value) || value < 0) throw Error();
    label.textContent = value.toLocaleString("en-US");
    store.setItem(key, String(value));
  }
  try {
    if (navigator.locks) await navigator.locks.request(key, update);
    else await update();
  } catch {
    if (label.textContent === "…") label.textContent = "Unavailable";
    else label.title = "Last known total";
  }
})();

;(() => {
  const counter = document.querySelector("#home .visitors");
  const header = document.querySelector("#home header");

  function positionCounter() {
    const floating = window.scrollY > 48;
    if (floating === (counter.parentNode === document.body)) return;

    if (floating) document.body.append(counter);
    else header.after(counter);
  }

  window.addEventListener("scroll", positionCounter, { passive: true });
  window.addEventListener("pageshow", positionCounter);
  positionCounter();
})();
