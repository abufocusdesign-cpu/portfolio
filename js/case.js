(function () {
  /* One template for every case study. Content comes from js/data.js. */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = new URLSearchParams(location.search).get("p");
  const i = PROJECTS.findIndex(p => p.slug === slug);
  const el = document.getElementById("case");
  document.getElementById("copy").textContent = "© " + new Date().getFullYear() + " " + SITE.name;
  if (i < 0) { el.innerHTML = `<a class="back mono" href="index.html#work">← Back to work</a><h1>Project not found</h1>`; return; }
  const p = PROJECTS[i], nx = PROJECTS[(i + 1) % PROJECTS.length];
  document.title = p.name + " | " + SITE.name;

  const fig = (src, mode, cap, alt) => `<figure><div class="frame ${mode}"><img src="${src}" alt="${esc(alt)}" loading="lazy" data-zoom></div><figcaption class="mono">${esc(cap || "")}</figcaption></figure>`;
  const shots = c => {
    let h = fig(c.img, c.mode, c.cap, p.name + ": " + (c.cap || ""));
    if (c.img2) {
      const m2 = c.mode2 || "desk";
      const pair = fig(c.img2, m2, c.cap2, p.name + ": " + (c.cap2 || ""));
      return `<div class="pair ${c.mode2 === "phone" ? "has-phone" : ""}">${h}${pair}</div>`;
    }
    return h;
  };

  el.innerHTML = `
    <a class="back mono" href="index.html#work">← Back to work</a>
    <div class="mono" style="color:var(--muted)">${esc(p.sector)} · ${p.year}</div>
    <h1>${esc(p.headline)}</h1>
    <p class="lead">${esc(p.summary)}</p>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    ${p.live ? `<p style="margin-top:24px"><a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">View live site ↗</a></p>` : ""}
    <div class="hero-img rv"><img src="${p.cover}" alt="${esc(p.name)} overview" data-zoom></div>
    <dl class="facts">${p.facts.map(f => `<div><dt class="mono">${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join("")}</dl>

    <section class="cs rv"><div class="k mono">The problem</div><div><h2>${esc(p.problem.h)}</h2>${p.problem.p.map(t => `<p>${esc(t)}</p>`).join("")}</div></section>
    <section class="cs rv"><div class="k mono">What I did</div><div><h2>${esc(p.did.h)}</h2>${p.did.p.map(t => `<p>${esc(t)}</p>`).join("")}
      <div class="stats">${p.stats.map(s => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div></div></section>
    ${p.chapters.map((c, n) => `<section class="cs rv"><div class="k mono">${String(n + 1).padStart(2, "0")} · Design</div><div><h2>${esc(c.h)}</h2>${c.p.map(t => `<p>${esc(t)}</p>`).join("")}<div class="shot">${shots(c)}</div></div></section>`).join("")}
    <section class="cs rv"><div class="k mono">Why it matters to me</div><div><h2>${esc(p.why)}</h2></div></section>
    <a class="next rv" href="case.html?p=${nx.slug}"><div><div class="mono" style="color:var(--muted)">Next case study</div><h3>${esc(nx.name)}</h3><p style="color:var(--muted)">${esc(nx.headline)}</p></div><span class="btn">Read →</span></a>`;
  window.observeReveal(el);

  /* click an image to view it large */
  const lb = document.getElementById("lb"), lbi = lb.querySelector("img");
  el.addEventListener("click", e => { const im = e.target.closest("[data-zoom]"); if (im) { lbi.src = im.src; lbi.alt = im.alt; lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); } });
  lb.addEventListener("click", () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); });
  addEventListener("keydown", e => { if (e.key === "Escape") lb.click(); });
})();
