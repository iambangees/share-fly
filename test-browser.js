/* Share Fly browser test — serves site/ locally, blocks external requests.
   Run: node test-browser.js */
const http = require("http");
const fs = require("fs");
const path = require("path");
const puppeteer = require("/home/hatch/workspace/demo-video/node_modules/puppeteer");

const results = [];
function log(name, ok, extra) {
  results.push(ok);
  console.log((ok ? "PASS" : "FAIL") + " — " + name + (extra ? " :: " + extra : ""));
}
const MIME = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png",
  ".webmanifest": "application/manifest+json" };
const root = path.join(__dirname, "site");
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p === "/") p = "/index.html";
  const file = path.join(root, p);
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end("nf"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "text/plain" });
    res.end(buf);
  });
});

(async () => {
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const url = "http://127.0.0.1:" + server.address().port + "/";
  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", e => errors.push(String(e)));
  await page.setRequestInterception(true);
  page.on("request", req => {
    if (req.url().startsWith("http://127.0.0.1")) req.continue();
    else req.abort();
  });

  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(url, { waitUntil: "networkidle0" });

  log("title", (await page.title()).includes("Share Fly"));
  log("brand tile plane icon", await page.$$eval(".brand-tile svg.ic", e => e.length) === 1);
  log("tabs carry SVG icons",
    await page.$$eval(".tabs button svg.ic", e => e.length) === 2);
  log("card headings carry icon tiles",
    await page.$$eval(".card h2 .h-tile svg.ic", e => e.length) === 2);
  log("drop zone icon", await page.$$eval("#dropZone .drop-ic svg.ic", e => e.length) === 1);
  log("empty states carry icons",
    await page.$$eval(".empty svg.ic", e => e.length) >= 2);
  log("share buttons carry brand marks", await page.evaluate(() =>
    !!document.querySelector("#btnShareWhatsApp svg.ic") &&
    !!document.querySelector("#btnShareTelegram svg.ic")));
  log("footer sparkles + arrow icons",
    await page.$$eval(".bangees-more a svg.ic", e => e.length) === 2);
  log("15+ SVG icons rendered",
    await page.$$eval("svg.ic", e => e.length) >= 15);
  log("zero emoji in rendered page text", await page.evaluate(() => {
    const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
    return !EMOJI.test(document.body.innerText) &&
      !EMOJI.test(document.getElementById("recvCode").placeholder);
  }));
  log("status pill shows Not connected",
    (await page.$eval("#connStatusText", e => e.textContent)) === "Not connected");
  log("send code button disabled with no files",
    await page.$eval("#btnSendCode", e => e.disabled));
  log("no horizontal overflow desktop", await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1));
  await page.screenshot({ path: path.join(__dirname, "test-screenshot-desktop.png") });

  /* pick a file -> row with file-type icon, code button enables */
  const input = await page.$("#fileInput");
  await input.uploadFile(path.join(__dirname, "hello.txt"));
  await page.waitForFunction(() =>
    document.querySelectorAll("#sendList .file-row").length === 1);
  log("file row rendered with icon",
    await page.$$eval("#sendList .file-row .file-ic svg.ic", e => e.length) === 1);
  log("send total shown",
    (await page.$eval("#sendTotal", e => e.textContent)).includes("1 file"));
  log("send code button enabled after pick",
    await page.$eval("#btnSendCode", e => !e.disabled));
  await page.click("#btnClearFiles");
  log("clear empties list + disables code button", await page.evaluate(() =>
    document.querySelectorAll("#sendList .file-row").length === 0 &&
    document.getElementById("btnSendCode").disabled));

  /* receive tab */
  await page.click("#btnTabReceive");
  log("receive tab shows, send hides", await page.evaluate(() =>
    document.getElementById("tabReceive").style.display === "block" &&
    document.getElementById("tabSend").style.display === "none"));
  await page.click("#btnTabSend");

  /* mobile */
  await page.setViewport({ width: 360, height: 740 });
  await new Promise(r => setTimeout(r, 300));
  log("no horizontal overflow at 360px", await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1));
  log("tap targets >= 40px (tabs/buttons)", await page.evaluate(() =>
    [...document.querySelectorAll(".tabs button, #btnPick, #btnClearFiles")]
      .every(el => el.getBoundingClientRect().height >= 40)));
  await page.screenshot({ path: path.join(__dirname, "test-screenshot-mobile.png") });

  log("zero console/page errors", errors.length === 0, errors.join(" | "));

  await browser.close();
  server.close();
  const passed = results.filter(Boolean).length;
  console.log("\n" + passed + "/" + results.length + " browser tests passed");
  process.exit(passed === results.length ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
