/* Share Fly unit tests — pure helpers + icon registry. Run: node test-unit.js */
const fs = require("fs");
const path = require("path");
const H = require("./site/app.js");
const I = require("./site/icons.js");

let pass = 0, fail = 0;
function ok(name, cond) {
  if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); }
}
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;

/* helpers */
ok("makeCode length 6", H.makeCode(() => 0).length === 6);
ok("makeCode alphabet only", /^[A-HJ-KM-NP-Z2-9]{6}$/.test(H.makeCode()));
ok("peerIdFor", H.peerIdFor("ABC123") === "sharefly-abc123");
ok("codeFromPeerId roundtrip", H.codeFromPeerId(H.peerIdFor("XYZ789")) === "XYZ789");
ok("receiveUrl", H.receiveUrl("https://x.io", "/share-fly/", "ABC123") ===
  "https://x.io/share-fly/?code=ABC123");
ok("chunkRanges covers size", (() => {
  const r = H.chunkRanges(40000, 16384);
  return r.length === 3 && r[0][0] === 0 && r[2][1] === 40000;
})());
ok("chunkRanges empty file", H.chunkRanges(0).length === 0);
ok("fmtBytes B/KB/MB/GB",
  H.fmtBytes(512) === "512 B" && H.fmtBytes(2048) === "2.0 KB" &&
  H.fmtBytes(5 * 1024 * 1024) === "5.0 MB" &&
  H.fmtBytes(2 * 1024 * 1024 * 1024) === "2.00 GB");
ok("concatChunks", (() => {
  const out = H.concatChunks([new Uint8Array([1, 2]).buffer, new Uint8Array([3]).buffer]);
  return out.length === 3 && out[2] === 3;
})());
ok("parseCodeFromSearch", H.parseCodeFromSearch("?code=abc123") === "ABC123");
ok("parseCodeFromSearch rejects short", H.parseCodeFromSearch("?code=ab") === "");
ok("parseCodeFromSearch none", H.parseCodeFromSearch("") === "");

/* icon registry (custom SVG system, zero emoji) */
const REQUIRED = ["plane", "sendTray", "receiveTray", "folder", "trash", "key",
  "qr", "copy", "link", "refresh", "check", "checkCircle", "download",
  "file", "image", "video", "music", "archive", "shield", "wifi", "x",
  "sparkles", "arrowRight", "whatsapp", "telegram"];
ok("registry has 25+ icons", Object.keys(I.ICONS).length >= 25);
ok("all required icons present", REQUIRED.every(n => !!I.ICONS[n]));
ok("brand marks present", !!I.ICONS.whatsapp && !!I.ICONS.telegram);
ok("no emoji anywhere in icon registry markup",
  Object.values(I.ICONS).every(v => !EMOJI.test(v)));
ok("icon() renders svg with size",
  I.icon("plane", 30).includes("<svg") && I.icon("plane", 30).includes('width="30"'));
ok("icon() falls back for unknown name", I.icon("nope", 20).includes("<svg"));

/* every data-icon / icon() name used in the page is registered */
const html = fs.readFileSync(path.join(__dirname, "site/index.html"), "utf8");
const app = fs.readFileSync(path.join(__dirname, "site/app.js"), "utf8");
const used = new Set();
for (const m of html.matchAll(/data-icon="([^"]+)"/g)) used.add(m[1]);
for (const m of app.matchAll(/icon\("([^"]+)"/g)) used.add(m[1]);
ok("every used icon is registered (" + used.size + " used)",
  [...used].every(n => !!I.ICONS[n]));
ok("no emoji in index.html", !EMOJI.test(html));
ok("no emoji in app.js", !EMOJI.test(app));
ok("icons.js loaded before app.js",
  html.indexOf("icons.js") > -1 && html.indexOf("icons.js") < html.indexOf("app.js"));
ok("SW caches icons.js at v7", (() => {
  const sw = fs.readFileSync(path.join(__dirname, "site/sw.js"), "utf8");
  return sw.includes("share-fly-pwa-v7") && sw.includes("./icons.js");
})());

console.log("\n" + pass + "/" + (pass + fail) + " unit tests passed");
process.exit(fail ? 1 : 0);
