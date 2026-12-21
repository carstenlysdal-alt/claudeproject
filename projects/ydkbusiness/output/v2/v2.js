(() => {
'use strict';
const C = window.CONTENT, M = window.MOCK, IMG = window.IMG;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inline = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const num = n => n.toLocaleString('da-DK');
const LEVELS = ['gratis', 'business', 'pro', 'di'];
let access = 'gratis';
try { const s = sessionStorage.getItem('y2-access'); if (LEVELS.includes(s)) access = s; } catch (_) {}
const isBiz = () => access === 'business';
const isPro = () => access === 'pro' || access === 'di';
const isDi = () => access === 'di';

/* ── Indhold samlet i ét register ─────────────────────────────── */
const A = {};
C.articles.forEach(a => A[a.id] = { ...a, pic: IMG[a.id], href: '#artikel/' + a.id });
Object.entries(M.biz).forEach(([k, a]) => A['b' + k] = {
  id: 'b' + k, style: 'Standard', cat: a.kicker, min: Math.max(1, Math.round(a.body.split(/\s+/).length / 200)), title: a.headline, deck: a.manchet, body: a.body,
  pic: { src: a.img, alt: a.alt, credit: a.credit }, href: '#artikel/b' + k, date: a.date || 'Fra version 1', sources: a.kilder });
const diStyle = { 6: 'Compass · The Thinkers', 7: 'DI Analyse' };
Object.entries(M.di).forEach(([k, a]) => A['d' + k] = {
  id: 'd' + k, di: k !== '6', style: diStyle[k] || 'Medlemscase', cat: k === '6' ? 'AI · Investering' : 'Industri · AI', min: Math.max(2, Math.round(a.body.split(/\s+/).length / 200)),
  title: a.headline, deck: a.manchet, body: a.body, pic: { src: a.img, alt: a.alt, credit: a.credit }, href: '#artikel/d' + k, date: a.date, sources: a.kilder });

/* ── Byggesten ─────────────────────────────── */
const figure = (p, eager) => p ? `<figure><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="${eager ? 'eager' : 'lazy'}"></figure>` : '';
const tags = a => `${a.pro ? '<span class="tag pro">Business Pro</span>' : ''}${a.di ? '<span class="tag di">DI-medlemmer</span>' : ''}`;
const card = (id, o = {}) => { const a = A[id]; const h = o.big ? 'h2' : 'h3';
  return `<a class="card ${o.sm ? 'sm' : ''}" href="${a.href}">${o.img ? figure(a.pic, o.big) : ''}${(a.pro || a.di || o.kicker) ? `<div class="meta">${tags(a)}${o.kicker ? `<span class="mono quiet">${esc(a.cat)}</span>` : ''}</div>` : ''}<${h}>${esc(a.title)}</${h}>${o.deck ? `<p>${esc(a.deck)}</p>` : ''}</a>`; };
const mmss = a => `${a.min} min.`;

function chart(key) {
  const c = C.charts[key]; if (!c) return '';
  return bars(c.title + (c.unit ? `, ${c.unit}` : ''), c.rows, c.src);
}
function bars(title, rows, src) {
  const max = Math.max(...rows.map(r => Math.abs(r[1])));
  return `<figure class="chart"><h3>${esc(title)}</h3>${rows.map(([l, v, hi]) => `<div class="row ${hi ? 'hi' : ''} ${v < 0 ? 'neg' : ''}"><span>${esc(l)}</span><span class="track"><i style="width:${100 * Math.abs(v) / max}%"></i></span><b>${num(v)}</b></div>`).join('')}<figcaption>Kilde: ${esc(src)}</figcaption></figure>`;
}
function body(text) {
  const out = []; let block = null;
  const flush = () => {
    if (!block) return;
    const items = block.lines.map(l => l.replace(/^- /, ''));
    if (block.type === 'bullets') out.push(`<div class="happens"><h2>${esc(block.title || 'Hvad sker der?')}</h2><ul>${items.map(i => `<li>${inline(i)}</li>`).join('')}</ul></div>`);
    else if (block.type === 'factbox') out.push(`<aside class="facts"><h3>${esc(block.title)}</h3><ul>${items.map(i => `<li>${inline(i)}</li>`).join('')}</ul></aside>`);
    else if (block.type === 'chart') {
      const cap = (block.lines.find(l => l.startsWith('caption:')) || '').slice(9);
      const rows = block.lines.filter(l => /: *-?[\d.,]+$/.test(l)).map((l, i) => { const [k, v] = l.split(/: (?=[^:]*$)/); return [k, parseFloat(v.replace(',', '.')), i === 0]; });
      if (rows.length) out.push(bars(cap.split('. Kilde:')[0] || 'Figur', rows, cap.split('Kilde: ')[1] || ''));
    }
    block = null;
  };
  String(text).split('\n').forEach(line => {
    const l = line.trim();
    let m;
    if ((m = l.match(/^::chart (\w+)$/))) out.push(chart(m[1]));
    else if ((m = l.match(/^:::(bullets|factbox|chart)\s*(.*)$/))) block = { type: m[1], title: m[2], lines: [] };
    else if (l === ':::') flush();
    else if (block) { if (l) block.lines.push(l); }
    else if (l.startsWith('## ')) out.push(`<h2>${inline(l.slice(3))}</h2>`);
    else if (l) out.push(`<p>${inline(l)}</p>`);
  });
  flush();
  return out.join('');
}
const bulletin = (b, open) => `<details class="bull" id="b-${b.id}" ${open ? 'open' : ''}><summary>${IMG[b.id] ? `<img class="thumb" src="${esc(IMG[b.id].src)}" alt="" loading="lazy" title="${esc(IMG[b.id].credit)}">` : ''}<div class="meta"><span class="mono">${esc(b.cat)}</span><span class="mono quiet">${esc(b.day)} ${b.time ? 'kl. ' + b.time : ''}</span></div><h3>${esc(b.title)}</h3><p>${esc(b.lead)}</p></summary><ul>${b.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>${IMG[b.id] ? `<p class="src">${esc(IMG[b.id].credit)} · <a href="${esc(IMG[b.id].page)}" target="_blank" rel="noopener">licens</a></p>` : ''}<p class="src">Kilde: <a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.source)}</a> · ${esc(b.org)}</p></details>`;
const today = () => C.bulletins.filter(b => b.day === 'I dag').sort((a, b) => (b.time || '0').localeCompare(a.time || '0'));

/* ── Hoved ─────────────────────────────── */
function head(route) {
  const nav = [['Politik', '#forside'], ['International', '#forside'], ['Business', '#forside'], ['Opinion', '#artikel/d6']];
  const tabs = [['Alle nyheder', '#forside'], ['»Cockpittet«', '#cockpit'], ['Business Live', '#live'], ['Notitser', '#notitser'], ['Business Pro', '#pro'], ['Industriens Stemme', '#di'], ['Formater', '#formater']];
  $('#head').innerHTML = `<div class="wrap">
  <nav class="nav" aria-label="Hovedmenu"><a class="logo" href="#forside" aria-label="Y forside">y</a><ul>${nav.map(([t, h]) => `<li><a href="${h}" ${t === 'Business' ? 'aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul><a class="burger" href="#formater" aria-label="Menu og formatoversigt">≡</a></nav>
  <div class="ticker" aria-label="Kurser, demotal"><span class="mono quiet">Demotal</span><span><b>Rockwool B</b> 489,80 <span class="up">1,28% ▲</span></span><span><b>Royal Unibrew</b> 489,80 <span class="up">1,32% ▲</span></span><span><b>Torm A</b> 245,00 <span class="down">-1,21% ▼</span></span><span><b>Tryg</b> 169,30 <span class="up">0,18% ▲</span></span><span><b>Vestas</b> 148,25 <span class="down">-0,40% ▼</span></span></div>
  <div class="sub">${isPro()
    ? `<div class="company"><b>Aagaard Jensen A/S</b><span>Hans Nielsen, salgschef · ${isDi() ? 'Business Pro + DI-medlem' : 'Business Pro'}</span></div><button class="btn" data-access="gratis">Log ud</button>`
    : isBiz()
    ? `<div class="company"><b>Aagaard Jensen A/S</b><span>Hans Nielsen, salgschef · Business</span></div><span><a class="btn fill" href="#pro"><span class="pro">Pro</span>Opgradér til Business Pro</a></span><button class="btn" data-access="gratis">Log ud</button>`
    : `<span><a class="btn fill" href="#pro"><span class="pro">Pro</span>Opgradér til Business Pro</a> <a class="btn" href="#formater">Business Pro?</a></span><button class="btn" data-access="pro">Log ind</button>`}</div>
  <nav class="tabs" aria-label="Business">${tabs.map(([t, h]) => `<a href="${h}" ${'#' + route === h ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div>`;
}

/* ── DI-boksen ─────────────────────────────── */
function diBox() {
  const items = [
    ['Analyse', '6 min.', 'Dansk industri har fået AI ind ad døren – men fabrikkerne venter stadig', '#artikel/d7'],
    ['Lyd', '1 min.', 'Hør hvorfor seks ud af ti fabrikker ikke er nået til pilotfasen', '#di/lyd'],
    ['Video', '30 sek.', 'Kun tre procent vil bruge AI til vedligehold. Se hvorfor det undrer', '#di/video'],
    ['Case', mmss(A.d1), 'Arla halverede udsvingene i produktionen med AI', '#artikel/d1'],
    ['Karrusel', '6 kort', 'Fire slags fabrikker: Hvor står din?', '#di/instagram'],
    ['Data', 'DI Analyser', 'Hvor AI skal ind: ordrer og kundeservice slår produktion', '#di/analyse']];
  return `<section class="dibox" aria-label="Industriens Stemme, indhold for DI-medlemmer"><div class="di-head"><div><h2><a href="#di">Industriens Stemme: AI</a></h2><p>Fra DI · For medlemmer · Prototype, ikke godkendt af DI</p></div><img src="${M.diLogo}" alt="Dansk Industri"></div>
  <div class="di-cols">${items.map(([k, t, h, u]) => `<a href="${u}"><span class="mono"><span>${k}</span><span>${t}</span></span><b>${esc(h)}</b></a>`).join('')}</div></section>`;
}
const locked = (name, text, blur) => `<div class="lockbox">${blur}<div class="lockover"><span class="mono">${name}</span><p>${text}</p>${isPro() ? `<a class="btn light" href="#cockpit">Åbn ${name}</a>` : '<button class="btn light" data-access="pro">Få adgang med Business Pro</button>'}</div></div>`;
const briefScenes = () => [
  { say: 'Godmorgen. Det er torsdag den 17. december, og her er Business Brief.' },
  { say: 'Energinet vil investere op mod 94 milliarder kroner i 14 nye projekter i højspændingsnettet. Godkendelser og endelige investeringsbeslutninger udestår.' },
  { say: 'Vestas har mere end fordoblet driftsoverskuddet i årets første ni måneder, men den frie pengestrøm er faldet til minus 340 millioner euro.' },
  { say: 'Folketinget har i dag sat loft over en del af virksomhedernes emballageregning. Det gælder fra nytår.' },
  { say: 'Og fra første januar får EU-landene lettere ved at støtte virksomheders investeringer i AI og innovation.' }];
const briefBar = () => `<div class="brief" data-player="brief"><button class="play"></button><div class="grow"><span class="mono">Morning Intelligence · Lyd</span><h2>Dagens brief: Energinet, Vestas og emballageregningen</h2><p data-cap>Syntetisk stemme i prototypen · ca. 1 minut</p><div class="bar"><i></i></div></div><a class="btn" href="#brief">Læs briefen</a></div>`;

/* ── Sider ─────────────────────────────── */
function front() {
  const seneste = today().map(b => `<a href="#notitser/${b.id}"><time>${b.time || 'I dag'}</time>${esc(b.title)}</a>`).join('');
  const mest = ['vestas', 'b4', 'marokko', 'b11'].map(id => `<a href="${A[id].href}">${esc(A[id].title)}</a>`).join('');
  return `<div class="wrap">
  <section class="band grid3" aria-label="Topnyheder">
    <div>${card('vestas', { big: 1, img: 1, deck: 1, kicker: 1 })}</div>
    <div>${card('marokko', { img: 1, deck: 1, kicker: 1 })}</div>
    <aside class="list"><h2>Seneste</h2>${seneste}</aside>
  </section>
  <section class="band grid3">
    <div class="stack">${card('lys', { kicker: 1 })}${card('b4', { kicker: 1 })}${card('b7', { kicker: 1 })}</div>
    <div class="stack">${card('eu-stotte', { img: 1, kicker: 1 })}${card('b11')}</div>
    <aside class="list"><h2>Mest læste</h2>${mest}</aside>
  </section>
  ${Radar.html(isPro())}
  <section class="band"><div class="sec-head"><h2>Features</h2></div><div class="row3">${['marokko', 'it-konsulenter', 'maersk'].map(id => card(id, { img: 1, deck: 1, kicker: 1 })).join('')}</div></section>
  <section class="band">${briefBar()}</section>
  <section class="band">${diBox()}</section>
  <section class="band grid3">
    <div class="stack">
      <div class="probox"><span class="mono">Y Business Pro · Intelligence</span><h3>Op mod 94 milliarder til elnettet: Hvem får ordrerne?</h3><a class="btn light" href="#pro/energinet">Følg sagen</a></div>
      ${card('seco', { img: 1, deck: 1, kicker: 1 })}
      ${locked('MarkedsMonitor', 'Nye regnskaber, ledelsesskift, kapital- og adresseændringer hos jer selv og konkurrenter.', '<div class="blur big"><span>7,4 mia.</span><span>287 mio.</span></div>')}
    </div>
    <div class="stack">
      ${locked('MedieMonitor', 'Bliv klogere på, hvordan medierne omtaler jer.', '<p class="mono quiet">BusinessInsider · Neutral</p><p class="blur">Lokal byggevirksomhed skal stå for ombygningen af byens gamle rådhus</p>')}
      ${card('b10', { img: 1 })}
      ${card('b3', { deck: 1 })}
    </div>
    <aside class="list"><h2><span class="dot"></span>Business Live</h2>${today().slice(0, 4).map(b => `<a href="#live"><time>${b.time || 'I dag'}</time>${esc(b.title)}</a>`).join('')}<a href="#live">Hele dækningen →</a></aside>
  </section>
  <section class="band"><div class="sec-head"><h2>Business Bulletin</h2><a href="#notitser">Alle notitser →</a></div><div class="bulls">${C.bulletins.map(b => bulletin(b)).join('')}</div></section>
  <section class="band row3">${['b5', 'b9', 'b1'].map(id => card(id, { img: 1, sm: 1 })).join('')}</section>
  <section class="band grid3">
    <div class="stack">${card('b6', { img: 1, sm: 1 })}${card('b2', { sm: 1 })}${card('b8', { sm: 1 })}</div>
    <a class="opinion" href="#artikel/d6" style="grid-column:span 2"><span class="mono">Compass · The Thinkers</span><h2>${esc(A.d6.title)}</h2><p>${esc(A.d6.deck)}</p></a>
  </section></div>`;
}

function article(id) {
  const a = A[id]; if (!a) return front();
  const lockedOut = a.di ? !isDi() : a.pro && !isPro();
  const points = a.points ? `<div class="happens"><h2>Hvad sker der?</h2><ul>${a.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>` : '';
  const analysis = a.style.includes('Analys');
  const full = body(a.body);
  const gate = `<div class="paywall"><div class="fade body" aria-hidden="true" inert>${full}</div><div class="lockover"><span class="mono">${a.di ? 'Dansk Industri · Medlemsadgang' : 'Business Pro'}</span><p>${a.di ? 'Historien er forbeholdt DI’s medlemmer.' : 'Læs hele analysen og se, hvad den betyder for jer.'}</p><button class="btn light" data-access="${a.di ? 'di' : 'pro'}">${a.di ? 'Bekræft DI-medlemskab (demo)' : 'Få adgang (demo)'}</button></div></div>`;
  const src = a.sources ? `<details class="editorial"><summary>Redaktionsvisning: kilder (ikke til publicering)</summary>${Array.isArray(a.sources) ? `<ul>${a.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>` : `<p>${esc(a.sources)}</p>`}</details>` : '';
  const rel = (a.id[0] === 'd' ? ['d7', 'd1', 'd2', 'd3', 'd4'] : ['vestas', 'marokko', 'it-konsulenter', 'maersk', 'lys', 'seco', 'eu-stotte']).filter(x => x !== a.id).slice(0, 3);
  return `<div class="wrap"><article class="article">
    <div class="meta"><span class="tag">${esc(a.style)}</span>${tags(a)}<span class="mono quiet">${esc(a.cat)}</span></div>
    <h1>${esc(a.title)}</h1><p class="deck">${esc(a.deck)}</p>
    <div class="byline"><span>${a.di ? 'Industriens Stemme · medlemsstof' : 'Y Business'} · ${esc(a.time || a.date || '')} · ${mmss(a)} læsning</span>${lockedOut ? '' : '<span data-player="article"><button class="btn" data-text>▶</button> Lyt</span>'}</div>
    ${a.pic ? `<figure class="main"><img src="${esc(a.pic.src)}" alt="${esc(a.pic.alt)}"><figcaption>${esc(a.pic.credit)}${a.pic.page ? ` · <a href="${esc(a.pic.page)}" target="_blank" rel="noopener">kilde og licens</a>` : ''}</figcaption></figure>` : ''}
    ${analysis && a.points ? '<p class="mono">Hovedpointer</p>' : ''}${points}
    ${lockedOut ? gate : `<div class="body">${full}</div>`}
    ${src}
    <div class="related"><div class="sec-head"><h2>Læs videre</h2></div><div class="row3">${rel.map(r => card(r, { img: 1, sm: 1 })).join('')}</div></div>
  </article></div>`;
}

function notitser(focus) {
  return `<div class="wrap page"><span class="mono">Business Bulletin</span><h1>Ét nyhedspunkt, én kilde, under et minut</h1><p class="intro">10-15 notitser fordelt over dagen giver aktualitet og volumen. Her er de otte fra 15.-17. december.</p><div class="bulls">${C.bulletins.map(b => bulletin(b, b.id === focus)).join('')}</div></div>`;
}
function live() {
  return `<div class="wrap article"><span class="mono"><span class="dot"></span>Business Live</span><h1>Torsdag i dansk erhvervsliv: elnet, emballage og metro</h1><p class="deck">Dagens udvikling, nyeste øverst. Hver opdatering står selv og har sin kilde.</p><div class="byline"><span>17. december 2026 · redaktionelt udvalgt</span></div><div class="live">${today().map(b => `<article><time>${b.time || 'I DAG'}</time><h3>${esc(b.title)}</h3><p>${esc(b.lead)} ${esc(b.points[0])}</p><p class="src">Kilde: <a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.source)}</a></p></article>`).join('')}</div></div>`;
}
function brief() {
  const rows = [['Energinet vil investere op mod 94 milliarder', 'Ordrer i vente for anlæg, el og rådgivning. Udbudstidspunkter er ikke kendt.', '#pro/energinet'], ['Vestas: bedre drift, svagere pengestrøm', 'Havvindsprojekter binder kapital, før betalingerne kommer.', '#artikel/vestas'], ['Loft over emballageregningen', 'Gælder fra 1. januar og også efterbetalinger fra 1. oktober 2025.', '#notitser/emballage'], ['EU åbner for mere støtte til AI og innovation', 'Danmark skal selv vælge, om mulighederne bruges.', '#artikel/eu-stotte'], ['AI flytter ind i maskinerne', 'Danmark har 352 industrirobotter pr. 10.000 ansatte mod 152 i verden.', '#artikel/seco']];
  return `<div class="wrap article"><span class="mono">Morning Intelligence</span><h1>Det vigtigste for jer torsdag</h1><p class="deck">Fem punkter, prioriteret efter betydning. Hør dem på et minut.</p><div style="margin:22px 0">${briefBar().replace('<a class="btn" href="#brief">Læs briefen</a>', '')}</div><ol class="live">${rows.map(([t, w, h]) => `<article><h3><a href="${h}">${t}</a></h3><p><b>Hvorfor det betyder noget:</b> ${w}</p></article>`).join('')}</ol></div>`;
}

function pro(sub) {
  if (sub === 'energinet') {
    const e = C.bulletins.find(b => b.id === 'energinet');
    return `<div class="wrap article"><div class="meta"><span class="tag">Intelligence</span><span class="tag pro">Business Pro</span></div><h1>Op mod 94 milliarder til elnettet: Hvem får ordrerne?</h1><p class="deck">Energinets plan er en notits for alle. For leverandørerne er den starten på en sag, der skal følges i ti år.</p><div class="byline"><span>Sagsmappe · oprettet 17. december 2026</span></div>
    <figure class="main"><img src="${esc(IMG.energinet.src)}" alt="${esc(IMG.energinet.alt)}"><figcaption>${esc(IMG.energinet.credit)} · <a href="${esc(IMG.energinet.page)}" target="_blank" rel="noopener">licens</a></figcaption></figure>
    <div class="happens"><h2>Det ved vi</h2><ul>${e.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
    <h2>Tidslinjen</h2><div class="tl"><div><b>2026</b>Plan offentliggjort. 4 projekter under forberedelse.</div><div><b>2027-28</b>10 projekter planlægges igangsat.</div><div><b>Udestår</b>Myndighedsgodkendelser og investeringsbeslutninger.</div><div><b>2036-41</b>Forventet færdige.</div></div>
    <h2 style="margin-top:32px">Det undersøger vi</h2><div class="scroll"><table class="table"><tr><th>Spørgsmål</th><th>Status</th></tr>${['Hvilke 14 projekter er på vej?', 'Hvor ligger de?', 'Hvornår kommer udbuddene?', 'Hvilke typer virksomheder kan få del i investeringerne?'].map(q => `<tr><td>${q}</td><td class="mono quiet">Ikke besvaret endnu</td></tr>`).join('')}</table></div>
    <p style="margin-top:20px">${isPro() ? '<button class="sm-btn" data-follow aria-pressed="false">Følg sagen i UdbudsMatch</button>' : '<button class="btn" data-access="pro">Få besked om udbud (demo)</button>'}</p>
    <p class="src" style="margin-top:20px">Grundlag: <a href="${esc(e.url)}" target="_blank" rel="noopener">Energinet</a></p></div>`;
  }
  return `<div class="wrap page"><span class="mono">Y Business Pro</span><h1>Fra nice to know til need to know</h1><p class="intro">Det åbne Business fortæller, hvad der er sket. Pro fortæller, hvad I kan gøre ved det.</p>
  <div class="row3"><div>${card('lys', { img: 1, deck: 1, kicker: 1 })}</div><div>${card('seco', { img: 1, deck: 1, kicker: 1 })}</div><div class="probox"><span class="mono">Intelligence</span><h3>Op mod 94 milliarder til elnettet: Hvem får ordrerne?</h3><a class="btn light" href="#pro/energinet">Åbn sagsmappen</a></div></div>
  <section><div class="sec-head"><h2>Compass: fire veje ind i fremtiden</h2></div><div class="ladder"><a href="#artikel/d6"><span class="mono">The Thinkers</span><b>Howard Marks</b><p>Hvem kommer til at tjene pengene på AI?</p></a><a href="#artikel/seco"><span class="mono">The Signals</span><b>AI i maskinen</b><p>SECO og robotterne på fabriksgulvet.</p></a><a href="#artikel/eu-stotte"><span class="mono">The Predictions</span><b>Støtte fra 2027</b><p>Nye regler træder i kraft 1. januar. Danmarks valg er åbent.</p></a><a href="#artikel/lys"><span class="mono">The Big Shifts</span><b>Lys i stedet for kobber</b><p>AI's næste flaskehals er forbindelserne.</p></a></div></section>
  ${Radar.html(isPro())}
  <section><div class="sec-head"><h2>Værktøjer</h2><a href="#cockpit">Åbn Cockpittet →</a></div><div class="row3">${locked('MarkedsMonitor', 'Regnskaber, ledelsesskift og kapitalændringer.', '<div class="blur big"><span>7,4 mia.</span></div>')}${locked('UdbudsMatch', 'Udbud, der passer til jeres ydelser.', '<p class="blur">Tre nye udbud inden for jord og kloak i Vejle og omegn</p>')}${locked('MedieMonitor', 'Sådan omtaler medierne jer og konkurrenterne.', '<p class="blur">Lokal byggevirksomhed skal stå for ombygningen</p>')}</div></section>
  <section><div class="sec-head"><h2>Byggeri · brancheunivers</h2></div><div class="row3">${['b11', 'b7', 'd5'].map(i => card(i, { img: 1, sm: 1, kicker: 1 })).join('')}</div></section></div>`;
}

function cockpit() {
  if (!isPro()) return `<div class="wrap article"><span class="mono">Cockpittet</span><h1>Jeres dag samlet ét sted</h1><p class="deck">Projektsignaler, udbud, kontrakter og opgaver. Kræver Business Pro.</p><p style="margin-top:24px"><button class="btn fill" data-access="pro">Log ind i demoen</button></p></div>`;
  const kv = rows => rows.map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join('');
  const sig = [['Projektsignaler', '58'], ['Åbne udbud, jord og kloak', '5'], ['Kontrakter, der udløber inden 12 mdr.', '15'], ['Fulgte med regnskab 2025', '3 / 3'], ['Omtale af jer', '0']];
  return `<div class="wrap cock"><div>
    <div class="box dark"><div class="sec-head"><h2>Dagens info</h2><span class="mono">Torsdag 17. december</span></div><p class="lead">Vejle Spildevand A/S er bygherre på Givskud – privat håndtering af regnvand i Vejle. Arbejdet kræver typisk det, I laver: grundvandssænkning, tv-inspektion, brolægning og pumpeudlejning.</p><span class="note" style="color:inherit">Var det nyttigt?</span> <button class="sm-btn" data-toggle aria-pressed="false">Ja</button><button class="sm-btn" data-toggle aria-pressed="false">Nej</button></div>
    <div class="box"><h2>Din to-do</h2><div class="todo"><span class="mono">Salg</span><br>Spørg Vejle Spildevand A/S om tidsplan, og om opgaven kommer i udbud<br><button class="sm-btn" data-toggle aria-pressed="true">Tilføjet Mine opgaver</button></div><div class="todo"><span class="mono">Følg</span><br>Følg projektet, så I får besked om nye etaper eller udbud<br><button class="sm-btn" data-toggle aria-pressed="false">Tilføj til Mine opgaver</button></div><div class="todo"><span class="mono">Ny sag</span><br>Energinets 14 elnetprojekter kan give gravearbejde. Udbud er endnu ikke kendt<br><a class="sm-btn" style="display:inline-block" href="#pro/energinet">Åbn sagsmappen</a></div></div>
    <div class="box"><h2>MarkedsMonitor</h2>${kv(sig)}</div></div>
    <div><div class="box"><h2>Ugen i jeres område</h2>${kv(sig)}</div>
    <div class="box ai"><h2>Business AI</h2><p class="note">Spørg ind til jeres branche, virksomheder og udbud. Svar med kilder.</p><button data-ask>Hvad ved vi om udbuddet »Rørleverance«?</button><button data-ask>Hvordan går det for Entreprenørfirmaet Østergaard, Vejle A/S?</button><output aria-live="polite"></output></div>
    <div class="box"><h2>Seneste artikel</h2>${card('vestas', { sm: 1 })}<div class="kv"><span>Antal læsninger i alt</span><b>4.121</b></div><div class="kv"><span>Læst til ende</span><b>77 %</b></div></div>
    <p class="note">Virksomhed, person og tal i Cockpittet er demodata fra Figma.</p></div></div>`;
}

/* ── Industriens Stemme ─────────────────────────────── */
const post = (platform, sub, html) => `<div class="post"><header><i>DI</i><div><b>Industriens Stemme</b><small>${sub} · ${platform}</small></div></header>${html}<footer><span>♡ Synes om</span><span>💬 Kommentér</span><span>↗ Del</span></footer></div>`;
const VIDEO = [
  { big: '3 %', say: 'Kun tre procent af de mellemstore produktionsvirksomheder vil bruge AI til vedligehold.' },
  { big: '44 %', say: 'Til gengæld vil 44 procent bruge den til ordrer og kundeservice.' },
  { big: '15 %', say: 'Kun 15 procent sætter den ind i produktion og montage.' },
  { big: 'Maskintimer', say: 'Men energi, materialer og maskintimer ligger på fabriksgulvet.' },
  { big: 'Og jer?', say: 'Så hvor skal jeres AI arbejde: på kontoret eller ved maskinen?' }];
const YOUTUBE = [
  { big: 'Ind ad døren', say: 'Danske virksomheder var i 2025 de mest AI-aktive i EU. Men hvor langt er fabrikkerne?' },
  { big: '376', say: 'DI og FORCE Technology har fået svar fra 376 produktionsvirksomheder.' },
  { big: '42 %', say: '42 procent står stille. De har hverken en ansvarlig eller et pilotprojekt i drift.' },
  { big: '28 %', say: 'Kun 28 procent har både en ansvarlig og praktisk AI-aktivitet.' },
  { big: 'Kompetencer', say: 'Den hyppigste barriere er manglende kompetencer. Ikke penge.' },
  { big: 'Næste skridt', say: 'Næste skridt er at få AI ind, hvor energien, materialerne og maskintimerne bruges.' }];
const AUDIO = [
  { say: 'Industriens Stemme. Hvor langt er de danske fabrikker egentlig med kunstig intelligens?' },
  { say: 'Danmark ligger i front i Europa, når man tæller virksomheder, der bruger AI. Men på fabrikkerne ser det anderledes ud.' },
  { say: 'DI og FORCE Technology har spurgt 376 produktionsvirksomheder. Mere end seks ud af ti har endnu hverken et pilotprojekt eller AI i den daglige drift.' },
  { say: 'Det er især de mindre virksomheder, der står stille. Og det, der mangler, er først og fremmest kompetencer og tid.' },
  { say: 'Pointen er enkel: Gevinsten kommer først, når teknologien forlader forsøget og flytter ind i produktionen.' }];
const screen = (kind, scenes, pic) => `<div class="screen ${kind === 'video' ? 'tall' : 'wide'}" data-player="${kind}"><img class="bg" src="${esc(pic)}" alt=""><div class="big" data-big>${scenes[0].big}</div><p class="cap" data-cap>${scenes[0].say}</p><div class="ctl"><button class="play"></button><div class="bar"><i></i></div></div></div>`;
const audioCard = () => `<div class="audio" data-player="audio"><div class="top"><div class="cover">DI</div><div><span class="mono" style="color:#b9b0bd">Lydfortælling · Spotify-format</span><h4>Fabrikkerne venter stadig</h4><span style="font-size:12px;opacity:.7">Industriens Stemme · ca. 1 min.</span></div></div><button class="play"></button><div class="bar"><i></i></div><p data-cap>Syntetisk stemme i prototypen.</p><details><summary>Manuskript</summary>${AUDIO.map(s => `<p>${s.say}</p>`).join('')}</details></div>`;
const SLIDES = [
  ['Industriens Stemme', '6 af 10', 'fabrikker har endnu ikke AI i hverken pilot eller drift.', 'Swipe →'],
  ['Står stille', '42 %', 'Ingen ansvarlig. Ingen pilot. Ingen daglig drift.', '1 af 4 grupper'],
  ['Beslutter uden at handle', '20 %', 'Der er sat navn på ansvaret, men intet er sat i gang.', '2 af 4 grupper'],
  ['Handler uden at beslutte', '10 %', 'AI kører, men ingen ejer det.', '3 af 4 grupper'],
  ['Bygger op', '28 %', 'En ansvarlig og praktisk aktivitet. Det er her, I vil hen.', '4 af 4 grupper'],
  ['Hvor står I?', 'Læs analysen', '376 produktionsvirksomheder har svaret. Link i profilen.', 'Kilde: DI Produktion og FORCE Technology, juni 2026. Afrundede andele.']];
const carousel = () => `<div><div class="car" tabindex="0" aria-label="Karrusel med seks kort">${SLIDES.map(([k, b, p, s]) => `<div><small>${k}</small><div><b>${b}</b><p>${p}</p></div><small>${s}</small></div>`).join('')}</div><div class="dots">${SLIDES.map((_, i) => `<button data-slide="${i}" aria-label="Kort ${i + 1}" aria-current="${i === 0}"></button>`).join('')}</div></div>`;
const analyse = () => bars('Så langt er produktionsvirksomhederne, pct.', [['Står stille', 42, true], ['Bygger op', 28], ['Beslutter uden at handle', 20], ['Handler uden at beslutte', 10]], 'DI Produktion og FORCE Technology, juni 2026. 376 besvarelser.') + bars('Hvor mellemstore virksomheder vil prioritere AI, pct.', [['Ordrer og kundeservice', 44, true], ['Produktion og montage', 15], ['Kvalitetskontrol', 9], ['Vedligeholdelse', 3]], 'DI Produktion og FORCE Technology, juni 2026.');

function di(sub) {
  const pic = A.d7.pic.src;
  const fmt = (id, name, why, html) => `<div class="fmt" id="f-${id}"><h3>${name}</h3>${html}<p class="why">${why}</p></div>`;
  return `<div class="wrap page"><div class="dibox"><div class="di-head"><div><span class="mono">Industriens Stemme</span><h2>AI ind ad døren. Nu skal den ud på gulvet.</h2><p>DI’s egen afsender, ikke uafhængig journalistik. Prototype, ikke godkendt af DI. Én analyse, ni udtryk.</p></div><img src="${M.diLogo}" alt="Dansk Industri"></div></div>
  <section class="grid2"><div>${card('d7', { big: 1, img: 1, deck: 1, kicker: 1 })}<p class="why note" style="margin-top:8px">Artiklen · nyhedskrogen er afstanden mellem forsøg og drift.</p></div><div id="f-analyse"><span class="mono">DI Analyser</span>${analyse()}<p class="note">Metode: 532 medlemsvirksomheder spurgt, juni 2026. Tallene viser udbredelse, ikke årsager.</p></div></section>
  <section class="formats">
    ${fmt('linkedin', 'LinkedIn', 'Vinkel: ledelse og ejerskab. Til beslutningstagere.', post('LinkedIn', 'Til erhvervsledere', `<p><b>Hver femte produktionsvirksomhed har udpeget en AI-ansvarlig, men ikke sat noget i gang.</b></p><p>Et navn på ansvaret er ikke det samme som AI i driften. 28 procent har begge dele.</p><div class="stat"><b>20 %</b>beslutter uden at handle</div><p>Hvem hos jer ejer det første forsøg, og hvornår skal det stå ved maskinen?</p><p><a href="#artikel/d7"><u>Læs analysen</u></a></p>`))}
    ${fmt('facebook', 'Facebook', 'Vinkel: arbejdsdagen. Mundret, til den brede offentlighed.', post('Facebook', 'Offentligt', `<p>Forestil dig, at skærmen ved maskinen foreslår den næste justering, før kvaliteten skrider.</p><p>Det har Arla afprøvet i Videbæk. Udsvingene blev halveret.</p><img src="${esc(A.d1.pic.src)}" alt="${esc(A.d1.pic.alt)}" style="border-radius:8px;aspect-ratio:16/9;object-fit:cover;width:100%;margin:8px 0"><p class="note">Illustrationsfoto. Resultatet gælder én proces på én fabrik.</p><p><a href="#artikel/d1"><u>Læs casen</u></a></p>`))}
    ${fmt('instagram', 'Instagram-karrusel', 'Vinkel: hvor står I? Ét tal pr. kort.', carousel())}
    ${fmt('video', 'TikTok · 9:16', 'Vinkel: det skæve tal. Talesprog og undertekster.', screen('video', VIDEO, A.d3.pic.src))}
    ${fmt('lyd', 'Spotify · lydfortælling', 'Skrevet til øret. Ingen henvisninger til grafer.', audioCard())}
    ${fmt('youtube', 'YouTube · 16:9', 'Vinkel: hele forklaringen. Ét spørgsmål, seks trin.', screen('youtube', YOUTUBE, pic))}
  </section>
  <section><div class="sec-head"><h2>Medlemscases: Sådan går det på fabrikkerne</h2></div><div class="row3">${['d1', 'd2', 'd3', 'd4', 'd5'].map(i => card(i, { img: 1, sm: 1, deck: 1 })).join('')}</div></section></div>`;
}

function formater() {
  const rows = [
    ['Bulletin', 'Ét punkt, én kilde, ca. 100 ord', 'Åben', [['Notitser', '#notitser']]],
    ['Standard', 'Nyheden først, Hvad sker der?, baggrund', 'Åben', [['Vestas', '#artikel/vestas'], ['EU-støtte', '#artikel/eu-stotte']]],
    ['Feature', 'Fortælling med stort billede', 'Åben', [['Marokko', '#artikel/marokko'], ['IT-konsulenter og AI', '#artikel/it-konsulenter'], ['Mærsk og overkapacitet', '#artikel/maersk']]],
    ['Liveblog', 'Tidsstemplede opdateringer', 'Åben', [['Business Live', '#live']]],
    ['Morning Intelligence', 'Prioriteret brief, tekst og lyd', 'Åben i mockup', [['Dagens brief', '#brief']]],
    ['Quick Analysis', 'Én dokumenteret tese', 'Pro', [['Lys skal flytte data', '#artikel/lys']]],
    ['Intelligence', 'Sagsmappe: det ved vi, det mangler vi', 'Pro', [['Energinet', '#pro/energinet']]],
    ['Compass', 'Thinkers, Signals, Predictions, Big Shifts', 'Pro', [['Compass', '#pro'], ['SECO', '#artikel/seco']]],
    ['Markets og monitorer', 'Data og overvågning, ikke artikler', 'Radar åben, »Mine selskaber« Pro', [['Markedsradar', '#forside'], ['Cockpittet', '#cockpit']]],
    ['Industriens Stemme', 'Artikel, sociale medier, lyd og video om AI', 'DI-medlemmer', [['DI-universet', '#di']]],
    ['DI Analyser', 'Data, grafer og metode', 'DI-medlemmer', [['Analysen', '#di/analyse']]]];
  return `<div class="wrap page"><span class="mono">Konceptet</span><h1>Business Pro: Én historie, fire dybder</h1><p class="intro">Alle kan se, at noget er sket. Betalingen begynder, hvor læseren skal bruge det til at beslutte, sælge eller beskytte sig.</p>
  <div class="ladder"><a href="#notitser/energinet"><span class="mono">Sekunder · Åben</span><b>Notitsen</b><p>Energinet vil investere op mod 94 milliarder.</p></a><a href="#live"><span class="mono">Minutter · Åben</span><b>Dagen</b><p>Sagen i Business Live sammen med resten af torsdagen.</p></a><a href="#brief"><span class="mono">Ét minut · Øret</span><b>Briefen</b><p>Hvorfor den betyder noget for netop jer.</p></a><a href="#pro/energinet"><span class="mono">Over tid · Pro</span><b>Sagsmappen</b><p>Projekter, steder, udbud og mulige leverandører.</p></a></div>
  <section><div class="scroll"><table class="table"><tr><th>Format</th><th>Opgave</th><th>Adgang</th><th>Se det</th></tr>${rows.map(([f, t, a, l]) => `<tr><td><b>${f}</b></td><td>${t}</td><td>${a}</td><td>${l.map(([n, h]) => `<a href="${h}">${n}</a>`).join(', ')}</td></tr>`).join('')}</table></div>
  <p class="note" style="margin-top:12px">Formater efter Notion, »10 · Redaktionelle styles og formater« (16. december 2026). Adgangsniveauerne er forslag i mockuppen og ikke vedtaget.</p></section></div>`;
}

/* ── Ruter og interaktion ─────────────────────────────── */
const ROUTES = { forside: front, artikel: article, notitser, live, brief, pro, cockpit, di, formater };
let lastRoute = null;
function render() {
  Media.stop();
  const [name = 'forside', arg] = location.hash.slice(1).split('/');
  const page = ROUTES[name] ? name : 'forside';
  head(page);
  $('#main').innerHTML = ROUTES[page](arg);
  $('#foot').innerHTML = `<div class="wrap">Mockup, ikke udgivet. Version 2 · 17. december 2026. Notitser og artikler er ikke dubletkontrolleret eller publiceret i yRails. <a href="../ybusiness-di-artikler.html"><u>Version 1</u></a></div>`;
  $('#dock').innerHTML = `<span>MOCKUP</span>${[['gratis', 'Gratis'], ['business', 'Business'], ['pro', 'Business Pro'], ['di', 'DI-medlem']].map(([k, l]) => `<button data-access="${k}" aria-pressed="${access === k}">${l}</button>`).join('')}<a href="#formater">Formater</a>`;
  wire(page);
  const target = arg && (page === 'notitser' ? $('#b-' + arg) : page === 'di' ? $('#f-' + arg) : null);
  if (target) target.scrollIntoView({ block: 'center' });
  else if (location.hash !== lastRoute) window.scrollTo({ top: 0, behavior: 'instant' });
  lastRoute = location.hash;
}
function wire(page) {
  $$('[data-player]').forEach(box => {
    const kind = box.dataset.player, button = box.matches('[data-player="article"]') ? $('button', box) : $('.play', box);
    const scenes = kind === 'brief' ? briefScenes() : kind === 'audio' ? AUDIO : kind === 'video' ? VIDEO : kind === 'youtube' ? YOUTUBE
      : [$('.article h1'), $('.article .deck'), ...$$('.article .happens li, .article .body > p, .article .body > h2')].filter(Boolean).map(n => ({ say: n.textContent }));
    Media.player({ scenes, button, bar: $('.bar i', box), onScene: s => {
      const big = $('[data-big]', box), cap = $('[data-cap]', box);
      if (big) big.textContent = s.big;
      if (cap) cap.textContent = s.say;
    } });
  });
  const car = $('.car');
  if (car) car.addEventListener('scroll', () => { const i = Math.round(car.scrollLeft / car.clientWidth); $$('[data-slide]').forEach((d, n) => d.setAttribute('aria-current', String(n === i))); });
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-access],[data-slide],[data-toggle],[data-follow],[data-ask]');
  if (!t) return;
  if (t.dataset.access) { access = t.dataset.access; try { sessionStorage.setItem('y2-access', access); } catch (_) {} const y = scrollY; render(); scrollTo({ top: y, behavior: 'instant' }); }
  else if (t.dataset.slide) { const c = $('.car'); c.scrollTo({ left: c.clientWidth * t.dataset.slide }); }
  else if ('toggle' in t.dataset || 'follow' in t.dataset) t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true'));
  else $('output', t.parentElement).textContent = 'Demo: Her svarer Business AI med kilder. Der er ikke koblet data på mockuppen.';
});
window.addEventListener('hashchange', render);
render();
})();
