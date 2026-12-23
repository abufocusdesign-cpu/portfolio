(function () {
  const S = window.SITE || {}, root = document.documentElement;

  /* ---------- theme (dark default, remembers choice) ---------- */
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  const pref = saved === "light" ? "light" : "dark";
  root.setAttribute("data-theme", pref);
  const isDark = () => root.getAttribute("data-theme") === "dark";
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("theme", t); } catch (e) {}
    const b = document.getElementById("tog");
    if (b) { b.textContent = t === "dark" ? "☀" : "☾"; b.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode"); }
  }

  /* ---------- sidebar (written into every page by tools/build.mjs) ---------- */
  const side = document.getElementById("side");
  if (side) {
    const tg = document.getElementById("tog");
    if (tg) tg.addEventListener("click", () => { setTheme(isDark() ? "light" : "dark"); });
    setTheme(pref);
    const mb = document.getElementById("menu");
    if (mb) {
      const setOpen = on => { side.classList.toggle("open", on); mb.setAttribute("aria-expanded", on ? "true" : "false"); mb.setAttribute("aria-label", on ? "Close menu" : "Open menu"); };
      mb.addEventListener("click", () => { const on = !side.classList.contains("open"); setOpen(on); if (on) { const f = side.querySelector("a,button"); if (f) f.focus(); } });
      side.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
      addEventListener("keydown", e => { if (e.key === "Escape" && side.classList.contains("open")) { setOpen(false); mb.focus(); } });
    }
  }

  /* ---------- screenshot viewer (case studies): click, Enter or Space opens; Escape, click or × closes ---------- */
  const lb = document.getElementById("lb");
  if (lb) {
    const lbi = lb.querySelector("img"), lbx = lb.querySelector(".lbx");
    let opener = null;
    const behind = [document.querySelector("main"), side, document.getElementById("menu")].filter(Boolean);
    const openLb = im => { opener = im; lbi.src = im.dataset.full || im.currentSrc || im.src; lbi.alt = im.alt; lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); behind.forEach(el => el.inert = true); if (lbx) lbx.focus(); };
    const closeLb = () => { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); behind.forEach(el => el.inert = false); if (opener) opener.focus(); };
    document.addEventListener("click", e => { const im = e.target.closest("[data-zoom]"); if (im) openLb(im); });
    document.addEventListener("keydown", e => {
      const im = e.target.closest && e.target.closest("[data-zoom]");
      if (im && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLb(im); }
      if (e.key === "Escape") closeLb();
      if (e.key === "Tab" && lb.classList.contains("open")) { e.preventDefault(); lbx.focus(); } /* the close button is the only control in the viewer */
    });
    lb.addEventListener("click", closeLb);
  }

  /* ---------- footer year stays current without a rebuild ---------- */
  const cp = document.getElementById("copy");
  if (cp) cp.textContent = cp.textContent.replace(/\b(19|20)\d\d\b/, String(new Date().getFullYear()));

  /* ---------- scroll reveal ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 }) : null;
  window.observeReveal = (scope) => (scope || document).querySelectorAll(".rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));
  window.observeReveal();

  /* ---------- liquid hero (WebGL; falls back to plain background) ---------- */
  /* It starts after the page has loaded and the browser is idle (compiling the shader blocks a phone
     for about a second), then fades in. Until then the plain background, the same colour, shows. */
  const cv = document.getElementById("liquid");
  const initLiquid = () => {
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (gl) {
      const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
      const fs = `precision highp float;
uniform vec2 r;uniform float t;uniform float dark;uniform vec2 m;uniform float ty;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;vec2 p=uv;p.x*=r.x/r.y;
 vec2 q=vec2(fbm(p*1.4+t*.05),fbm(p*1.4+vec2(5.2,1.3)-t*.04));
 float top=.90; float span=top-ty; float base=ty+span*.58; float dev=clamp(span*.58-.13,.02,.2); /* how far the wave may swing without reaching the text */
 float wx=r.x<r.y?uv.x*1.7:p.x; /* phone: squeeze a full wave into the narrow screen so it bends instead of looking straight (desktop unchanged) */
 float y=base+dev*(.62*sin(wx*1.7+t*.3+q.x*2.)+.28*sin(wx*3.9-t*.22+q.y*2.)+.20*(q.y-.5));
 float d=abs(uv.y-y);
 float rib=smoothstep(r.x<r.y?.06:.075,0.,d)*(.5+.5*fbm(p*4.+q*2.+t*.1));
 float core=smoothstep(.018,0.,d)*.6;
 float rib2=0.;
 float md=distance(uv*vec2(r.x/r.y,1.),m*vec2(r.x/r.y,1.));
 float glow=smoothstep(.28,0.,md)*.18;
 float keep=smoothstep(ty+.03,ty+.12,uv.y); /* never draw over the text */
 float lum=clamp(rib*.9+core+rib2+glow*keep,0.,1.)*keep*mix(.5,1.,dark);
 vec3 bg=mix(vec3(.957,.961,.969),vec3(.051,.055,.071),dark);
 vec3 ink=mix(vec3(.50,.56,.72),vec3(.86,.88,.93),dark);
 /* distant moon: up in the clear area, behind the ribbon */
 vec2 cm=vec2(.78*r.x/r.y,ty+span*.80); float R=r.x<r.y?.042:.055;
 vec2 mq=(p-cm)/R; float md2=length(mq);
 float disc=smoothstep(1.,.95,md2);
 float sh=.62+.38*dot(mq,vec2(-.6,.6));
 float cr=fbm(mq*2.6+vec2(3.1,1.7));
 vec3 mcol=mix(vec3(.62,.68,.82),vec3(.90,.92,.97),dark)*(sh*(.72+.45*cr));
 float halo=smoothstep(3.6,1.,md2)*mix(.18,.11,dark)*(1.-disc);
 vec3 bgm=mix(bg,mix(vec3(.62,.70,.90),vec3(.72,.80,.96),dark),halo);
 bgm=mix(bgm,mcol,disc*mix(.6,.92,dark));
 vec3 col=mix(bgm,ink,lum);
 vec2 sp=floor(gl_FragCoord.xy/3.);
 float s=step(.9965,h(sp))*(.5+.5*sin(t*1.5+h(sp)*40.));
 col=mix(col,ink,s*.55);
 col=mix(col,bg,smoothstep(.34,0.,uv.y)*.9);
 gl_FragColor=vec4(col,1.);
}`;
      const mk = (ty, src) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const pr = gl.createProgram();
      gl.attachShader(pr, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(pr);
      if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
        gl.useProgram(pr);
        const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const U = n => gl.getUniformLocation(pr, n);
        const uR = U("r"), uT = U("t"), uD = U("dark"), uM = U("m"), uTY = U("ty");
        let mx = .7, my = .4, dk = isDark() ? 1 : 0, vis = true, ty = .5;
        const inner = cv.parentElement.querySelector(".inner");
        const place = () => { if (!inner) return; const cb = cv.getBoundingClientRect(), ib = inner.getBoundingClientRect(); ty = Math.min(.8, Math.max(.2, 1 - (ib.top - cb.top) / Math.max(1, cb.height))); };
        const rs = () => { const k = Math.min(devicePixelRatio || 1, 1.5); cv.width = cv.clientWidth * k; cv.height = cv.clientHeight * k; gl.viewport(0, 0, cv.width, cv.height); };
        rs(); place(); addEventListener("resize", () => { rs(); place(); }); addEventListener("load", place); if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
        cv.parentElement.addEventListener("pointermove", e => { const b = cv.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width; my = 1 - (e.clientY - b.top) / b.height; });
        new IntersectionObserver(e => vis = e[0].isIntersecting).observe(cv);
        /* If the computer asks for reduced motion (Windows "animation effects" off), drift slowly instead of freezing. */
        const slow = matchMedia("(prefers-reduced-motion: reduce)").matches ? .3 : 1;
        const t0 = performance.now(); let last = t0;
        const frame = () => {
          if (vis) {
            const now = performance.now(), dt = Math.min(.25, (now - last) / 1000); last = now;
            dk += ((isDark() ? 1 : 0) - dk) * (1 - Math.exp(-dt * 7)); // smooth theme fade, same speed on any frame rate
            gl.uniform2f(uR, cv.width, cv.height);
            gl.uniform1f(uT, 3 + (performance.now() - t0) / 1000 * slow);
            gl.uniform1f(uD, dk); gl.uniform2f(uM, mx, my); gl.uniform1f(uTY, ty);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }
          requestAnimationFrame(frame);
        };
        frame();
        requestAnimationFrame(() => cv.classList.add("on")); /* fade in once the first frame is drawn */
      }
    }
  };
  if (cv) {
    const later = () => (window.requestIdleCallback || (f => setTimeout(f, 300)))(initLiquid, { timeout: 800 });
    if (document.readyState === "complete") later(); else addEventListener("load", later, { once: true });
  }

  /* ---------- talk to my clone (v1: scripted answers, pop-up cards, browser voice in and out; no keys) ---------- */
  const face = document.getElementById("face"), dock = document.getElementById("dock");
  if (face && dock) {
    const C = window.CLONE, P = window.PROJECTS;
    const cards = document.getElementById("cards"), face2 = document.getElementById("face2");
    const inp = document.getElementById("askIn"), form = document.getElementById("askForm");
    const micB = document.getElementById("mic"), vt = document.getElementById("vtog");
    const faces = [face, face2];
    const synth = window.speechSynthesis;
    let voiceOn = true, run = 0, rec = null, listening = false;

    /* choose the best man's voice this device has. Order of preference: a Nigerian voice, then another African English voice,
       then the most natural-sounding one (Edge "Natural/Online", Apple "Enhanced/Siri", Google online), then plain voices. */
    const MALE = ["abeo","chilemba","elimu","luke","ryan","guy","christopher","eric","roger","brian","andrew","davis","prabhat","aaron","daniel","arthur","oliver","alex","mark","david","george","james","rishi","eddy","reed","rocko","grandpa"].map(n => new RegExp("\\b" + n + "\\b", "i"));
    const FEMALE = /female|\b(zira|hazel|susan|aria|jenny|sonia|libby|emma|ana|michelle|catherine|heera|eva|elsa|samantha|karen|moira|tessa|victoria|allison|ava|kate|serena|fiona|veena|nicky|joanna|salli|kendra|kimberly|ivy|leah|asilia|imani|natasha|clara|mia|molly|flo|sandy|shelley|nora|martha|kathy|princess|agnes|vicki)\b/i;
    /* Apple joke/novelty voices (laughing, singing, robots, whispers): never use these. Whole words only, so "Hysterical" is not mistaken for "Eric". */
    const NOVELTY = /\b(hysterical|jester|bubbles|bells|boing|bahh|cellos|deranged|good news|bad news|organ|pipe organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|bruce)\b|novelty/i;
    /* phones: the first, simple version (first matching man's name in a fixed order), only with joke voices blocked */
    const IS_PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (matchMedia("(pointer: coarse)").matches && innerWidth < 900);
    const MALE_FIRST = ["abeo","ryan","guy","christopher","eric","roger","brian","andrew","davis","prabhat","mark","david","george","james","daniel","alex","aaron","fred","male"].map(n => new RegExp("\\b" + n + "\\b", "i"));
    function chooseVoicePhone(vs) {
      const en = vs.filter(v => /^en/i.test(v.lang || "") && !NOVELTY.test((v.name || "") + " " + (v.voiceURI || "")) && !/(^|[^a-z])fred([^a-z]|$)/i.test(v.name || ""));
      for (const re of MALE_FIRST) { const f = en.find(v => re.test(v.name || "") && !/female/i.test(v.name || "")); if (f) return { voice: f, deepen: false }; }
      return { voice: en.find(v => v.default) || en[0] || null, deepen: true };
    }
    function chooseVoice(vs) {
      if (IS_PHONE) return chooseVoicePhone(vs);
      let best = null, bestScore = 1e9;
      const en = vs.filter(v => /^en/i.test(v.lang || "") && !NOVELTY.test((v.name || "") + " " + (v.voiceURI || "")));
      en.forEach(v => {
        const id = (v.name || "") + " " + (v.voiceURI || "");
        if (FEMALE.test(id)) return;
        let i = MALE.findIndex(re => re.test(id));
        if (i < 0) { if (/(^|[^a-z])male([^a-z]|$)/i.test(id)) i = MALE.length; else return; } /* some Android voices only say "male" in their id */
        const accent = /^en[-_]NG/i.test(v.lang) ? 0 : /^en[-_](KE|TZ|ZA)/i.test(v.lang) ? 20 : 100;
        const quality = (/natural|online/i.test(id) ? 0 : /enhanced|premium|siri|neural/i.test(id) ? 30 : 60) + (/compact/i.test(id) ? 40 : 0);
        const score = accent + quality + i;
        if (score < bestScore) { bestScore = score; best = v; }
      });
      if (best) return { voice: best, deepen: false };
      return { voice: en.find(v => v.default) || en[0] || null, deepen: true }; /* no male voice found: lower the pitch of a normal voice */
    }
    let maleVoice = null, deepen = false;
    function pickVoice() {
      const vs = synth ? synth.getVoices() : []; if (!vs.length) return;
      const r = chooseVoice(vs); maleVoice = r.voice; deepen = r.deepen;
      const vn = document.getElementById("voiceNote"); if (vn) vn.textContent = "Voice: " + (r.voice ? r.voice.name.replace(/\s*\(.*$/, "") : "device default") + (r.deepen ? " (deeper)" : "");
    }
    if (synth) { pickVoice(); synth.addEventListener && synth.addEventListener("voiceschanged", pickVoice); }
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const setState = (c, on) => faces.forEach(f => f.classList.toggle(c, on));

    /* real photo, if you add assets/img/face.jpg */
    const ph = new Image();
    ph.onload = () => faces.forEach(f => { f.classList.add("photo"); f.style.backgroundImage = "url(" + ph.src + ")"; });
    ph.src = "assets/img/face.jpg";

    /* eyes and head follow the pointer */
    addEventListener("pointermove", e => faces.forEach(f => {
      const b = f.getBoundingClientRect(); if (!b.width) return;
      const dx = (e.clientX - (b.left + b.width / 2)) / innerWidth, dy = (e.clientY - (b.top + b.height / 2)) / innerHeight;
      f.style.setProperty("--ex", Math.max(-1, Math.min(1, dx * 8)) * 3 + "px");
      f.style.setProperty("--ey", Math.max(-1, Math.min(1, dy * 8)) * 2 + "px");
      f.style.setProperty("--rot", Math.max(-1, Math.min(1, dx * 4)) * 6 + "deg");
    }), { passive: true });

    /* pop-up cards */
    function cardHTML(c) {
      if (c.type === "project") {
        const p = P.find(x => x.slug === c.slug);
        return `<img src="${p.cover.replace(/\.(png|jpe?g)$/i, "-cover.webp")}" alt=""><div class="cb"><div class="mono k">${esc(p.sector)} · ${p.year}</div><h4>${esc(p.name)}</h4><p>${esc(p.headline)}</p><a class="btn" href="work/${p.slug}/">Read case study →</a></div>`;
      }
      if (c.type === "projects") {
        return `<div class="cb"><div class="mono k">Selected work</div><h4>${(["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"][P.length] || P.length)} case studies</h4><div class="plist">${P.map(p => `<a href="work/${p.slug}/"><b>${esc(p.name)}</b><span>${esc(p.sector)}</span></a>`).join("")}</div></div>`;
      }
      return `<div class="cb"><div class="mono k">${esc(c.kicker || "")}</div><h4>${esc(c.title)}</h4>${c.body ? `<p>${esc(c.body)}</p>` : ""}${(c.buttons || []).map(b => `<a class="btn${b.ghost ? " ghost" : ""}" href="${esc(b.href)}">${esc(b.label)}</a>`).join(" ")}</div>`;
    }
    function showCard(c, cls) {
      const d = document.createElement("div"); d.className = "pop" + (cls ? " " + cls : "");
      d.innerHTML = cls === "you" ? esc(c) : cardHTML(c) + `<button class="cx" aria-label="Dismiss">×</button>`;
      cards.appendChild(d);
      const pops = cards.querySelectorAll(".pop:not(.you)");
      if (pops.length > 2) pops[0].remove(); /* keep the two newest pop-ups so the page stays visible */
      requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add("in")));
    }
    cards.addEventListener("click", e => { if (e.target.closest(".cx")) e.target.closest(".pop").remove(); else if (e.target.closest("a[href^='#']")) { /* page scroll handled by browser */ } });

    /* how things are SAID: spell out numbers, initials and product names so the voice reads them clearly */
    const ONES = ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
    const TENS = ["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
    function numWords(n) { n = +n; if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? " " + ONES[n % 10] : "");
      return ONES[Math.floor(n / 100)] + " hundred" + (n % 100 ? " " + numWords(n % 100) : ""); }
    function sayable(t) {
      return t.replace(/@/g, " at ")
        .replace(/\bUI\s*\/\s*UX\b/gi, "U I, U X").replace(/\bUI\b/g, "U I").replace(/\bUX\b/g, "U X")
        .replace(/\b(Pension|Score|SCORE|Learn|Attend)360\b/g, (a, w) => w[0] + w.slice(1).toLowerCase() + " three sixty")
        .replace(/\bNYSC\b/g, "N Y S C").replace(/\bICT-YEP\b/g, "I C T Yep").replace(/\bSUBEB\b/g, "Soo beb")
        .replace(/\bDESSAA\b/g, "Dessa").replace(/\bCSAMP\b/g, "See samp").replace(/\bUTME\b/g, "U T M E").replace(/\bWAEC\b/g, "Waec")
        .replace(/\bSaaS\b/g, "sass").replace(/\bLMS\b/g, "L M S").replace(/\bPFAs?\b/g, "P F A").replace(/\bEdTech\b/gi, "ed tech").replace(/\bFoodTech\b/gi, "food tech")
        .replace(/(\d+)\s*%/g, (a, n) => numWords(n) + " percent").replace(/\b(\d{1,3})\b/g, (a, n) => numWords(n));
    }

    /* recorded Nigerian male voice (made once in advance); any line without a recording uses the browser voice */
    const REC = {}; let curAudio = null;
    const USE_RECORDED = !/[?&]rec=0/.test(location.search); /* ON: recorded Michael voice for everyone (open with ?rec=0 to hear the device voice instead) */
    if (USE_RECORDED) fetch("assets/audio/manifest.json").then(r => r.ok ? r.json() : {}).then(j => Object.assign(REC, j)).catch(() => {});
    const stopAudio = () => { if (curAudio) { curAudio.onended = curAudio.onerror = null; curAudio.pause(); curAudio = null; } };

    /* speaking, in short chunks (some browsers cut long speech) */
    function speakText(text, done) {
      if (voiceOn && REC[text]) {
        const id = run, a = new Audio("assets/audio/" + REC[text]); curAudio = a;
        a.playbackRate = 1; a.preservesPitch = true; a.webkitPreservesPitch = true; a.volume = 1; /* a little slower, same pitch */
        a.onplay = () => setState("talk", true);
        a.onended = () => { curAudio = null; setState("talk", false); if (id === run) done(); };
        a.onerror = () => { curAudio = null; setState("talk", false); delete REC[text]; if (id === run) speakText(text, done); }; /* no file: use the browser voice */
        a.play().catch(() => { curAudio = null; setState("talk", false); delete REC[text]; if (id === run) speakText(text, done); });
        return;
      }
      if (!synth || !voiceOn) { setTimeout(done, Math.min(5000, 1000 + text.length * 16)); return; }
      const parts = (sayable(text).match(/[^.!?]+[.!?]*/g) || [text]).map(s => s.trim()).filter(Boolean);
      const id = run; let i = 0;
      const next = () => {
        if (id !== run) return;
        if (i >= parts.length) { setState("talk", false); done(); return; }
        const u = new SpeechSynthesisUtterance(parts[i++]);
        if (!maleVoice) pickVoice();
        if (maleVoice) { u.voice = maleVoice; u.lang = maleVoice.lang; }
        u.pitch = deepen ? .6 : .95; u.rate = IS_PHONE ? .98 : .94;
        u.onstart = () => setState("talk", true);
        u.onend = () => setTimeout(next, 120); /* a short breath between sentences */
        u.onerror = () => { setState("talk", false); done(); };
        synth.speak(u);
      };
      next();
    }
    function play(steps) {
      const id = ++run; stopAudio(); if (synth) synth.cancel(); setState("talk", false);
      let i = 0;
      const next = () => {
        if (id !== run || i >= steps.length) { if (id === run) setState("talk", false); return; }
        const s = steps[i++]; if (s.card) showCard(s.card);
        speakText(s.say, () => setTimeout(() => { if (id === run) next(); }, 350));
      };
      next();
    }

    /* speech recognition spells the name many ways (Abu Bakar, Aboubacar, Abubaker...): treat close spellings as the name */
    function lev(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
      for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[a.length][b.length]; }
    function fixName(q) {
      const w = q.split(/\s+/), out = [], clean = s => (s || "").replace(/[^a-z]/gi, "").toLowerCase();
      for (let i = 0; i < w.length; i++) {
        const a = clean(w[i]), two = a + clean(w[i + 1]);
        if (a[0] === "a" && a.length >= 5 && lev(a, "abubakar") <= 3) { out.push("Abubakar" + (/[?.!,]$/.test(w[i]) ? w[i].slice(-1) : "")); continue; }
        if (a[0] === "a" && a.length >= 2 && w[i + 1] && lev(two, "abubakar") <= 3) { out.push("Abubakar" + (/[?.!,]$/.test(w[i + 1]) ? w[i + 1].slice(-1) : "")); i++; continue; }
        out.push(w[i]);
      }
      return out.join(" ");
    }
    /* when the words do not match exactly (mishearing, wrong word), pick the closest default question */
    const SAMPLES = [
      ["abubakar", ["tell me about abubakar", "who are you", "tell me your story", "tell me about yourself"]],
      ["work", ["show me your work", "show me your projects", "what projects have you done"]],
      ["best project", ["what is your best project", "which is your favourite project", "your proudest work"]],
      ["process", ["what is your design process", "tell me about your design process", "how do you design", "how do you work"]],
      ["available", ["are you available for work", "are you open to work", "do you do freelance", "can i hire you"]],
      ["contact", ["how can i contact you", "what is your email", "what is your phone number"]],
      ["skill", ["what are your skills", "what tools do you use", "what are you good at"]],
      ["resume", ["can i see your resume", "download your resume", "send me your cv"]],
      ["mentor", ["do you mentor or teach", "do you train designers"]],
      ["education", ["what is your education", "where did you study"]],
      ["location", ["where are you based", "where do you live"]]
    ];
    const STOP = new Set(["the", "a", "an", "is", "are", "do", "does", "you", "your", "me", "my", "i", "to", "of", "and", "can", "what", "how", "about", "please", "it", "for", "on", "in", "or", "have", "has", "that", "this", "which", "where", "tell", "show", "see", "give", "let", "want", "know", "like", "would", "could", "need"]);
    const words = s => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(w => w && !STOP.has(w));
    const same = (a, b) => a === b || (a.length >= 4 && b.length >= 4 && lev(a, b) <= Math.floor(Math.max(a.length, b.length) / 4));
    function closest(q, min) {
      const qw = words(q); if (!qw.length) return null;
      let best = null, bs = 0;
      SAMPLES.forEach(([key, list]) => list.forEach(sm => {
        const sw = words(sm); if (!sw.length) return;
        const hit = qw.filter(w => sw.some(x => same(w, x))).length, hit2 = sw.filter(x => qw.some(w => same(w, x))).length;
        const score = (hit + hit2) / (qw.length + sw.length);
        if (score > bs) { bs = score; best = key; }
      }));
      return bs >= min ? C.topics.find(t => t.k[0] === best) : null;
    }
    function resolve(list) { /* list = what the microphone thought it heard, best guess first */
      const qs = list.map(x => fixName(x.trim())).filter(Boolean);
      for (const q of qs) { const t = closest(q, .7); if (t) return { q, t }; } /* a near-exact match to a default question wins first */
      for (const q of qs) { const s = q.toLowerCase(), t = C.topics.find(t => t.k.some(k => s.includes(k))); if (t) return { q, t }; }
      for (const q of qs) { const t = closest(q, .5); if (t) return { q, t }; }
      return { q: qs[0] || "", t: C.fallback };
    }
    function ask(input) {
      const r = resolve(Array.isArray(input) ? input : [input]); if (!r.q) return;
      const q = r.q, t = r.t, s = q.toLowerCase();
      cards.innerHTML = ""; showCard(q, "you");
      if (t.theme) setTheme(/light|bright/.test(s) ? "light" : /dark/.test(s) ? "dark" : (isDark() ? "light" : "dark"));
      if (t.go) { const el = document.querySelector(t.go); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
      if (t.hl) { const c = document.querySelector('.card[href="work/' + t.hl + '/"]'); if (c) { c.classList.add("hl"); setTimeout(() => c.classList.remove("hl"), 4500); } }
      setTimeout(() => play(t.steps), 350);
    }

    /* open / close */
    function openDock() { dock.classList.add("open"); face.setAttribute("aria-expanded", "true"); if (!cards.children.length) play(C.intro); inp.focus({ preventScroll: true }); }
    function closeDock() { if (!dock.classList.contains("open")) return; dock.classList.remove("open"); face.setAttribute("aria-expanded", "false"); if (dock.contains(document.activeElement)) face.focus(); run++; stopAudio(); if (synth) synth.cancel(); setState("talk", false); setState("listen", false); if (rec && listening) rec.stop(); }
    face.addEventListener("click", () => dock.classList.contains("open") ? closeDock() : openDock());
    document.getElementById("dockX").addEventListener("click", closeDock);
    vt.addEventListener("change", () => { voiceOn = vt.checked; if (!voiceOn) { stopAudio(); if (synth) synth.cancel(); setState("talk", false); } });
    dock.querySelectorAll(".chips button").forEach(b => b.addEventListener("click", () => ask(b.textContent)));
    form.addEventListener("submit", e => { e.preventDefault(); ask(inp.value); inp.value = ""; });

    /* voice input (browser speech recognition: Chrome and Edge; needs https or localhost) */
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const why = !SR ? "Voice input works in Chrome or Edge. You can type your question instead."
      : "Your browser blocks the microphone on this address because it is not a secure page. It works on https pages and on localhost. You can type your question for now.";
    if (!SR || !window.isSecureContext) {
      micB.classList.add("off");
      micB.addEventListener("click", () => showCard({ type: "text", kicker: "Microphone", title: "Voice input is not available here", body: why }));
    } else {
      rec = new SR(); rec.lang = "en-NG"; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 5;
      const AC = window.AudioContext || window.webkitAudioContext, idle = inp.placeholder;
      const beep = () => { try { const c = beep.c || (beep.c = new AC()), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = .04; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .1); } catch (e) {} };
      let got = false, err = "";
      rec.onstart = () => { got = false; err = ""; listening = true; micB.classList.add("on"); setState("listen", true); inp.value = ""; inp.placeholder = "Starting the microphone..."; };
      rec.onaudiostart = () => { inp.placeholder = "Listening... speak now"; beep(); }; /* the beep means the microphone is really open */
      rec.onresult = e => {
        const r = e.results[e.results.length - 1];
        if (!r.isFinal) { inp.value = r[0].transcript; return; } /* show what it hears while you speak */
        got = true; const alts = [...r].map(a => a.transcript); inp.value = ""; ask(alts);
      };
      rec.onerror = e => { err = e.error; if (e.error === "not-allowed" || e.error === "service-not-allowed") showCard({ type: "text", kicker: "Microphone", title: "Microphone is blocked", body: "Allow the microphone for this page in your browser's address bar, then tap the mic again." }); };
      rec.onend = () => {
        listening = false; micB.classList.remove("on"); setState("listen", false); inp.placeholder = idle;
        if (!got && inp.value.trim()) { const t = inp.value; inp.value = ""; ask(t); return; } /* it heard words but did not finish: use them */
        if (!got && err !== "not-allowed" && err !== "service-not-allowed" && err !== "aborted") { inp.placeholder = "I did not catch that. Tap the mic and speak right after the beep."; setTimeout(() => { if (!listening) inp.placeholder = idle; }, 5000); }
      };
      micB.addEventListener("click", () => { if (listening) { rec.stop(); return; } stopAudio(); if (synth) synth.cancel(); run++; setState("talk", false); try { rec.start(); } catch (e) {} });
    }

    addEventListener("keydown", e => {
      if (e.code === "Space" && !/^(INPUT|TEXTAREA|BUTTON|A|SELECT)$/.test(document.activeElement.tagName) && !document.activeElement.isContentEditable && !e.target.closest("[data-zoom]") && scrollY < innerHeight * .8) { e.preventDefault(); face.click(); }
      if (e.key === "Escape") closeDock();
    });
  }
})();
