// 告知用スクショ: ヘッドレス Chrome を CDP で動かし、見出しの文字から要素を探して切り抜く
// 使い方: node scripts/shot.mjs <url> <出力.png> [見出しの文字|full] [幅] [クリックする文字]
import { spawn } from "child_process";
import { writeFileSync, mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

const [url, out, anchor = "full", widthArg = "1280", clickText] = process.argv.slice(2);
const width = parseInt(widthArg, 10);
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "shot-"))}`,
  "--no-first-run", "--hide-scrollbars", "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch { await sleep(200); }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const evalJs = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.result?.value;

await send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 2, mobile: width < 600 });
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
await send("Page.enable");
await send("Page.navigate", { url });
await sleep(9000); // データの読み込みを待つ

if (clickText) {
  await evalJs(`(() => { const b = [...document.querySelectorAll('button,a')].find(e => e.textContent.trim().startsWith(${JSON.stringify(clickText)})); b && b.click(); })()`);
  await sleep(6000);
}

let clip;
if (anchor === "full") {
  const h = await evalJs("document.documentElement.scrollHeight");
  clip = { x: 0, y: 0, width, height: Math.min(h, 4000), scale: 1 };
} else {
  // 見出しの文字を含む一番小さい要素から、枠(section / 角丸の箱)まで親をたどる
  clip = await evalJs(`(() => {
    const want = ${JSON.stringify(anchor)};
    const els = [...document.querySelectorAll('h1,h2,h3,h4,p,span,div,button')].filter(e => e.childElementCount <= 2 && e.textContent.trim().startsWith(want));
    if (!els.length) return null;
    let el = els[0];
    for (let i = 0; i < 6 && el.parentElement; i++) {
      const cs = getComputedStyle(el);
      if (el.tagName === 'SECTION' || (parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderRadius) > 0 && el.getBoundingClientRect().width > 300)) break;
      el = el.parentElement;
    }
    el.scrollIntoView({ block: 'start' });
    const r = el.getBoundingClientRect();
    const pad = 16;
    return { x: Math.max(0, r.left - pad), y: Math.max(0, r.top + window.scrollY - pad), width: Math.min(r.width + pad * 2, ${width}), height: r.height + pad * 2, scale: 1 };
  })()`);
  if (!clip) { console.error(`見つからない: ${anchor}`); chrome.kill(); process.exit(2); }
}
const shot = await send("Page.captureScreenshot", { format: "png", clip, captureBeyondViewport: true });
writeFileSync(out, Buffer.from(shot.result.data, "base64"));
console.log(`saved ${out} ${Math.round(clip.width)}x${Math.round(clip.height)}`);
ws.close(); chrome.kill(); process.exit(0);
