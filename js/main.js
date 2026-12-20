(function () {
  const S = window.SITE, root = document.documentElement;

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

  /* ---------- sidebar ---------- */
  const home = document.body.dataset.page === "home";
  const base = home ? "" : "index.html";
  const side = document.getElementById("side");
  if (side) {
    side.innerHTML = `
      <div class="top">
        <div class="office mono">Office of</div>
        <h1>${S.name}</h1>
        <p class="role">${S.role}. Interfaces for government, education and SaaS.</p>
        <div class="loc mono">◉ ${S.location}</div>
      </div>
      <div class="worked mono">Worked with
        <ul><li>Delta State Gov.</li><li>Schoolville</li><li>Delta Tech Week</li><li>DESSAA</li></ul>
      </div>
      <nav aria-label="Main">
        <a href="${base}#work"><span class="mono">01</span><span class="mono" style="opacity:1">/ Work</span></a>
        <a href="${base}#earlier"><span class="mono">02</span><span class="mono" style="opacity:1">/ Earlier</span></a>
        <a href="${base}#about"><span class="mono">03</span><span class="mono" style="opacity:1">/ About</span></a>
        <a href="${base}#contact"><span class="mono">04</span><span class="mono" style="opacity:1">/ Contact</span></a>
      </nav>
      <div class="foot">
        <a class="btn" style="flex:1;justify-content:center" href="mailto:${S.email}">Get in touch</a>
        <button class="tog" id="tog" type="button"></button>
      </div>`;
    document.getElementById("tog").addEventListener("click", () => { setTheme(isDark() ? "light" : "dark"); });
    setTheme(pref);
    const mb = document.getElementById("menu");
    if (mb) {
      mb.addEventListener("click", () => side.classList.toggle("open"));
      side.addEventListener("click", e => { if (e.target.closest("a")) side.classList.remove("open"); });
    }
  }

  /* ---------- scroll reveal ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 }) : null;
  window.observeReveal = (scope) => (scope || document).querySelectorAll(".rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));
  window.observeReveal();

  /* ---------- liquid hero (WebGL; falls back to plain background) ---------- */
  const cv = document.getElementById("liquid");
  if (cv) {
    const gl = cv.getContext("webgl", { antialias: false, alpha: false });
    if (gl) {
      const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
      const fs = `precision highp float;
uniform vec2 r;uniform float t;uniform float dark;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;vec2 p=uv;p.x*=r.x/r.y;
 vec2 q=vec2(fbm(p*1.4+t*.05),fbm(p*1.4+vec2(5.2,1.3)-t*.04));
 float base=r.x<r.y?.76:.40;
 float y=base+.13*sin(p.x*2.1+t*.3+q.x*3.)+.10*(q.y-.5);
 float d=abs(uv.y-y);
 float rib=smoothstep(.075,0.,d)*(.5+.5*fbm(p*4.+q*2.+t*.1));
 float core=smoothstep(.018,0.,d)*.6;
 float y2=(r.x<r.y?.90:.80)+.07*sin(p.x*1.5-t*.25+q.y*2.5);
 float rib2=smoothstep(.045,0.,abs(uv.y-y2))*.3*fbm(p*3.+t*.05);
 float md=distance(uv*vec2(r.x/r.y,1.),m*vec2(r.x/r.y,1.));
 float glow=smoothstep(.28,0.,md)*.18;
 float lum=clamp(rib*.9+core+rib2+glow,0.,1.);
 vec3 bg=mix(vec3(.957,.961,.969),vec3(.051,.055,.071),dark);
 vec3 ink=mix(vec3(.16,.19,.28),vec3(.86,.88,.93),dark);
 vec3 col=mix(bg,ink,lum);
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
        const uR = U("r"), uT = U("t"), uD = U("dark"), uM = U("m");
        let mx = .7, my = .4, dk = isDark() ? 1 : 0, vis = true;
        const rs = () => { const k = Math.min(devicePixelRatio || 1, 1.5); cv.width = cv.clientWidth * k; cv.height = cv.clientHeight * k; gl.viewport(0, 0, cv.width, cv.height); };
        rs(); addEventListener("resize", rs);
        cv.parentElement.addEventListener("pointermove", e => { const b = cv.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width; my = 1 - (e.clientY - b.top) / b.height; });
        new IntersectionObserver(e => vis = e[0].isIntersecting).observe(cv);
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const t0 = performance.now();
        const frame = () => {
          if (vis) {
            dk += ((isDark() ? 1 : 0) - dk) * .08; // smooth theme fade
            gl.uniform2f(uR, cv.width, cv.height);
            gl.uniform1f(uT, still ? 3 : (performance.now() - t0) / 1000);
            gl.uniform1f(uD, dk); gl.uniform2f(uM, mx, my);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }
          requestAnimationFrame(frame);
        };
        frame();
      }
    }
  }

  /* ---------- talk to my clone (v1: scripted answers + browser voice, no keys) ---------- */
  const face = document.getElementById("face"), panel = document.getElementById("panel");
  if (face && panel) {
    const C = window.CLONE, log = panel.querySelector(".log"), form = panel.querySelector("form"), inp = form.querySelector("input");
    const synth = window.speechSynthesis; let voiceOn = true;
    const add = (txt, who) => { const d = document.createElement("div"); d.className = "m " + who; d.textContent = txt; log.appendChild(d); log.scrollTop = log.scrollHeight; };
    function speak(txt) {
      if (!synth || !voiceOn) return;
      synth.cancel(); const u = new SpeechSynthesisUtterance(txt.replace(/@/g, " at ").replace(/\./g, ". "));
      u.rate = 1; u.onstart = () => face.classList.add("talk"); u.onend = u.onerror = () => face.classList.remove("talk");
      synth.speak(u);
    }
    function answer(q) {
      const s = q.toLowerCase();
      for (const t of C.topics) if (t.k.some(k => s.includes(k))) return t.a;
      return C.fallback;
    }
    function ask(q) { if (!q.trim()) return; add(q, "you"); const a = answer(q); setTimeout(() => { add(a, "bot"); speak(a); }, 250); }
    function open() { panel.classList.add("open"); if (!log.children.length) { add(C.intro, "bot"); speak(C.intro); } inp.focus(); }
    function close() { panel.classList.remove("open"); if (synth) synth.cancel(); face.classList.remove("talk"); }
    face.addEventListener("click", () => panel.classList.contains("open") ? close() : open());
    panel.querySelector(".x").addEventListener("click", close);
    panel.querySelector(".vtog").addEventListener("change", e => { voiceOn = e.target.checked; if (!voiceOn && synth) synth.cancel(); });
    panel.querySelectorAll(".chips button").forEach(b => b.addEventListener("click", () => ask(b.textContent)));
    form.addEventListener("submit", e => { e.preventDefault(); ask(inp.value); inp.value = ""; });
    addEventListener("keydown", e => {
      if (e.code === "Space" && !/INPUT|TEXTAREA|BUTTON|A/.test(document.activeElement.tagName) && scrollY < innerHeight * .8) { e.preventDefault(); face.click(); }
      if (e.key === "Escape") close();
    });
  }
})();
