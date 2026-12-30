/* ============================================================
   INHOUD: pas hier behandelingen, het aanbod en de boekingslink aan.
   Dit bestand wordt gedeeld door de Nederlandse, Engelse (/en/) en
   Turkse (/tr/) pagina.
   Er worden bewust geen prijzen getoond: klanten vragen een voorstel
   aan via WhatsApp of e-mail.
   ============================================================ */
const BOEKEN_URL = "https://widget.treatwell.nl/salon/509117/menu/";

const BEHANDELINGEN = [
  {naam:"Gellak", id:"gellak", foto:"gellak.jpg", tekst:"Wekenlang glanzende nagels zonder beschadigingen. Gellak wordt dun op je eigen nagel aangebracht en is direct droog."},
  {naam:"BIAB", id:"biab", foto:"biab.jpg", tekst:"Builder in a Bottle geeft je natuurlijke nagel extra stevigheid, zodat je eigen nagels mooi kunnen groeien."},
  {naam:"Gelnagels", id:"gelnagels", foto:"gelnagels.jpg", tekst:"Een verlenging of versteviging met gel, in de vorm en lengte die bij jou past. Soepel, sterk en natuurlijk."},
  {naam:"Acrylnagels", id:"acryl", foto:"acryl.jpg", tekst:"Stevige, strakke nagels met een lange houdbaarheid. Ideaal als je van lengte en een uitgesproken vorm houdt."},
  {naam:"Nail Art", id:"nailart", foto:"nailart.jpg", tekst:"Van een subtiele French of babyboomer tot een uniek ontwerp met steentjes, chrome of handgeschilderde details."},
  {naam:"Manicure", id:"manicure", foto:"manicure.jpg", tekst:"Vijlen, nagelriemen verzorgen en een voedende afwerking voor zachte handen en gezonde, verzorgde nagels."}
];

const AANBOD = [
  {groep:"Gellak", items:[
    {naam:"Gellak"},
    {naam:"Gellak French"},
    {naam:"Gellak verwijderen"}
  ]},
  {groep:"BIAB", items:[
    {naam:"BIAB nieuwe set"},
    {naam:"BIAB nabehandeling", toelichting:"binnen 3-4 weken"}
  ]},
  {groep:"Gelnagels", items:[
    {naam:"Nieuwe set gel"},
    {naam:"Opvullen gel", toelichting:"binnen 3-4 weken"}
  ]},
  {groep:"Acrylnagels", items:[
    {naam:"Nieuwe set acryl"},
    {naam:"Opvullen acryl", toelichting:"binnen 3-4 weken"}
  ]},
  {groep:"Manicure", items:[
    {naam:"Manicure"},
    {naam:"Manicure met gellak"}
  ]},
  {groep:"Extra's", items:[
    {naam:"Nail art", toelichting:"per nagel"},
    {naam:"Nagelreparatie", toelichting:"per nagel"},
    {naam:"Kunstnagels verwijderen"}
  ]}
];
/* ============================================================ */

/* ============================================================
   VERTALINGEN van behandelingen en aanbod, met de Nederlandse tekst
   als sleutel. Wijzig je hierboven een naam of tekst, pas die hier
   ook aan. Ontbreekt een vertaling, dan wordt Nederlands getoond.
   De vaste paginateksten staan in index.html, en/index.html en
   tr/index.html.
   ============================================================ */
const DATA = {
  en: {
    "Gellak":"Gel polish", "Gelnagels":"Gel nails", "Acrylnagels":"Acrylic nails", "Extra's":"Extras",
    "Wekenlang glanzende nagels zonder beschadigingen. Gellak wordt dun op je eigen nagel aangebracht en is direct droog.":"Glossy nails for weeks without chipping. Gel polish is applied thinly to your own nail and is dry straight away.",
    "Builder in a Bottle geeft je natuurlijke nagel extra stevigheid, zodat je eigen nagels mooi kunnen groeien.":"Builder in a Bottle gives your natural nail extra strength, so your own nails can grow beautifully.",
    "Een verlenging of versteviging met gel, in de vorm en lengte die bij jou past. Soepel, sterk en natuurlijk.":"An extension or overlay in gel, in the shape and length that suits you. Flexible, strong and natural.",
    "Stevige, strakke nagels met een lange houdbaarheid. Ideaal als je van lengte en een uitgesproken vorm houdt.":"Strong, sleek nails that last. Ideal if you love length and a bold shape.",
    "Van een subtiele French of babyboomer tot een uniek ontwerp met steentjes, chrome of handgeschilderde details.":"From a subtle French or baby boomer to a unique design with gems, chrome or hand-painted details.",
    "Vijlen, nagelriemen verzorgen en een voedende afwerking voor zachte handen en gezonde, verzorgde nagels.":"Filing, cuticle care and a nourishing finish for soft hands and healthy, well-groomed nails.",
    "Gellak French":"French gel polish", "Gellak verwijderen":"Gel polish removal",
    "BIAB nieuwe set":"BIAB new set", "BIAB nabehandeling":"BIAB infill", "binnen 3-4 weken":"within 3-4 weeks",
    "Nieuwe set gel":"New set gel", "Opvullen gel":"Gel infill", "Nieuwe set acryl":"New set acrylic", "Opvullen acryl":"Acrylic infill",
    "Manicure met gellak":"Manicure with gel polish", "Nail art":"Nail art", "per nagel":"per nail",
    "Nagelreparatie":"Nail repair", "Kunstnagels verwijderen":"Removal of artificial nails"
  },
  tr: {
    "Gellak":"Kalıcı oje", "Gelnagels":"Jel tırnak", "Acrylnagels":"Akrilik tırnak", "Manicure":"Manikür", "Extra's":"Ekstralar",
    "Wekenlang glanzende nagels zonder beschadigingen. Gellak wordt dun op je eigen nagel aangebracht en is direct droog.":"Haftalarca parlak kalan, soyulmayan tırnaklar. Kalıcı oje kendi tırnağınıza ince bir kat olarak uygulanır ve hemen kurur.",
    "Builder in a Bottle geeft je natuurlijke nagel extra stevigheid, zodat je eigen nagels mooi kunnen groeien.":"Builder in a Bottle doğal tırnağınıza ekstra dayanıklılık verir; böylece kendi tırnaklarınız sağlıklı şekilde uzar.",
    "Een verlenging of versteviging met gel, in de vorm en lengte die bij jou past. Soepel, sterk en natuurlijk.":"Size uygun şekil ve uzunlukta jel ile uzatma veya güçlendirme. Esnek, sağlam ve doğal.",
    "Stevige, strakke nagels met een lange houdbaarheid. Ideaal als je van lengte en een uitgesproken vorm houdt.":"Uzun süre dayanan sağlam ve düzgün tırnaklar. Uzunluğu ve belirgin bir şekli sevenler için ideal.",
    "Van een subtiele French of babyboomer tot een uniek ontwerp met steentjes, chrome of handgeschilderde details.":"Sade bir French veya babyboomer'dan taşlı, krom veya elle boyanmış detaylı özgün tasarımlara kadar.",
    "Vijlen, nagelriemen verzorgen en een voedende afwerking voor zachte handen en gezonde, verzorgde nagels.":"Törpüleme, tırnak eti bakımı ve besleyici bir bitiş; yumuşak eller ve sağlıklı, bakımlı tırnaklar için.",
    "Gellak French":"French kalıcı oje", "Gellak verwijderen":"Kalıcı oje çıkarma",
    "BIAB nieuwe set":"BIAB yeni set", "BIAB nabehandeling":"BIAB dolgu", "binnen 3-4 weken":"3-4 hafta içinde",
    "Nieuwe set gel":"Jel yeni set", "Opvullen gel":"Jel dolgu", "Nieuwe set acryl":"Akrilik yeni set", "Opvullen acryl":"Akrilik dolgu",
    "Manicure met gellak":"Kalıcı ojeli manikür", "Nail art":"Nail art", "per nagel":"tırnak başına",
    "Nagelreparatie":"Tırnak tamiri", "Kunstnagels verwijderen":"Takma tırnak çıkarma"
  }
};

const TEKST = {
  "nl": {
    "lees_meer": "Lees meer",
    "deel": "Deel deze pagina",
    "deel_via": "Deel via",
    "gekopieerd": "Link gekopieerd. Plak hem in je Instagram-bericht of -story."
  },
  "en": {
    "lees_meer": "Read more",
    "deel": "Share this page",
    "deel_via": "Share via",
    "gekopieerd": "Link copied. Paste it into your Instagram message or story."
  },
  "tr": {
    "lees_meer": "Devamını oku",
    "deel": "Bu sayfayı paylaş",
    "deel_via": "Şununla paylaş:",
    "gekopieerd": "Bağlantı kopyalandı. Instagram mesajınıza veya hikâyenize yapıştırın."
  }
};
/* ============================================================ */

const BASIS = document.currentScript.src.replace(/site\.js.*$/, "");
const taal = TEKST[document.documentElement.lang] ? document.documentElement.lang : "nl";

// oude links (?lang=en / ?lang=tr) doorsturen naar de eigen pagina
const oud = new URLSearchParams(location.search).get("lang");
if (taal === "nl" && (oud === "en" || oud === "tr")) location.replace(oud + "/" + location.hash);

const ui = k => TEKST[taal][k];
const dt = t => (DATA[taal] && DATA[taal][t]) || t;
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

document.getElementById("kaarten").innerHTML = BEHANDELINGEN.map(b => `
  <article class="kaart in">
    <div class="kaart__beeld"><img src="${BASIS}${b.foto}" alt="${esc(dt(b.naam))}" loading="lazy" width="800" height="800"></div>
    <div class="kaart__tekst"><h3>${esc(dt(b.naam))}</h3><p>${esc(dt(b.tekst))}</p><a class="kaart__meer" href="#${b.id}" aria-label="${esc(ui("lees_meer"))}: ${esc(dt(b.naam))}">${esc(ui("lees_meer"))}</a></div>
  </article>`).join("");

const helft = Math.ceil(AANBOD.length / 2);
const kolom = groepen => `<div>${groepen.map(g => `
  <div class="groep in"><h3>${esc(dt(g.groep))}</h3><ul>${g.items.map(i => `
    <li>${esc(dt(i.naam))}${i.toelichting ? `<small>${esc(dt(i.toelichting))}</small>` : ""}</li>`).join("")}
  </ul></div>`).join("")}</div>`;
document.getElementById("aanbodlijst").innerHTML = kolom(AANBOD.slice(0, helft)) + kolom(AANBOD.slice(helft));

document.querySelectorAll(".js-online").forEach(a => { a.href = BOEKEN_URL; a.target = "_blank"; a.rel = "noopener"; });

/* ============================================================
   AFSPRAAKFORMULIER
   De knoppen "Afspraak" openen dit formulier. De aanvraag wordt niet
   opgeslagen: hij opent WhatsApp of het mailprogramma van de klant
   met een ingevuld bericht aan onderstaand nummer / e-mailadres.
   ============================================================ */
const WHATSAPP_NR = "31627134043";
const AFSPRAAK_MAIL = "info@zelihabeauty.nl";

const FORMULIER = {
  nl: {titel:"Afspraak aanvragen", intro:"Vul je gegevens in en verstuur je aanvraag via WhatsApp of e-mail. Zeliha neemt contact met je op om de afspraak te bevestigen.",
       naam:"Naam", tel:"Telefoonnummer", beh:"Behandeling", kies:"Kies een behandeling", anders:"Anders / weet ik nog niet",
       datum:"Voorkeursdatum", tijd:"Voorkeurstijd", tijd_ph:"bijv. 's ochtends of na 16:00", opm:"Opmerking", opm_ph:"Bijvoorbeeld gewenste kleur, vorm of een vraag",
       wa:"Verstuur via WhatsApp", mail:"Verstuur via e-mail", sluit:"Sluiten", verplicht:"verplicht",
       noot:"Je aanvraag is pas definitief na bevestiging. Je gegevens worden niet op deze website opgeslagen; je verstuurt ze zelf via WhatsApp of je e-mailprogramma.",
       klaar_wa:"WhatsApp wordt geopend. Druk daar op verzenden om je aanvraag te versturen.", klaar_mail:"Je e-mailprogramma wordt geopend. Druk daar op verzenden om je aanvraag te versturen.",
       online:"Liever direct een tijd kiezen? Boek online"},
  en: {titel:"Request an appointment", intro:"Fill in your details and send your request via WhatsApp or email. Zeliha will contact you to confirm the appointment.",
       naam:"Name", tel:"Phone number", beh:"Treatment", kies:"Choose a treatment", anders:"Other / not sure yet",
       datum:"Preferred date", tijd:"Preferred time", tijd_ph:"e.g. in the morning or after 4 pm", opm:"Comment", opm_ph:"For example preferred colour, shape or a question",
       wa:"Send via WhatsApp", mail:"Send via email", sluit:"Close", verplicht:"required",
       noot:"Your request is only final after confirmation. Your details are not stored on this website; you send them yourself via WhatsApp or your email app.",
       klaar_wa:"WhatsApp is opening. Press send there to submit your request.", klaar_mail:"Your email app is opening. Press send there to submit your request.",
       online:"Prefer to pick a time right away? Book online"},
  tr: {titel:"Randevu talebi", intro:"Bilgilerinizi doldurun ve talebinizi WhatsApp veya e-posta ile gönderin. Zeliha randevuyu onaylamak için sizinle iletişime geçecektir.",
       naam:"Ad soyad", tel:"Telefon numarası", beh:"İşlem", kies:"Bir işlem seçin", anders:"Diğer / henüz bilmiyorum",
       datum:"Tercih edilen tarih", tijd:"Tercih edilen saat", tijd_ph:"örn. sabah veya 16:00'dan sonra", opm:"Not", opm_ph:"Örneğin istediğiniz renk, şekil veya bir soru",
       wa:"WhatsApp ile gönder", mail:"E-posta ile gönder", sluit:"Kapat", verplicht:"zorunlu",
       noot:"Talebiniz ancak onaylandıktan sonra kesinleşir. Bilgileriniz bu sitede saklanmaz; WhatsApp veya e-posta uygulamanız üzerinden kendiniz gönderirsiniz.",
       klaar_wa:"WhatsApp açılıyor. Talebinizi göndermek için orada gönder tuşuna basın.", klaar_mail:"E-posta uygulamanız açılıyor. Talebinizi göndermek için orada gönder tuşuna basın.",
       online:"Hemen bir saat seçmek ister misiniz? Online randevu"}
};
/* ============================================================ */

const f = FORMULIER[taal];
const dlg = document.createElement("dialog");
dlg.className = "afspraak";
dlg.setAttribute("aria-labelledby", "afspraakTitel");
dlg.innerHTML = `
  <form id="afspraakForm" novalidate>
    <button type="button" class="afspraak__x" aria-label="${esc(f.sluit)}">&times;</button>
    <h2 id="afspraakTitel">${esc(f.titel)}</h2>
    <p class="afspraak__intro">${esc(f.intro)}</p>
    <label>${esc(f.naam)} <em>*</em><input name="naam" type="text" autocomplete="name" required maxlength="80"></label>
    <label>${esc(f.tel)} <em>*</em><input name="tel" type="tel" autocomplete="tel" inputmode="tel" required maxlength="20" pattern="[0-9+\\s\\(\\)\\-]{8,20}"></label>
    <label>${esc(f.beh)} <em>*</em><select name="beh" required>
      <option value="">${esc(f.kies)}</option>
      ${BEHANDELINGEN.map(b => `<option value="${esc(b.naam)}">${esc(dt(b.naam))}</option>`).join("")}
      <option value="Anders / weet ik nog niet">${esc(f.anders)}</option>
    </select></label>
    <div class="afspraak__rij">
      <label>${esc(f.datum)}<input name="datum" type="date"></label>
      <label>${esc(f.tijd)}<input name="tijd" type="text" maxlength="60" placeholder="${esc(f.tijd_ph)}"></label>
    </div>
    <label>${esc(f.opm)}<textarea name="opm" rows="3" maxlength="500" placeholder="${esc(f.opm_ph)}"></textarea></label>
    <p class="afspraak__fout" role="alert" hidden></p>
    <div class="afspraak__knoppen">
      <button type="button" class="btn" data-via="wa">${esc(f.wa)}</button>
      <button type="button" class="btn btn--creme" data-via="mail">${esc(f.mail)}</button>
    </div>
    <p class="afspraak__klaar" role="status" hidden></p>
    <p class="afspraak__noot">${esc(f.noot)}</p>
    <p class="afspraak__noot"><a href="${BOEKEN_URL}" target="_blank" rel="noopener">${esc(f.online)}</a></p>
  </form>`;
document.body.appendChild(dlg);
const form = dlg.querySelector("form");
const vandaag = new Date(); vandaag.setMinutes(vandaag.getMinutes() - vandaag.getTimezoneOffset());
form.datum.min = vandaag.toISOString().slice(0, 10);

function openAfspraak(e) {
  e.preventDefault();
  dlg.querySelector(".afspraak__klaar").hidden = true;
  dlg.querySelector(".afspraak__fout").hidden = true;
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  form.naam.focus();
}
document.querySelectorAll(".js-afspraak").forEach(a => { a.setAttribute("role", "button"); a.addEventListener("click", openAfspraak); });
dlg.querySelector(".afspraak__x").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });   // klik naast het formulier

function bericht() {
  const d = form.datum.value ? form.datum.value.split("-").reverse().join("-") : "";
  const regels = [
    "Afspraakaanvraag via zeliha-nails.nl",
    "",
    "Naam: " + form.naam.value.trim(),
    "Telefoon: " + form.tel.value.trim(),
    "Behandeling: " + form.beh.value
  ];
  if (d) regels.push("Voorkeursdatum: " + d);
  if (form.tijd.value.trim()) regels.push("Voorkeurstijd: " + form.tijd.value.trim());
  if (form.opm.value.trim()) regels.push("Opmerking: " + form.opm.value.trim());
  if (taal !== "nl") regels.push("Taal klant: " + (taal === "en" ? "Engels" : "Turks"));
  return regels;
}
dlg.querySelectorAll("[data-via]").forEach(knop => knop.addEventListener("click", () => {
  const fout = dlg.querySelector(".afspraak__fout"), klaar = dlg.querySelector(".afspraak__klaar");
  klaar.hidden = true;
  const mis = [...form.elements].find(el => el.willValidate && !el.checkValidity());
  if (mis) {
    fout.textContent = mis.closest("label").firstChild.textContent.trim() + ": " + mis.validationMessage;
    fout.hidden = false; mis.focus(); return;
  }
  fout.hidden = true;
  const regels = bericht();
  if (knop.dataset.via === "wa") {
    window.open("https://wa.me/" + WHATSAPP_NR + "?text=" + encodeURIComponent(regels.join("\n")), "_blank", "noopener");
    klaar.textContent = f.klaar_wa;
  } else {
    location.href = "mailto:" + AFSPRAAK_MAIL + "?subject=" + encodeURIComponent("Afspraakaanvraag " + form.naam.value.trim()) + "&body=" + encodeURIComponent(regels.join("\r\n"));
    klaar.textContent = f.klaar_mail;
  }
  klaar.hidden = false;
}));
document.getElementById("jaar").textContent = new Date().getFullYear();

// "Lees meer": klap de uitleg van de behandeling open
function openUitleg() {
  const doel = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (doel && doel.tagName === "DETAILS") { doel.open = true; doel.classList.add("zicht"); doel.scrollIntoView(); }
}
addEventListener("hashchange", openUitleg);
document.addEventListener("click", e => { const a = e.target.closest("a.kaart__meer"); if (a && location.hash === a.getAttribute("href")) openUitleg(); });
openUitleg();

/* ============================================================
   DELEN: balk boven de footer om de pagina te delen.
   Instagram heeft geen deel-link voor websites: daar opent het
   deelmenu van de telefoon, of wordt de link gekopieerd.
   ============================================================ */
const deelUrl = (document.querySelector("link[rel=canonical]") || {}).href || location.origin + location.pathname;
const deelTekst = document.title;
const deelOmschrijving = (document.querySelector("meta[name=description]") || {}).content || "";
const eu = encodeURIComponent;
const DEEL = [
  {id:"whatsapp", naam:"WhatsApp", href:"https://wa.me/?text=" + eu(deelTekst + "\n" + deelOmschrijving + "\n" + deelUrl)},
  {id:"linkedin", naam:"LinkedIn", href:"https://www.linkedin.com/sharing/share-offsite/?url=" + eu(deelUrl)},
  {id:"facebook", naam:"Facebook", href:"https://www.facebook.com/sharer/sharer.php?u=" + eu(deelUrl)},
  {id:"instagram", naam:"Instagram", href:"#"},
  {id:"email", naam:"E-mail", href:"mailto:?subject=" + eu(deelTekst) + "&body=" + eu(deelOmschrijving + "\r\n\r\n" + deelUrl)}
];
const deel = document.createElement("section");
deel.className = "deel";
deel.setAttribute("aria-label", ui("deel"));
deel.innerHTML = `<div class="wrap deel__in"><span class="deel__titel">${esc(ui("deel"))}</span><div class="deel__knoppen">${DEEL.map(d =>
  `<a href="${esc(d.href)}" data-deel="${d.id}" ${d.id === "email" || d.id === "instagram" ? "" : 'target="_blank" rel="noopener"'} aria-label="${esc(ui("deel_via"))} ${d.naam}" title="${d.naam}"><img src="${BASIS}deel/${d.id}.png" alt="${d.naam}" width="44" height="44" loading="lazy"></a>`).join("")}</div><p class="deel__melding" role="status" hidden></p></div>`;
document.querySelector("footer.voet").before(deel);
deel.querySelector("[data-deel=instagram]").addEventListener("click", async e => {
  e.preventDefault();
  const melding = deel.querySelector(".deel__melding");
  if (navigator.share) {
    try { await navigator.share({title: deelTekst, text: deelOmschrijving, url: deelUrl}); return; } catch (err) { if (err && err.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(deelUrl); }
  catch (err) { const t = document.createElement("textarea"); t.value = deelUrl; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
  melding.textContent = ui("gekopieerd"); melding.hidden = false;
});

const kop = document.getElementById("kop"), nav = document.getElementById("nav"), burger = document.getElementById("burger");
addEventListener("scroll", () => kop.classList.toggle("schaduw", scrollY > 10), {passive:true});
burger.addEventListener("click", () => burger.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("zicht"); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll(".in").forEach(el => io.observe(el));
} else document.querySelectorAll(".in").forEach(el => el.classList.add("zicht"));
