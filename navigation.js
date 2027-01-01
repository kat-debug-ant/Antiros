/* Shared navigation and local site search. */
(() => {
  "use strict";
  const records = [
["Encyklopedie Antirōsu", "encyklopedie.html", "Kaeli magie šamanismus flóra historie kultura"],
["Maqūri", "bestiar.html#maquri", "Fauna Bestiář"],["Qarümi", "bestiar.html#qarumi", "Fauna Bestiář"],["Leqavir", "bestiar.html#leqavir", "Fauna Bestiář"],["Zhaelmor", "bestiar.html#zhaelmor", "Fauna Bestiář"],["Smaragdový okřídlenec", "bestiar.html#smaragdovy-okridlenec", "Fauna Bestiář"],
["Náqiri ka", "nyvare.html", "Chybíš mi Nyvarë I miss you"],

["Kariéra","projekt.html#kariera","Práce spolupráce"],["Novinky","projekt.html#novinky","Vývojový deník"],["Roadmapa","projekt.html#roadmapa","Plány"],["Podpora","podpora.html","FAQ Kontakt Nahlásit chybu"],["Právní informace","informace.html","Autorská práva Ochrana osobních údajů"],["Katalog 2027","eshop.html#rocni-katalog","Novinky produkty"],
  ["O autorce","autorka.html","Pseudonym, příběh, vize, sociální sítě"],
  [
    "Domů",
    "index.html",
    "Úvod"
  ],
  [
    "Vesmír",
    "vesmir.html",
    "Kyr’shaol Thar’kael dvě slunce planety"
  ],
  [
    "Interaktivní atlas",
    "atlas.html?v=22",
    "Mapa Vhaşarïm geografie"
  ],
  [
    "12 biomů",
    "biomy-index.html",
    "Svět"
  ],
  [
    "Ayru",
    "ayru.html",
    "Anatomie Kaeli pouta"
  ],
  [
    "36 kmenů",
    "kmeny-index.html",
    "Ayru kronika"
  ],
  [
    "Bestiář",
    "bestiar.html",
    "Fauna Piluin zvířata"
  ],
  [
    "Nyvarë",
    "nyvare.html",
    "Slovník jazyk"
  ],
  [
    "Kalendář",
    "kalendar.html",
    "Čas"
  ],
  [
    "Kmenový test",
    "kmenovy-test.html",
    "Komunita"
  ],
  [
    "E-shop",
    "eshop.html",
    "Obchod produkty Piluin"
  ],
  [
    "Můj účet",
    "ucet.html",
    "Přihlášení registrace"
  ],
  [
    "Můj profil Ayru",
    "profil.html",
    "Postava oblíbené achievementy"
  ],
  [
    "Şivrűa",
    "sivrua.html",
    "Biom · Džungle"
  ],
  [
    "Aqçuarïn",
    "aquarin.html",
    "Biom · Oceán"
  ],
  [
    "Shaqaar",
    "shaqaar.html",
    "Biom · Poušť"
  ],
  [
    "Luravai",
    "luravai.html",
    "Biom · Létající ostrovy"
  ],
  [
    "Muruven",
    "muruven.html",
    "Biom · Mokřady"
  ],
  [
    "Vhalmir",
    "vhalmir.html",
    "Biom · Led"
  ],
  [
    "Møthaña",
    "mothana.html",
    "Biom · Hory"
  ],
  [
    "Velrahn",
    "velrahn.html",
    "Biom · Jeskyně"
  ],
  [
    "Ishvara",
    "ishvara.html",
    "Biom · Tropické ostrovy"
  ],
  [
    "Dravari",
    "dravari.html",
    "Biom · Planiny"
  ],
  [
    "Tzhorin",
    "tzhorin.html",
    "Biom · Vulkanismus"
  ],
  [
    "Veyran",
    "veyran.html",
    "Biom · Větrné stepi"
  ],
  [
    "Eshavë",
    "eshave.html",
    "Kmen Ayru · Şivrűa"
  ],
  [
    "Noruai",
    "noruai.html",
    "Kmen Ayru · Şivrűa"
  ],
  [
    "Tëlyra",
    "telyra.html",
    "Kmen Ayru · Şivrűa"
  ],
  [
    "Meïlë",
    "meile.html",
    "Kmen Ayru · Aqçuarïn"
  ],
  [
    "Oqîrra",
    "oqirra.html",
    "Kmen Ayru · Aqçuarïn"
  ],
  [
    "Uraqo",
    "uraqo.html",
    "Kmen Ayru · Aqçuarïn"
  ],
  [
    "Aşurë",
    "asure.html",
    "Kmen Ayru · Shaqaar"
  ],
  [
    "Khevai",
    "khevai.html",
    "Kmen Ayru · Shaqaar"
  ],
  [
    "Atąro",
    "ataro.html",
    "Kmen Ayru · Shaqaar"
  ],
  [
    "Påmyrė",
    "pamyre.html",
    "Kmen Ayru · Luravai"
  ],
  [
    "Alqëri",
    "alqeri.html",
    "Kmen Ayru · Luravai"
  ],
  [
    "Awyarai",
    "awyarai.html",
    "Kmen Ayru · Luravai"
  ],
  [
    "Evrashi",
    "evrashi.html",
    "Kmen Ayru · Muruven"
  ],
  [
    "Talumo",
    "talumo.html",
    "Kmen Ayru · Muruven"
  ],
  [
    "Nqavë",
    "nqave.html",
    "Kmen Ayru · Muruven"
  ],
  [
    "Qirnau",
    "qirnau.html",
    "Kmen Ayru · Vhalmir"
  ],
  [
    "Sëlyon",
    "selyon.html",
    "Kmen Ayru · Vhalmir"
  ],
  [
    "Avrûq",
    "avruq.html",
    "Kmen Ayru · Vhalmir"
  ],
  [
    "Ravësh",
    "ravesh.html",
    "Kmen Ayru · Møthaña"
  ],
  [
    "Onqari",
    "onqari.html",
    "Kmen Ayru · Møthaña"
  ],
  [
    "Tëlqû",
    "telqu.html",
    "Kmen Ayru · Møthaña"
  ],
  [
    "Umorë",
    "umore.html",
    "Kmen Ayru · Velrahn"
  ],
  [
    "Qeïsha",
    "qeisha.html",
    "Kmen Ayru · Velrahn"
  ],
  [
    "Varnu",
    "varnu.html",
    "Kmen Ayru · Velrahn"
  ],
  [
    "Lomai",
    "lomai.html",
    "Kmen Ayru · Ishvara"
  ],
  [
    "Eshqë",
    "eshqe.html",
    "Kmen Ayru · Ishvara"
  ],
  [
    "Pavûra",
    "pavura.html",
    "Kmen Ayru · Ishvara"
  ],
  [
    "Sëranu",
    "seranu.html",
    "Kmen Ayru · Dravari"
  ],
  [
    "Wertuû",
    "wertuu.html",
    "Kmen Ayru · Dravari"
  ],
  [
    "Pawmia",
    "pawmia.html",
    "Kmen Ayru · Dravari"
  ],
  [
    "Haoru",
    "haoru.html",
    "Kmen Ayru · Tzhorin"
  ],
  [
    "Ishnëq",
    "ishneq.html",
    "Kmen Ayru · Tzhorin"
  ],
  [
    "Kavûri",
    "kavuri.html",
    "Kmen Ayru · Tzhorin"
  ],
  [
    "Savaï",
    "savai.html",
    "Kmen Ayru · Veyran"
  ],
  [
    "Përona",
    "perona.html",
    "Kmen Ayru · Veyran"
  ],
  [
    "Yarqel",
    "yarqel.html",
    "Kmen Ayru · Veyran"
  ]
];
  const head = document.querySelector('.ant-nav');
  if (!head) return;
  const nav = head.querySelector('.ant-nav__links');
  const mobile = head.querySelector('.ant-nav__mobile');
  const triggers = [...head.querySelectorAll('.ant-nav__trigger')];
  const mq = window.matchMedia('(max-width:1180px)');
  const panelFor = t => document.getElementById(t.getAttribute('aria-controls'));
  function closeMenus(except) {
    triggers.forEach(t => {
      if (t !== except) {
        t.setAttribute('aria-expanded','false');
        panelFor(t).hidden = true;
      }
    });
  }
  function closeMobile() {
    nav.classList.remove('is-open');
    mobile.setAttribute('aria-expanded','false');
    mobile.setAttribute('aria-label','Otevřít menu');
    closeMenus();
  }
  mobile.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    mobile.setAttribute('aria-expanded',String(open));
    mobile.setAttribute('aria-label',open ? 'Zavřít menu' : 'Otevřít menu');
    if (!open) closeMenus();
  });
  triggers.forEach(t => {
    t.addEventListener('click', () => {
      const open = t.getAttribute('aria-expanded') !== 'true';
      closeMenus(t);
      t.setAttribute('aria-expanded',String(open));
      panelFor(t).hidden = !open;
    });
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        closeMenus(t);
        t.setAttribute('aria-expanded','true');
        panelFor(t).hidden = false;
        panelFor(t).querySelector('a')?.focus();
      }
    });
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMobile(); });
  document.addEventListener('click', e => { if (!head.contains(e.target)) closeMobile(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const opened = triggers.find(t => t.getAttribute('aria-expanded') === 'true');
    if (opened) { closeMenus(); opened.focus(); }
    else if (nav.classList.contains('is-open')) { closeMobile(); mobile.focus(); }
  });
  mq.addEventListener('change',closeMobile);
  const cart = head.querySelector('[data-ant-cart]');
  if(cart) cart.hidden = true;
  cart?.addEventListener('click', e => {
    const original = document.getElementById('openShopCart');
    if (original) { e.preventDefault(); closeMobile(); original.click(); }
  });
  const button = head.querySelector('[data-ant-search]');
  const dialog = document.createElement('dialog');
  dialog.className = 'ant-search';
  dialog.setAttribute('aria-labelledby','ant-search-title');
  dialog.innerHTML = '<div class="ant-search__head"><h2 id="ant-search-title">Prozkoumej Antirōs</h2><button class="ant-search__close" type="button" aria-label="Zavřít vyhledávání">×</button></div><label for="ant-search-input">Hledej stránku, tvora, biom, kmen nebo produkt</label><input id="ant-search-input" type="search" autocomplete="off" placeholder="Např. Piluin, Şivrűa, Kaeli…"><p class="ant-search__status" aria-live="polite"></p><div class="ant-search__results"></div>';
  document.body.append(dialog);
  const input = dialog.querySelector('input'), results = dialog.querySelector('.ant-search__results'), status = dialog.querySelector('.ant-search__status');
  const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/ł/g,'l').replace(/[’‘']/g,'');
  function render() {
    const q = normalize(input.value.trim());
    const words = q.split(/\s+/).filter(Boolean);
    const products = q ? (window.ANTIROS_SHOP?.products || []).map(p=>[p.name,'eshop.html?produkt='+encodeURIComponent(p.id),'Produkt · '+p.theme]) : [];
    const matches = [...records,...products].filter(r=>words.every(w=>normalize(window.AntI18n?.search(r) || r.join(' ')).includes(w)));
    if(q) matches.sort((a,b)=>Number(normalize(b[0]).startsWith(q))-Number(normalize(a[0]).startsWith(q)));
    const shown = q ? matches.slice(0,80) : records.filter(r=>['index.html','atlas.html?v=22','biomy-index.html','ayru.html','bestiar.html','nyvare.html','encyklopedie.html','eshop.html'].includes(r[1])).slice(0,8);
    results.replaceChildren();
    status.textContent = q ? (matches.length ? matches.length+' nalezených stránek' : 'Nic jsme nenašli. Zkus jiné slovo.') : 'Oblíbené sekce';
    shown.forEach(([name,href,kind]) => {
      const a = document.createElement('a');
      a.href=href;
      const title=document.createElement('span');title.textContent=name;
      const info=document.createElement('small');info.textContent=kind;
      a.append(title,info);results.append(a);
    });
  }
  input.addEventListener('input',render);
  button.addEventListener('click', () => { closeMobile(); input.value='';render();dialog.showModal();input.focus(); });
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{ if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();} });
  dialog.addEventListener('close',()=>button.focus());
})();
