(function () {
  const ONDERDELEN = [
    { sleutel: "woorden",  naam: "Moeilijke woorden", icoon: "site/icoon-woorden.png" },
    { sleutel: "huiswerk", naam: "Huiswerk",          icoon: "site/icoon-huiswerk.png" },
    { sleutel: "oefenen",  naam: "Extra oefenen",     icoon: "site/icoon-oefenen.png" },
    { sleutel: "filmpjes", naam: "Filmpjes",          icoon: null },
  ];
  const PLAY = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="9" width="40" height="30" rx="6" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M20 17v14l12-7z" fill="currentColor"/></svg>';

  const doel = document.getElementById("lessen");

  function maak(tag, klasse, tekst) {
    const el = document.createElement(tag);
    if (klasse) el.className = klasse;
    if (tekst) el.textContent = tekst;
    return el;
  }

  LESSEN.forEach(function (les) {
    const det = maak("details", "les");
    det.name = "les"; // maar één les tegelijk open
    det.id = "les-" + les.nr;
    const sum = maak("summary");
    sum.innerHTML = '<span class="nr">' + les.nr + '</span><span>Les ' + les.nr + '</span>';
    det.appendChild(sum);

    const inhoud = maak("div", "inhoud");
    ONDERDELEN.forEach(function (o) {
      const items = les[o.sleutel] || [];
      const blok = maak("section", "blok");
      const kop = maak("h2");
      if (o.icoon) {
        const img = maak("img");
        img.src = o.icoon; img.alt = ""; img.width = 40; img.height = 40;
        kop.appendChild(img);
      } else {
        const s = maak("span", "svg"); s.innerHTML = PLAY; kop.appendChild(s);
      }
      kop.appendChild(document.createTextNode(o.naam));
      blok.appendChild(kop);

      if (!items.length) {
        blok.appendChild(maak("p", "leeg", "Nog geen materiaal"));
      } else {
        const ul = maak("ul");
        items.forEach(function (it) {
          const li = maak("li");
          const a = maak("a", null, it.titel);
          a.href = it.link;
          if (/^https?:/.test(it.link)) { a.target = "_blank"; a.rel = "noopener"; }
          li.appendChild(a); ul.appendChild(li);
        });
        blok.appendChild(ul);
      }
      inhoud.appendChild(blok);
    });
    det.appendChild(inhoud);
    doel.appendChild(det);
  });

  // Open een les via de link, bv. index.html#les-3
  const open = document.getElementById(location.hash.slice(1));
  if (open && open.tagName === "DETAILS") open.open = true;
})();
