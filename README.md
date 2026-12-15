# Rekenen

Rekenlessen – ICT & Design College, Ter AA Helmond. Huisstijl Ter AA (Poppins, #EFA242), zelfde basis als ai-keuzedelen.

Online: https://marcelteraa.github.io/rekenen/

## Opzet van een les

Elke les heeft vier fases: **Teaser → Opwarmen (3 vragen) → Samen oefenen (ICT-voorbeeld) → Aan de slag in ffRekenen** (met link).

- Een les = één map met `index.html` die `window.LES` vult en `assets/les.js` laadt.
- Stijl: `assets/les.css`, logo: `assets/logo.js`.
- In de fase-html: `<button class="toon">` + `<div class="antwoord" hidden>` toont een antwoord; `.keuzes` met `.keuze` (`data-goed`, `data-uitleg`) + `<div class="terug">` geeft directe feedback.
- Bediening: pijltjes ← →, of de knoppen onderin. `#1`–`#4` in de URL opent een fase.
- Nieuwe les: kopieer een lesmap, pas `LES` aan en zet een tegel op `index.html`.

## Lessen

Startpagina = keuze uit 4 opleidingen (MI niveau 2, ST niveau 3, SE en SD niveau 4). Alleen MI heeft al een pagina (`mi/`); de rest staat op "Binnenkort".

| Opleiding | Wanneer | Les |
| --- | --- | --- |
| Medewerker ICT (niveau 2) | Periode 1 · week 1 | [Meten en eenheden](https://marcelteraa.github.io/rekenen/meten-en-eenheden/) |
| Medewerker ICT (niveau 2) | Periode 1 · week 2 | [Lengte](https://marcelteraa.github.io/rekenen/lengte/) |
| Medewerker ICT (niveau 2) | Periode 1 · week 3 | [Gewicht](https://marcelteraa.github.io/rekenen/gewicht/) |
| Medewerker ICT (niveau 2) | Periode 1 · week 4 | [Inhoud](https://marcelteraa.github.io/rekenen/inhoud/) |
| Medewerker ICT (niveau 2) | Periode 1 · week 5 | [Tijd](https://marcelteraa.github.io/rekenen/tijd/) |
| Medewerker ICT (niveau 2) | Periode 1 · week 6 | [Gekoppelde grootheden](https://marcelteraa.github.io/rekenen/gekoppelde-grootheden/) |

De vorige lesintro's (periode 2, verwijderd 15-12-2026) staan in de git-geschiedenis (commit ae65a58).
