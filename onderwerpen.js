/* Rekenen – overzicht van alle lesintro's per opleiding.
   Nieuwe week toevoegen: zet een nieuw object onderaan ONDERWERPEN.
   - map:  de map van de lesintro (bijv. "kubieke-inhoud")
   - lessen per opleiding: hash = de klas-code in die lesintro (#mi-1, #st, #se, #sd, #sd-en)
   Een opleiding zonder lessen in een week wordt op die pagina overgeslagen. */

const OPLEIDINGEN = {
  mi: { naam: "Medewerker ICT",          niveau: 2, crebo: "25999", ref: "2F", klas: "ID.26MI.A" },
  st: { naam: "ICT support technician",  niveau: 3, crebo: "27015", ref: "2F", klas: "ID.26ST.A" },
  se: { naam: "ICT system engineer",     niveau: 4, crebo: "27016", ref: "3F", klas: "ID.26SE.A" },
  sd: { naam: "Software developer",      niveau: 4, crebo: "25998", ref: "3F", klas: "ID.26SD.A · ID.26SD.E",
        noot: "Tweetalige lesintro's: Nederlandse uitleg met Engelse vaktermen erbij — ook prima voor de Nederlandstalige klas." }
};

const ONDERWERPEN = [
  {
    periode: "Periode 2 · Oriëntatie in de twee- en driedimensionale wereld",
    week: 1,
    map: "oppervlakte",
    lessen: {
      mi: [
        { hash: "mi-1", titel: "Les 1 · Oppervlakte in m²",   sub: "lengte × breedte · vierkante meter" },
        { hash: "mi-2", titel: "Les 2 · Hectare en km²",      sub: "m² · hectare · vierkante kilometer" }
      ],
      st: [ { hash: "st",    titel: "Oppervlakte & omtrek", sub: "omtrek · oppervlakte · straal · diameter" } ],
      se: [ { hash: "se",    titel: "Oppervlakte & omtrek", sub: "omtrek · oppervlakte · cirkel met π" } ],
      sd: [ { hash: "sd-en", titel: "Oppervlakte & omtrek", sub: "omtrek · oppervlakte · cirkel met π", en: "perimeter · area · radius · circumference" } ]
    }
  },
  {
    periode: "Periode 2 · Oriëntatie in de twee- en driedimensionale wereld",
    week: 2,
    map: "kubieke-inhoud",
    lessen: {
      mi: [
        { hash: "mi-1", titel: "Les 1 · Oppervlakte met hulplijnen", sub: "samengestelde vormen · lengte × breedte · afronden" },
        { hash: "mi-2", titel: "Les 2 · Omtrek of oppervlakte?",     sub: "omtrek = rand · oppervlakte = vlak" }
      ],
      st: [ { hash: "st",    titel: "Kubieke inhoud", sub: "m³ · liter = dm³ · ml = cm³" } ],
      se: [ { hash: "se",    titel: "Kubieke inhoud", sub: "m³ · dm³ = liter · cm³ = ml = cc" } ],
      sd: [ { hash: "sd-en", titel: "Kubieke inhoud", sub: "m³ · dm³ = liter · cm³ = ml = cc", en: "volume · cubic metre · litre · millilitre" } ]
    }
  },
  {
    periode: "Periode 2 · Oriëntatie in de twee- en driedimensionale wereld",
    week: 3,
    map: "kubieke-inhoud-niveau-2",
    lessen: {
      mi: [
        { hash: "mi-1", titel: "Les 1 · Liters en kubieke meters", sub: "l × b × h · 1 dm³ = 1 L · 1 m³ = 1.000 L" },
        { hash: "mi-2", titel: "Les 2 · cc en milliliters",        sub: "1 ml = 1 cm³ = 1 cc · 1 L = 1.000 ml" }
      ]
    }
  },
  {
    periode: "Periode 2 · Oriëntatie in de twee- en driedimensionale wereld",
    week: 3,
    map: "3d-naar-2d-niveau-3",
    lessen: {
      st: [ { hash: "st", titel: "3D naar 2D", sub: "plattegrond · coördinaten · schaal 1 : 100" } ]
    }
  },
  {
    periode: "Periode 2 · Verhoudingen herkennen en gebruiken",
    week: 4,
    map: "verhoudingen",
    lessen: {
      mi: [
        { hash: "mi-1", titel: "Les 1 · Het woordje per",       sub: "per · vaste verbanden · verhoudingstabel" },
        { hash: "mi-2", titel: "Les 2 · Vaste verhoudingen",    sub: "in verhouding vergelijken · 1 op de 4" }
      ]
    }
  },
  {
    periode: "Periode 2 · Verhoudingen herkennen en gebruiken",
    week: 4,
    map: "verhoudingen-niveau-3",
    lessen: {
      st: [ { hash: "st", titel: "Verhoudingen 1", sub: "per · verhoudingstabel · 1 : 3 = 1 op de 4" } ]
    }
  },
  {
    periode: "Periode 2 · Oriëntatie in de twee- en driedimensionale wereld",
    week: 3,
    map: "2d-3d-niveau-4-se",
    lessen: {
      se: [ { hash: "se", titel: "2D/3D", sub: "schaal · plattegrond · oppervlakte × schaal × schaal" } ]
    }
  },
  {
    periode: "Periode 2 · Oriëntatie in de twee- en driedimensionale wereld",
    week: 3,
    map: "2d-3d-niveau-4-sd",
    lessen: {
      sd: [ { hash: "sd-en", titel: "2D/3D", sub: "schaal · plattegrond · (x, y) op een scherm", en: "scale · floor plan · coordinates" } ]
    }
  },
  {
    periode: "Periode 2 · Verhoudingen herkennen en gebruiken",
    week: 4,
    map: "verhoudingen-niveau-4-se",
    lessen: {
      se: [ { hash: "se", titel: "Verhoudingen 1", sub: "per · verhoudingstabel · 3 : 1 en 1 op de 8" } ]
    }
  },
  {
    periode: "Periode 2 · Verhoudingen herkennen en gebruiken",
    week: 4,
    map: "verhoudingen-niveau-4-sd",
    lessen: {
      sd: [ { hash: "sd-en", titel: "Verhoudingen 1", sub: "per · beeldverhouding · 1 : 23 = 1 op de 24", en: "ratio · aspect ratio · conversion rate" } ]
    }
  },
  {
    periode: "Periode 2 · Verhoudingen herkennen en gebruiken",
    week: 5,
    map: "verhoudingen-2-niveau-2",
    lessen: {
      mi: [
        { hash: "mi-1", titel: "Les 1 · Prijs per eenheid",          sub: "kiloprijs · per stuk · eenheid gelijk maken" },
        { hash: "mi-2", titel: "Les 2 · Brandstofverbruik en snelheid", sub: "1 op 15 · km/u · ½ uur = 30 min" }
      ]
    }
  },
  {
    periode: "Periode 2 · Procenten gebruiken",
    week: 6,
    map: "procenten-niveau-2",
    lessen: {
      mi: [
        { hash: "mi-1", titel: "Les 1 · 100% en 1%",     sub: "100% = het geheel · 1% = : 100 · % van" },
        { hash: "mi-2", titel: "Les 2 · Korting en btw", sub: "50% · 25% · 10% · korting eraf · btw 21% erbij" }
      ]
    }
  }
];
