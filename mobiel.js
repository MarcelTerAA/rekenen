/* Leesmodus voor de telefoon (lesvoorbereiding).
   Op het digibord verandert er niets. Op een klein scherm wordt de 1600×900-dia
   niet verkleind maar herschikt: grote tekst, verticaal scrollen, alle stappen van
   een dia meteen zichtbaar en de docentnotities eronder.
   Met de knop 🖥 / 📱 onderin kun je wisselen tussen bordweergave en leesmodus. */
(function(){
  const css = `
  html.mob{overflow-y:auto;overflow-x:hidden;height:auto;background:var(--bg)}
  body.mob{overflow:visible;height:auto;background:var(--bg)}
  body.mob #viewport{position:static;display:block}
  body.mob #stage{width:var(--mobw);height:auto;min-height:calc(100vh / var(--mobz));transform:none !important;zoom:var(--mobz);overflow:visible;display:flex;flex-direction:column}
  body.mob #top{position:static;height:auto;flex-wrap:wrap;padding:14px 22px;gap:10px 14px;background:var(--bg)}
  body.mob #classTag{font-size:26px}
  body.mob #title{font-size:26px !important;white-space:normal !important;flex:1}
  body.mob #steps{margin-left:0;width:100%;overflow-x:auto;flex-wrap:nowrap;padding-bottom:4px}
  body.mob .stp{font-size:22px}
  body.mob #content{position:relative;top:auto;bottom:auto;flex:1;padding:24px 26px 30px;overflow-x:auto}
  body.mob #content [style*="position:absolute"], body.mob #content [style*="position: absolute"]{position:relative !important;left:auto !important;right:auto !important;top:auto !important;bottom:auto !important;margin:14px 0}
  body.mob #content svg{max-width:100%;height:auto}
  body.mob #content img{max-width:100%;height:auto !important}
  body.mob #content .row{flex-direction:column;gap:22px}
  body.mob #content .col{width:100%}
  body.mob #content .flow, body.mob #content .phases, body.mob #content .ladder, body.mob #content .opts{flex-wrap:wrap}
  body.mob #content .fa{display:none}
  body.mob #content .classes{grid-template-columns:1fr}
  body.mob #content .cls .s, body.mob #content .cls .c{font-size:24px}
  body.mob #content .help{position:static;text-align:left;margin-top:24px;display:none}
  body.mob #content .credit{position:static !important}
  body.mob #content .code{overflow-x:auto}
  body.mob #content .est{flex-wrap:wrap}
  body.mob #content .est input{width:100%}
  body.mob #content #start{height:auto}
  body.mob #content #start h1{font-size:56px}
  body.mob #content .rev{transition:none}
  body.mob #notes{position:static;width:auto;max-height:none;margin:0 22px 26px;font-size:28px;box-shadow:none;border-radius:16px;padding:22px 26px}
  body.mob #notes li, body.mob #notes p{font-size:28px}
  body.mob #notes h4{font-size:22px}
  body.mob #bottom{position:sticky;bottom:0;z-index:30;height:auto;flex-wrap:wrap;padding:12px 22px;gap:10px;background:var(--bg)}
  body.mob #words{width:100%;flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}
  body.mob .word{font-size:24px;white-space:nowrap}
  body.mob #nav{margin-left:0;width:100%;flex-wrap:wrap}
  body.mob #nav .btn{font-size:28px;padding:10px 18px}
  body.mob #fsBtn, body.mob #restartBtn{display:none}
  body.mob #nextBtn{margin-left:auto}
  #mobBtn{display:none}
  body.klein #mobBtn{display:inline-block}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const $ = s => document.querySelector(s);
  const btn = document.createElement("button");
  btn.className = "btn"; btn.id = "mobBtn";
  const nav = $("#nav"); if (nav) nav.insertBefore(btn, nav.firstChild);

  const KEY = "rekenen-bordweergave";
  const klein = () => (innerWidth < 1000 || innerHeight < 560) && Math.min(innerWidth/1600, innerHeight/900) < 0.6;
  const isMob = () => document.body.classList.contains("mob");

  function toonAlles(){
    if (!isMob() || typeof lesson === "undefined" || !lesson) return;
    try { revIdx = revList().length; applyReveal(); } catch(e){}
  }

  function pas(){
    const k = klein();
    const mob = k && sessionStorage.getItem(KEY) !== "1";
    const was = isMob();
    document.body.classList.toggle("klein", k);
    document.body.classList.toggle("mob", mob);
    document.documentElement.classList.toggle("mob", mob);
    if (mob){
      const liggend = innerWidth > innerHeight;
      const w = liggend ? 1150 : 760;                    // liggend: breder, staand: smaller
      /* schermbreedte niet laten 'meegroeien' als iets even te breed is */
      const scherm = liggend ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
      const vw = matchMedia("(pointer:coarse)").matches && scherm ? Math.min(innerWidth, scherm) : innerWidth;
      document.body.style.setProperty("--mobw", w + "px");
      document.body.style.setProperty("--mobz", vw / w);
      if (!was){
        try { if (typeof notesOn !== "undefined"){ notesOn = true; renderNotes(); } } catch(e){}
        toonAlles();
      }
    }
    btn.textContent = mob ? "🖥 bord" : "📱 lezen";
    btn.title = mob ? "Toon de dia zoals op het digibord" : "Leesmodus voor de telefoon";
  }

  btn.addEventListener("click", e => {
    e.stopPropagation();
    sessionStorage.setItem(KEY, isMob() ? "1" : "0");
    pas();
    if (!isMob() && typeof lesson !== "undefined" && lesson) renderSlide();
  });

  /* in leesmodus: elke dia meteen helemaal tonen en bovenaan beginnen */
  const origRender = window.renderSlide;
  if (typeof origRender === "function"){
    window.renderSlide = function(){
      origRender.apply(this, arguments);
      if (isMob()){ toonAlles(); scrollTo(0, 0); }
    };
  }

  /* in leesmodus: tikken in de dia (bijv. tijdens scrollen) slaat geen dia over */
  document.addEventListener("click", e => {
    if (!isMob()) return;
    const c = $("#content");
    if (!c || !c.contains(e.target)) return;
    if (e.target.closest("input,button,a,.btn,[data-timer],[data-go],.cls")) return;
    e.stopPropagation();
  }, true);

  addEventListener("resize", pas);
  pas();
})();
