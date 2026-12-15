/* Rekenen Ter AA — lesmotor.
   Een les is één HTML-bestand dat window.LES vult en daarna dit script laadt.
   LES = { opleiding, wanneer, titel, terug, fases:[{soort:'teaser'|'opwarmen'|'samen'|'ff', naam, html}] }
   In de html van een fase:
   - <button class="toon">Antwoord</button><div class="antwoord" hidden>…</div>   → klik toont het antwoord
   - <div class="keuzes"><button class="keuze" data-goed>…</button><button class="keuze" data-uitleg="…">…</button></div><div class="terug"></div>
     → klik geeft goed/fout met uitleg (data-uitleg) in .terug
   Bediening: pijltjes ← → (of spatie) wisselen van fase. #1 … #4 in de URL opent een fase direct. */
(function(){
  const L = window.LES, F = L.fases;
  const A = (window.TERAA_A || '').replace('<svg', '<svg aria-hidden="true"');
  document.title = `${L.titel} – Rekenen Ter AA`;

  document.body.innerHTML = `
    <header class="top"><div class="top-in">
      <a class="logo" href="${L.terug}" aria-label="Ter AA – naar overzicht">${window.TERAA_LOGO || ''}</a>
      <div class="titel">${L.titel}<small>Rekenen · ${L.opleiding} · ${L.wanneer}</small></div>
      <a class="pil" href="${L.terug}">⌂ Overzicht</a>
    </div></header>
    <main id="fase"></main>
    <nav class="navbar"><div class="navbar-in">
      <button class="knop rand" id="vorige">← Vorige</button>
      <div class="stapjes">${F.map((f,i)=>`<button data-i="${i}">${i+1} · ${f.naam}</button>`).join('')}</div>
      <button class="knop volgende" id="volgende">Volgende →</button>
    </div></nav>`;

  const main = document.getElementById('fase');
  let nu = 0;

  function toon(i){
    nu = Math.max(0, Math.min(F.length-1, i));
    const f = F[nu];
    main.innerHTML = `<section class="fase f-${f.soort}"><div class="vlak"><div class="grootA">${A}</div>
      <span class="label">Fase ${nu+1} van ${F.length} · ${f.naam}</span>${f.html}</div></section>`;
    document.querySelectorAll('.stapjes button').forEach((b,j)=>{
      b.classList.toggle('nu', j===nu); b.classList.toggle('gehad', j<nu);
    });
    document.getElementById('vorige').disabled = nu===0;
    const v = document.getElementById('volgende');
    v.textContent = nu===F.length-1 ? 'Klaar ✓' : 'Volgende →';
    history.replaceState(null, '', '#'+(nu+1));
    window.scrollTo(0,0);
  }

  document.getElementById('vorige').onclick = () => toon(nu-1);
  document.getElementById('volgende').onclick = () => nu===F.length-1 ? (location.href = L.terug) : toon(nu+1);
  document.querySelector('.stapjes').onclick = e => { const b = e.target.closest('button'); if(b) toon(+b.dataset.i); };

  main.addEventListener('click', e => {
    const t = e.target.closest('.toon');
    if(t){ const a = t.nextElementSibling; if(a){ a.hidden = false; t.hidden = true; } return; }
    const k = e.target.closest('.keuze');
    if(k){
      const groep = k.closest('.keuzes'), terug = groep.nextElementSibling;
      groep.querySelectorAll('.keuze').forEach(b => b.classList.remove('goed','fout'));
      const goed = k.hasAttribute('data-goed');
      k.classList.add(goed ? 'goed' : 'fout');
      if(terug && terug.classList.contains('terug')) terug.innerHTML = (goed ? '✔ ' : '✘ ') + (k.dataset.uitleg || (goed ? 'Goed!' : 'Nog niet. Probeer opnieuw.'));
    }
  });

  document.addEventListener('keydown', e => {
    if(e.target.closest('input,textarea')) return;
    if(e.key==='ArrowRight' || e.key===' ' || e.key==='PageDown'){ e.preventDefault(); if(nu<F.length-1) toon(nu+1); }
    if(e.key==='ArrowLeft' || e.key==='PageUp'){ e.preventDefault(); toon(nu-1); }
  });

  window.addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if(n>0 && n-1 !== nu) toon(n-1); });

  const h = parseInt(location.hash.slice(1), 10);
  toon(h>0 ? h-1 : 0);
})();
