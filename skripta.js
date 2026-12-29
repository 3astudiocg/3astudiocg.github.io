const $ = id => document.getElementById(id);
const glavni = $("papir-glavni"), burger = $("burger");
const telefon = matchMedia("(max-width: 900px)");

const bezbjedno = t => String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[z]));
const slika = (s, sizes, prva) =>
  `<img src="${s.velika}" srcset="${s.mala} 900w, ${s.velika} ${s.sirina}w" sizes="${sizes}"
    width="${s.sirina}" height="${s.visina}" alt="${bezbjedno(s.opis)}" ${prva ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const mjestoGodina = p => bezbjedno([p.podaci["Lokacija"], p.podaci["Godina"]].filter(Boolean).join(", "));

/* Meni i crno-bijeli pregled projekata */
$("lista-projekata").innerHTML = PROJEKTI.map(p =>
  `<li><a href="#${p.id}">${bezbjedno(p.naziv)}<small>${mjestoGodina(p)}</small></a></li>`).join("");
$("pregled").innerHTML = PROJEKTI.map(p =>
  `<a href="#${p.id}">${slika(p.slike[0], "(max-width: 900px) 100vw, 26vw")}<strong>${bezbjedno(p.naziv)}</strong><small>${mjestoGodina(p)}</small></a>`).join("");

/* Početna: nasumična slika sa liste POCETNA, bez linka */
let zadnja;
function prikaziPocetnu() {
  const izbor = POCETNA.filter(s => s !== zadnja);
  zadnja = izbor[Math.floor(Math.random() * izbor.length)] || zadnja;
  $("s-pocetna").innerHTML = `<h1 class="skriveno">3A Studio, arhitektura</h1>${slika(zadnja, "(max-width: 900px) 180vw, 100vw", true)}`;
  $("s-pocetna").style.setProperty("--fokus", zadnja.fokus || "50%");
  $("s-pocetna").style.setProperty("--fokus-telefon", zadnja.fokusTelefon || zadnja.fokus || "50%");
}

/* Stranica jednog projekta: galerija je papir preko papira s podacima */
function prikaziProjekat(p) {
  const sljedeci = PROJEKTI[(PROJEKTI.indexOf(p) + 1) % PROJEKTI.length];
  $("s-projekat").innerHTML =
    `<div class="hrbat"><h1>${bezbjedno(p.naziv)}</h1><button id="dugme-info" type="button" aria-expanded="false" aria-controls="info">Info</button></div>
     <div class="galerija" tabindex="-1">` +
      p.slike.map((s, i) => `<figure${s.pola ? ' class="pola"' : ""}>${slika(s, s.pola ? "(max-width: 900px) 50vw, 35vw" : "(max-width: 900px) 100vw, 70vw", !i)}</figure>`).join("") +
      (sljedeci !== p ? `<a class="sljedeci" href="#${sljedeci.id}">Sljedeći projekat: ${bezbjedno(sljedeci.naziv)}, ${bezbjedno(sljedeci.podaci["Godina"])}</a>` : "") +
    `</div>
     <aside id="info" aria-label="Info o projektu">
       <h2>${bezbjedno(p.naziv)}</h2>
       ${p.opis.map(o => `<p>${bezbjedno(o)}</p>`).join("")}
       <dl>${Object.entries(p.podaci).map(([k, v]) => `<div><dt>${bezbjedno(k)}</dt><dd>${bezbjedno(v)}</dd></div>`).join("")}</dl>
     </aside>`;
  const hrbat = glavni.querySelector(".hrbat");
  hrbat.onclick = () => {
    if (!telefon.matches) postaviInfo(!$("s-projekat").classList.contains("info-otvoren"));
  };
  hrbat.onmouseenter = proviri;
  postaviInfo(false);
}
/* Prelaz mišem preko ivice: papir s infom malo izviri udesno i vrati se, galerija stoji */
let provirivanje;
function proviri() {
  if (!matchMedia("(min-width: 901px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  if ($("s-projekat").classList.contains("info-otvoren") || provirivanje?.playState === "running") return;
  provirivanje = glavni.animate([
    { width: "var(--p1)", easing: "cubic-bezier(.25,.6,.35,1)" },
    { width: "calc(var(--p1) + 24px)", offset: .4, easing: "cubic-bezier(.45,0,.3,1)" },
    { width: "var(--p1)" }
  ], 750);
}
function postaviInfo(otvoren) {
  const d = $("dugme-info");
  if (!d) return;
  $("s-projekat").classList.toggle("info-otvoren", otvoren);
  $("info").inert = !otvoren && !telefon.matches;
  d.setAttribute("aria-expanded", otvoren);
  d.textContent = otvoren ? "Zatvori" : "Info";
}
telefon.addEventListener("change", () => { postaviInfo(false); postaviMeni(location.hash === "#projekti" && !telefon.matches); });

/* Otvaranje: gornji papir klizi lijevo i otkriva projekte i meni */
function postaviMeni(otvoren) {
  document.body.classList.toggle("otvoren", otvoren);
  burger.setAttribute("aria-expanded", otvoren);
  burger.setAttribute("aria-label", otvoren ? "Zatvori meni" : "Otvori meni i projekte");
  /* na telefonu #projekti prikazuje samo papir s projektima, a meni je zaseban */
  const samoProjekti = telefon.matches && location.hash === "#projekti";
  document.body.classList.toggle("projekti", samoProjekti);
  glavni.inert = otvoren || samoProjekti;
  if (telefon.matches && !otvoren && document.body.classList.contains("na-projektu")) burger.setAttribute("aria-label", "Nazad na projekte");
  $("meni").inert = !otvoren;
  $("pregled").inert = telefon.matches ? otvoren || !samoProjekti : !otvoren;
}
const jeOtvoren = () => document.body.classList.contains("otvoren");
burger.onclick = () => {
  if (telefon.matches && !jeOtvoren() && document.body.classList.contains("na-projektu")) location.hash = "projekti";
  else postaviMeni(!jeOtvoren());
};
$("papir-projekti").onclick = () => {
  if (!telefon.matches) { if (!jeOtvoren()) postaviMeni(true); return; }
  if (location.hash !== "#projekti") location.hash = "projekti";
  else if (jeOtvoren()) postaviMeni(false);
};
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  /* logo na početnoj ne radi ništa, samo zatvori meni ako je otvoren */
  if (a.classList.contains("logo") && !$("s-pocetna").hidden && location.hash !== "#projekti") { e.preventDefault(); postaviMeni(false); return; }
  if (a.getAttribute("href") === location.hash) postaviMeni(false);
});
addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (jeOtvoren()) { postaviMeni(false); burger.focus(); } else postaviInfo(false);
});

/* Koja stranica se prikazuje: #o-nama, #kontakt, #id-projekta ili početna. #projekti otvara pregled. */
const STRANICE = { "pocetna": "3A Studio, arhitektura, Podgorica", "o-nama": "O nama", "kontakt": "Kontakt" };
function prikaziSadrzaj() {
  const h = location.hash.slice(1);
  const p = PROJEKTI.find(x => x.id === h);
  const s = p ? "projekat" : (h in STRANICE ? h : "pocetna");
  document.body.classList.toggle("na-projektu", !!p);
  if (p) prikaziProjekat(p);
  if (s === "pocetna") prikaziPocetnu();
  for (const el of glavni.querySelectorAll(":scope > section")) el.hidden = el.id !== "s-" + s;
  for (const a of $("meni").querySelectorAll("a"))
    a.getAttribute("href") === "#" + h ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  document.title = p ? p.naziv + " | 3A Studio" : s === "pocetna" ? STRANICE[s] : STRANICE[s] + " | 3A Studio";
  glavni.scrollTop = 0;
}
const pauza = ms => new Promise(r => setTimeout(r, ms));
/* čeka prvu sliku nove stranice, ali najviše 1,5 s */
const slikaSpremna = () => {
  const img = glavni.querySelector("section:not([hidden]) img");
  return img ? Promise.race([img.decode().catch(() => {}), pauza(1500)]) : Promise.resolve();
};

/* Prelaz: papir ode lijevo i nestane, projekti ostanu, pa nova stranica dođe s lijeva na desno */
let prelaz = 0;
async function promijeniStranicu() {
  const moj = ++prelaz, klase = document.body.classList;
  klase.remove("cekanje", "prvi");
  if (location.hash === "#projekti" && !telefon.matches) { klase.remove("van"); prikaziSadrzaj(); postaviMeni(true); return; }
  const vecSklonjen = jeOtvoren() || klase.contains("projekti");
  klase.add("van");
  if (!vecSklonjen && !matchMedia("(prefers-reduced-motion: reduce)").matches) await pauza(telefon.matches ? 670 : 820);
  if (moj !== prelaz) return;
  prikaziSadrzaj();
  if (location.hash === "#projekti") { postaviMeni(false); klase.remove("van"); return; }
  await slikaSpremna();
  if (moj !== prelaz) return;
  if (telefon.matches && !klase.contains("na-projektu")) $("papir-projekti").scrollTop = 0;
  postaviMeni(false);
  klase.remove("van");
  (!telefon.matches && glavni.querySelector("section:not([hidden]) > .galerija") || glavni).focus({ preventScroll: true });
}
addEventListener("hashchange", promijeniStranicu);

/* Prvo otvaranje sajta */
document.body.classList.add("cekanje");
prikaziSadrzaj();
postaviMeni(location.hash === "#projekti" && !telefon.matches);
slikaSpremna().then(() => {
  if (!document.body.classList.contains("cekanje")) return;
  document.body.classList.replace("cekanje", "prvi");
});
