import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { Script } from "node:vm";

const root = new URL("../intact_main_website/", import.meta.url);
const read = (name) => readFileSync(new URL(name, root), "utf8");
const html = read("index.html");
const scripts = [];
function check(path, base = root) {
  const url = new URL(path, base);
  assert(url.href.startsWith(root.href), path);
  assert(statSync(url).isFile(), path);
  if (path.endsWith(".css")) {
    for (const [, asset] of readFileSync(url, "utf8").matchAll(
      /url\(["']?([^"')]+)["']?\)/g,
    )) {
      check(asset, url);
    }
  }
  if (path.endsWith(".js")) scripts.push(read(path));
}
for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (path.startsWith("#"))
    assert(html.includes('id="' + path.slice(1) + '"'), path);
  else if (!/^[a-z]+:/i.test(path)) check(path);
}
new Script(scripts.join("\n"));
const names = new Script(
  read("assets/js/artists.js") +
    "\nartists.map(a => a.name.replace('|', ' ').trim())",
).runInNewContext();
const photos = [
  ...html.matchAll(/<img\s+[^>]*images\/artists\/[^>]*alt="([^"]+)"/g),
];
assert(names.length > 0);
assert.deepEqual(
  photos.map((m) => m[1]),
  Array.from(names),
);
assert(html.includes('id="visitor-count"'));
console.log(
  "Local links, assets, JavaScript and " +
    names.length +
    " artist portraits checked.",
);
