/* Builds the site from js/data.js. Run after editing content:   node tools/build.mjs
   Writes: index.html, work/<slug>/index.html (one page per case study), case.html (forwards old links),
   404.html, sitemap.xml, site.webmanifest, and (via tools/images.py) WebP images, share images and icons.
   Needs Node 18+. Python with Pillow is needed only when pictures change; text edits build without it.
   GitHub also runs this after every push (.github/workflows/build.yml), so edits made on github.com work too. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE_URL = "https://abufocusdesign-cpu.github.io/portfolio/";
const BASE_PATH = new URL(SITE_URL).pathname; // "/portfolio/"

const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { const p = path.join(ROOT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const fail = msg => { console.error("\nBUILD STOPPED: " + msg + "\n"); process.exit(1); };

/* ---------- content ---------- */
const ctx = { window: {} };
vm.createContext(ctx);
try { vm.runInContext(read("js/data.js"), ctx, { filename: "js/data.js" }); }
catch (e) { const ln = (String(e.stack).match(/js\/data\.js:(\d+)/) || [])[1];
  fail(`js/data.js has a typing mistake${ln ? " on or just before line " + ln : ""} (often a missing comma or quote):\n  ` + e.message); }
const { SITE, PROJECTS, EARLIER, SCENES } = ctx.window;
const slugs = PROJECTS.map(p => p.slug);
slugs.forEach(s => { if (!/^[a-z0-9-]+$/.test(s)) fail(`slug "${s}" may only use lowercase letters, numbers and dashes`); });
if (new Set(slugs).size !== slugs.length) fail("two projects have the same slug");
const safeUrl = (u, where) => { if (u && !/^(https?:\/\/|mailto:|tel:)/i.test(u)) fail(`${where}: links must start with https://, mailto: or tel: (got "${u}")`); return u; };
EARLIER.forEach(e => safeUrl(e.url, `EARLIER "${e.name}"`));
PROJECTS.forEach(p => safeUrl(p.live, `project "${p.slug}" live link`));

/* ---------- images (Python + Pillow) ---------- */
const PIC = /\.(png|jpe?g)$/i;
const shotsOf = p => [p.cover, ...p.chapters.flatMap(c => [c.img, c.img2])].filter(Boolean);
const job = {
  images: [...new Set(PROJECTS.flatMap(shotsOf))],
  covers: Object.fromEntries(PROJECTS.map(p => [p.cover, (SCENES[p.slug] || {}).device || "laptop"])),
  og: [
    { slug: "home", brand: "Portfolio", title: SITE.name, sub: `${SITE.role}. Interfaces for government, education and SaaS. ${SITE.location}.`, face: "assets/img/face.jpg", url: SITE_URL.replace(/^https:\/\//, "") },
    ...PROJECTS.map(p => ({ slug: p.slug, brand: `${SITE.name} · Case study`, kicker: `${p.sector} · ${p.year}`, title: p.name, sub: p.headline, img: p.cover, device: (SCENES[p.slug] || {}).device || "laptop", url: (SITE_URL + "work/" + p.slug + "/").replace(/^https:\/\//, "") }))
  ]
};
const jobFile = path.join(ROOT, "tools", ".image-job.json");
fs.writeFileSync(jobFile, JSON.stringify(job, null, 1));
const pythons = process.platform === "win32" ? [["python"], ["py", "-3"], ["python3"]] : [["python3"], ["python"]];
let ran = null;
for (const [cmd, ...pre] of pythons) {
  const probe = spawnSync(cmd, [...pre, "-c", "import PIL"], { stdio: "ignore" });
  if (probe.status === 0) { ran = spawnSync(cmd, [...pre, path.join(ROOT, "tools", "images.py"), jobFile], { stdio: "inherit" }); break; }
}
if (ran && ran.status !== 0) fail("the image step failed (see the message above).");
const IMG = JSON.parse(read("tools/image-sizes.json"));
const outName = (src, suffix) => src.replace(PIC, suffix);
if (!ran) { /* no Python: allowed only if every picture would come out exactly as it already is */
  const sorted = v => Array.isArray(v) ? v.map(sorted) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sorted(v[k])])) : v;
  const same = (a, b) => JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));
  const before = fs.existsSync(path.join(ROOT, "tools/image-inputs.json")) ? JSON.parse(read("tools/image-inputs.json")) : { files: {}, covers: {}, og: {} };
  const changed = [];
  for (const f of new Set([...job.images, ...job.og.flatMap(o => [o.img, o.face]).filter(Boolean)])) {
    const p = path.join(ROOT, f);
    if (!fs.existsSync(p)) fail(`missing image named in js/data.js: ${f}`);
    if (before.files[f] !== crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex")) changed.push(f + " (new or replaced)");
  }
  if (!same(before.covers, job.covers)) changed.push("a cover or its device (phone/laptop)");
  for (const o of job.og) if (!same(before.og[o.slug], o)) changed.push(`share image text for ${o.slug}`);
  if (changed.length) fail("these pictures need redrawing, which needs Python with Pillow (pip install pillow),\n  or push to GitHub and it builds them for you:\n  " + changed.join("\n  "));
  console.log("Python with Pillow not found; no pictures needed redrawing.");
}

/* ---------- helpers ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const size = p => { const d = IMG[p]; if (!d) fail("missing image " + p + " (is the original in assets/img, and named in js/data.js?)"); return d; };
const NUM = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const countWord = n => { const w = NUM[n] || String(n); return w[0].toUpperCase() + w.slice(1); };
function img(src, { root = "", alt = "", lazy = true, sizes = "100vw", zoom = false, priority = false } = {}) {
  const w = outName(src, ".webp"), [W, H] = size(w), small = outName(src, "-800.webp");
  const srcset = IMG[small] && IMG[small][0] < W ? ` srcset="${root}${small} 800w, ${root}${w} ${W}w" sizes="${sizes}"` : "";
  const z = zoom ? ` data-zoom data-full="${root}${w}" tabindex="0" role="button" aria-label="${esc("Enlarge image: " + alt)}"` : "";
  return `<img src="${root}${w}"${srcset} width="${W}" height="${H}" alt="${esc(alt)}"${lazy ? ' loading="lazy"' : ""} decoding="async"${priority ? ' fetchpriority="high"' : ""}${z}>`;
}
/* css/js links carry a fingerprint of their contents, so browsers fetch fresh files only when they change */
const fp = f => crypto.createHash("sha256").update(read(f).replace(/\r\n/g, "\n")).digest("hex").slice(0, 8); /* same on Windows and Linux */
const V = { css: fp("css/style.css"), main: fp("js/main.js"), data: fp("js/data.js") };
const GENERATED = "Generated by tools/build.mjs from js/data.js. Edit js/data.js, not this file.";
const year = new Date().getFullYear(); /* main.js also updates the year in the browser */
const ldjson = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
const PERSON = { "@type": "Person", name: SITE.name, jobTitle: SITE.role, url: SITE_URL, email: SITE.email, telephone: SITE.phone,
  address: { "@type": "PostalAddress", addressRegion: "Delta", addressCountry: "NG" } };

function head({ title, desc, url, og, root, type = "website", ld, index = true }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${index ? `<link rel="canonical" href="${url}">` : `<meta name="robots" content="noindex">`}
<meta name="theme-color" content="#0D0E12">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE_URL}${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE_URL}${og}">
<link rel="icon" href="${root}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${root}assets/icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${root}assets/icons/apple-touch-icon.png">
<link rel="manifest" href="${root}site.webmanifest">
<link rel="preload" href="${root}assets/fonts/geist-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}assets/fonts/geist-mono-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}css/style.css?v=${V.css}">
<script>try{if(localStorage.getItem("theme")==="light")document.documentElement.setAttribute("data-theme","light")}catch(e){}</script>
${ldjson(ld)}`;
}

function sidebar(root, home) {
  const b = home ? "" : root + "index.html", N = home ? "h1" : "p";
  return `
      <div class="top">
        <div class="office mono">Office of</div>
        <${N} class="nm">${esc(SITE.name)}</${N}>
        <p class="role">${esc(SITE.role)}. Interfaces for government, education and SaaS.</p>
        <div class="loc mono">◉ ${esc(SITE.location)}</div>
      </div>
      <div class="worked mono">Worked with
        <ul><li>Delta State Gov.</li><li>Schoolville</li><li>Delta Tech Week</li><li>DESSAA</li></ul>
      </div>
      <nav aria-label="Main">
        <a href="${b}#work"><span class="mono">01</span><span class="mono" style="opacity:1">/ Work</span></a>
        <a href="${b}#earlier"><span class="mono">02</span><span class="mono" style="opacity:1">/ Earlier</span></a>
        <a href="${b}#about"><span class="mono">03</span><span class="mono" style="opacity:1">/ About</span></a>
        <a href="${b}#contact"><span class="mono">04</span><span class="mono" style="opacity:1">/ Contact</span></a>
      </nav>
      <div class="foot">
        <a class="btn" style="flex:1;justify-content:center" href="mailto:${esc(SITE.email)}">Get in touch</a>
        <button class="tog" id="tog" type="button" aria-label="Switch to light mode">☀</button>
      </div>`;
}

/* ---------- home ---------- */
function coverScene(p, i) {
  /* size hints match how big the tilted device really is: laptop about 82% of the card on phones (at most 360px on tablets) and 540px on desktop,
     phone about 95px on phones and 140px on desktop */
  const s = SCENES[p.slug], cv = outName(p.cover, "-cover.webp"), [W, H] = size(cv);
  const small = [[outName(p.cover, "-cover-480.webp"), "(max-width:980px) min(82vw, 360px), 540px"], [outName(p.cover, "-cover-260.webp"), "(max-width:980px) 95px, 140px"]]
    .find(([f]) => IMG[f] && IMG[f][0] < W);
  const srcset = small ? ` srcset="${small[0]} ${size(small[0])[0]}w, ${cv} ${W}w" sizes="${small[1]}"` : "";
  const im = `<img src="${cv}"${srcset} width="${W}" height="${H}" alt="${esc(p.name)} screens" loading="${i < 2 ? "eager" : "lazy"}" decoding="async">`;
  if (!s) return `<div class="cover">${im}</div>`;
  const dev = s.device === "phone"
    ? `<div class="dev phone"><div class="scr">${im}</div><i class="notch"></i></div>`
    : `<div class="dev laptop"><div class="lid"><div class="scr">${im}</div></div><i class="base"></i></div>`;
  return `<div class="cover scene is-${esc(s.device)}${s.flip ? " flip" : ""}" style="--bg:${esc(s.bg)};--a:${esc(s.a)};--b:${esc(s.b)};--t:${esc(s.t)};--cy:${esc(s.cy)}">
        <div class="orbs back"><i class="orb s1"></i><i class="orb s2"></i><i class="cyl c1"></i></div><i class="floor"></i>${dev}<div class="orbs front"><i class="orb s3"></i><i class="orb s4"></i><i class="cyl c2"></i></div></div>`;
}
const work = PROJECTS.map((p, i) => `
    <a class="card rv" href="work/${p.slug}/">
      ${coverScene(p, i)}
      <div class="meta">
        <div><div class="yr mono"><span>${esc(p.sector)}</span><span>${esc(p.year)}</span></div>
          <h3 style="margin-top:18px">${esc(p.name)}</h3>
          <p class="sub">${esc(p.headline)}</p>
          <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div></div>
        <span class="mono">Read case study →</span>
      </div>
    </a>`).join("");
const earlier = EARLIER.map(e => {
  const inner = `<span class="n">${esc(e.name)}</span><span class="l">${esc(e.line)}</span><span class="y mono">${esc(e.year)}</span><span class="arrow">${e.url ? "↗" : ""}</span>`;
  return e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<div class="row">${inner}</div>`;
}).join("");
const fill = (tpl, map) => tpl.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in map)) fail("template has no value for " + m); return map[k]; });

const homeDesc = `${SITE.role} in ${SITE.location}. Case studies in government, education and SaaS: ${PROJECTS.map(p => p.name).join(", ")}.`;
write("index.html", fill(read("tools/templates/index.html"), {
  HEAD: head({ title: `${SITE.name}, ${SITE.role}`, desc: homeDesc, url: SITE_URL, og: "assets/og/home.jpg", root: "",
    ld: { "@context": "https://schema.org", "@graph": [{ ...PERSON, "@id": SITE_URL + "#me", image: SITE_URL + "assets/og/home.jpg" },
      { "@type": "WebSite", name: SITE.name, url: SITE_URL, author: { "@id": SITE_URL + "#me" } }] } }),
  SIDE: sidebar("", true), STATEMENT: esc(SITE.statement), WORK: work, EARLIER: earlier, COUNT: countWord(PROJECTS.length),
  ABOUT: SITE.about.map(t => `<p>${esc(t)}</p>`).join("") + `<p class="mono" style="color:var(--muted)">${esc(SITE.education)}</p>`,
  SKILLS: SITE.skills.map(s => `<div><dt class="mono">${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join(""),
  EMAIL: esc(SITE.email), PHONE: esc(SITE.phone), PHONESHOW: esc(SITE.phoneShow), YEAR: year, NAME: esc(SITE.name),
  VDATA: V.data, VMAIN: V.main
}));

/* ---------- case studies ---------- */
const R = "../../";
function fig(p, src, mode, cap) {
  const alt = p.name + ": " + (cap || "screen");
  const sizes = mode === "phone" ? "300px" : "(max-width:980px) 100vw, 820px";
  const scroll = mode === "tall" ? ` tabindex="0" role="region" aria-label="${esc((cap || p.name) + ", scrollable")}"` : "";
  return `<figure><div class="frame ${mode}"${scroll}>${img(src, { root: R, alt, sizes, zoom: true })}</div><figcaption class="mono">${esc(cap || "")}</figcaption></figure>`;
}
const shots = (p, c) => {
  const a = fig(p, c.img, c.mode, c.cap);
  if (!c.img2) return a;
  return `<div class="pair ${c.mode2 === "phone" ? "has-phone" : ""}">${a}${fig(p, c.img2, c.mode2 || "desk", c.cap2)}</div>`;
};
PROJECTS.forEach((p, i) => {
  const nx = PROJECTS[(i + 1) % PROJECTS.length], url = `${SITE_URL}work/${p.slug}/`;
  const body = `
    <a class="back mono" href="${R}index.html#work">← Back to work</a>
    <div class="mono" style="color:var(--muted)">${esc(p.sector)} · ${esc(p.year)}</div>
    <h1>${esc(p.headline)}</h1>
    <p class="lead">${esc(p.summary)}</p>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    ${p.live ? `<p style="margin-top:24px"><a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">View live site ↗</a></p>` : ""}
    <div class="hero-img">${img(p.cover, { root: R, alt: p.name + " overview", lazy: false, priority: true, sizes: "(max-width:980px) 100vw, 1036px", zoom: true })}</div>
    <dl class="facts">${p.facts.map(f => `<div><dt class="mono">${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join("")}</dl>

    <section class="cs rv"><div class="k mono">The problem</div><div><h2>${esc(p.problem.h)}</h2>${p.problem.p.map(t => `<p>${esc(t)}</p>`).join("")}</div></section>
    <section class="cs rv"><div class="k mono">What I did</div><div><h2>${esc(p.did.h)}</h2>${p.did.p.map(t => `<p>${esc(t)}</p>`).join("")}
      <div class="stats">${p.stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div></div></section>
    ${p.chapters.map((c, n) => `<section class="cs rv"><div class="k mono">${String(n + 1).padStart(2, "0")} · Design</div><div><h2>${esc(c.h)}</h2>${c.p.map(t => `<p>${esc(t)}</p>`).join("")}<div class="shot">${shots(p, c)}</div></div></section>`).join("\n    ")}
    <section class="cs rv"><div class="k mono">Why it matters to me</div><div><h2>${esc(p.why)}</h2></div></section>
    <a class="next rv" href="${R}work/${nx.slug}/"><div><div class="mono" style="color:var(--muted)">Next case study</div><h3>${esc(nx.name)}</h3><p style="color:var(--muted)">${esc(nx.headline)}</p></div><span class="btn">Read →</span></a>`;
  write(`work/${p.slug}/index.html`, `<!DOCTYPE html>
<!-- ${GENERATED} -->
<html lang="en" data-theme="dark">
<head>
${head({ title: `${p.name}: ${p.headline} | ${SITE.name}`, desc: p.summary, url, og: `assets/og/${p.slug}.jpg`, root: R, type: "article",
  ld: { "@context": "https://schema.org", "@type": "CreativeWork", name: p.name, headline: p.headline, description: p.summary, url,
    dateCreated: String(p.year), genre: p.sector, keywords: p.tags.join(", "), image: `${SITE_URL}assets/og/${p.slug}.jpg`, author: PERSON } })}
</head>
<body data-page="case">
<a class="skip" href="#main">Skip to content</a>
<button class="menu" id="menu" aria-label="Open menu" aria-expanded="false" aria-controls="side">☰</button>
<aside class="side" id="side">${sidebar(R, false)}</aside>
<main id="main">
  <article class="case" id="case">${body}
  </article>
  <footer class="mono"><span id="copy">© ${year} ${esc(SITE.name)}</span><span>Delta, Nigeria</span></footer>
</main>
<div class="lb" id="lb" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Enlarged screenshot"><button class="lbx" type="button" aria-label="Close">×</button><img alt=""></div>
<script src="${R}js/main.js?v=${V.main}" defer></script>
</body>
</html>
`);
});
/* pages of projects that were removed or renamed (only folders this build made; anything else is left alone) */
for (const d of fs.existsSync(path.join(ROOT, "work")) ? fs.readdirSync(path.join(ROOT, "work")) : []) {
  const pg = path.join(ROOT, "work", d, "index.html");
  if (slugs.includes(d) || !fs.existsSync(pg) || !fs.readFileSync(pg, "utf8").includes(GENERATED)) continue;
  if (fs.readdirSync(path.join(ROOT, "work", d)).length === 1) { fs.rmSync(path.join(ROOT, "work", d), { recursive: true, force: true }); console.log("removed old page work/" + d + "/"); }
  else { fs.rmSync(pg); console.log("removed old page work/" + d + "/index.html (other files in that folder kept)"); }
}

/* ---------- old links (case.html?p=...) keep working ---------- */
write("case.html", `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Case study | ${esc(SITE.name)}</title>
<meta name="robots" content="noindex">
<script>(function(){var s=new URLSearchParams(location.search).get("p"),ok=${JSON.stringify(slugs)};location.replace(ok.indexOf(s)>-1?"work/"+s+"/"+location.hash:"index.html#work")})();</script>
<noscript><meta http-equiv="refresh" content="0;url=index.html#work"></noscript>
</head>
<body><p><a href="index.html#work">Go to the case studies</a></p></body>
</html>
`);

/* ---------- 404 (GitHub Pages serves it for any missing address, so links are absolute) ---------- */
write("404.html", `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
${head({ title: `Page not found | ${SITE.name}`, desc: "This page does not exist. See the case studies instead.", url: SITE_URL, og: "assets/og/home.jpg", root: BASE_PATH, index: false, ld: { "@context": "https://schema.org", "@type": "WebPage", name: "Page not found" } })}
</head>
<body class="bare" data-page="404">
<main id="main">
  <article class="case">
    <div class="mono" style="color:var(--muted)">Error 404</div>
    <h1>This page does not exist</h1>
    <p class="lead">The link may be old or mistyped. Here is where to go instead:</p>
    <div class="cta"><div class="row" style="margin-top:28px">
      <a class="btn" href="${BASE_PATH}#work">See the work</a>
      <a class="btn ghost" href="${BASE_PATH}">Home</a>
      <a class="btn ghost" href="mailto:${esc(SITE.email)}">Email me</a>
    </div></div>
    <ul class="list" style="margin-top:48px;list-style:none">${PROJECTS.map(p => `<li><a href="${BASE_PATH}work/${p.slug}/"><span class="n">${esc(p.name)}</span><span class="l">${esc(p.headline)}</span><span class="y mono">${esc(p.year)}</span><span class="arrow">→</span></a></li>`).join("")}</ul>
  </article>
</main>
</body>
</html>
`);

/* ---------- sitemap and manifest (no dates, so a rebuild with no changes changes nothing) ---------- */
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[SITE_URL, ...slugs.map(s => `${SITE_URL}work/${s}/`)].map(u => `  <url><loc>${u}</loc></url>`).join("\n")}
</urlset>
`);
write("site.webmanifest", JSON.stringify({ name: SITE.name, short_name: SITE.short || SITE.name, start_url: BASE_PATH, scope: BASE_PATH, display: "browser",
  background_color: "#0D0E12", theme_color: "#0D0E12",
  icons: [{ src: "assets/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }, { src: "assets/icons/icon-512.png", sizes: "512x512", type: "image/png" }] }, null, 2) + "\n");

/* ---------- check every local link: pages, 404, stylesheet, and paths the clone builds in js ---------- */
const pages = ["index.html", "case.html", "404.html", ...slugs.map(s => `work/${s}/index.html`)];
const exists = t => fs.existsSync(t) && (fs.statSync(t).isFile() || fs.existsSync(path.join(t, "index.html")));
const bad = [];
const check = (from, u, dir) => {
  if (!u || /^(https?:|mailto:|tel:|#|data:|javascript:)/.test(u)) return;
  u = decodeURI(u.split("#")[0].split("?")[0]);
  if (!u) return;
  const target = u.startsWith(BASE_PATH) ? path.join(ROOT, u.slice(BASE_PATH.length)) : u.startsWith("/") ? null : path.join(dir, u);
  if (!target || !exists(target)) bad.push(`${from}: ${u}`);
};
for (const pg of pages) {
  const html = read(pg), dir = path.dirname(path.join(ROOT, pg));
  for (const m of html.matchAll(/(?:href|src|srcset|data-full)="([^"]+)"/g)) m[1].split(",").forEach(x => check(pg, x.trim().split(/\s+/)[0], dir));
}
for (const m of read("css/style.css").matchAll(/url\(([^)]+)\)/g)) check("css/style.css", m[1].replace(/["']/g, ""), path.join(ROOT, "css"));
PROJECTS.forEach(p => { check("clone card (js/main.js)", outName(p.cover, "-cover.webp"), ROOT); check("clone card (js/main.js)", `work/${p.slug}/`, ROOT); });
check("js/main.js", "assets/audio/manifest.json", ROOT);
if (bad.length) fail(bad.length + " broken link(s):\n  " + bad.join("\n  "));
console.log(`built ${pages.length} pages, sitemap and manifest; all local links resolve.`);
