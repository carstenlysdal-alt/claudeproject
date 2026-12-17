// Markedsradar. Alle kurser er DEMOTAL. Et rigtigt produkt kræver en licenseret kursleverandør med tidsstempel og forsinkelse.
window.Radar = (() => {
  const SECTORS = ['Energi', 'Byggeri', 'Industri', 'Teknologi', 'Finans'];
  // [id, navn, mærkat, sektor, kurs, valuta, ændring i pct., mine, relateret rubrik, link]
  const DATA = [
    ['vws', 'Vestas', 'Vestas', 0, 148.25, 'DKK', -3.4, 1, 'Indtjeningen op, pengestrømmen ned', '#artikel/vestas'],
    ['ors', 'Ørsted', 'Ørsted', 0, 131.10, 'DKK', 1.2, 0, 'Ingen byggeprojekter om halvandet år', '#artikel/b7'],
    ['pa', 'Per Aarsleff', 'Aarsleff', 1, 712.00, 'DKK', 4.1, 1, 'Ordrer for rekordhøje 33 milliarder', '#notitser/aarsleff'],
    ['rock', 'Rockwool', 'Rockwool', 1, 489.80, 'DKK', 1.3, 1, '', ''],
    ['maersk', 'A.P. Møller - Mærsk', 'Mærsk', 2, 11240, 'DKK', -0.6, 0, '', ''],
    ['seco', 'SECO', 'SECO', 2, 3.42, 'EUR', 4.8, 0, 'Venter vækst på 39 procent', '#artikel/seco'],
    ['por', 'Porsche', 'Porsche', 2, 41.90, 'EUR', -2.2, 0, 'Skærer 9.000 stillinger', '#artikel/b5'],
    ['nvda', 'Nvidia', 'Nvidia', 3, 172.40, 'USD', -1.1, 0, 'Tjener 91 kr. for hver 100 kr. investeret', '#artikel/b6'],
    ['stm', 'STMicroelectronics', 'STM', 3, 24.60, 'EUR', 3.7, 0, 'Milliardaftale med Amazon om lasere', '#artikel/lys'],
    ['danske', 'Danske Bank', 'Danske', 4, 298.40, 'DKK', -1.9, 1, '', ''],
    ['tryg', 'Tryg', 'Tryg', 4, 169.30, 'DKK', 0.2, 0, '', '']];
  const INDEX = [['C25', '1.842,6', 0.3], ['DAX', '21.906', -0.4], ['EUR/DKK', '7,4604', 0.0], ['Brent, USD', '71,80', -1.6], ['El, DK2, kr./kWh', '0,84', 2.9]];
  let mine = false, selected = 'vws';
  const f = (n, d = 2) => n.toLocaleString('da-DK', { minimumFractionDigits: d, maximumFractionDigits: d });
  const dir = v => v > 0 ? ['up', '▲', '+'] : v < 0 ? ['down', '▼', '−'] : ['', '■', ''];
  const pct = v => { const [c, a, s] = dir(v); return `<span class="${c}">${a} ${s}${f(Math.abs(v), 1)} %</span>`; };
  const S = 440, C = S / 2, R = 178, MAX = 5;
  const xy = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const radius = v => 58 + Math.min(Math.abs(v), MAX) / MAX * (R - 58);

  function svg(rows) {
    const w = 360 / SECTORS.length;
    const rings = [1, 3, 5].map(p => `<circle cx="${C}" cy="${C}" r="${radius(p)}" class="ring"/><text x="${C + 4}" y="${C - radius(p) - 3}" class="ringl">${p} %</text>`).join('');
    const spokes = SECTORS.map((s, i) => {
      const [x, y] = xy(i * w, R), [lx, ly] = xy(i * w + w / 2, R + 18);
      return `<line x1="${C}" y1="${C}" x2="${x}" y2="${y}" class="ring"/><text x="${lx}" y="${ly}" class="sector" text-anchor="middle" dominant-baseline="middle">${s}</text>`;
    }).join('');
    const dots = rows.map(d => {
      const peers = DATA.filter(x => x[3] === d[3]), n = peers.indexOf(d);
      const [x, y] = xy(d[3] * w + w * (n + 1) / (peers.length + 1), radius(d[6]));
      const [c] = dir(d[6]);
      const left = x < C;
      return `<g class="pt ${c} ${d[0] === selected ? 'on' : ''}" data-stock="${d[0]}" tabindex="0" role="button" aria-pressed="${d[0] === selected}" aria-label="${d[1]} ${d[6] > 0 ? 'op' : 'ned'} ${f(Math.abs(d[6]), 1)} procent">
        <circle cx="${x}" cy="${y}" r="15" class="hit"/><path transform="translate(${x} ${y})" d="${d[6] >= 0 ? 'M0-8 8 6H-8Z' : 'M0 8 8-6H-8Z'}"/>
        <text x="${x + (left ? -11 : 11)}" y="${y + 4}" text-anchor="${left ? 'end' : 'start'}">${d[2]}</text></g>`;
    }).join('');
    return `<svg viewBox="-34 -6 ${S + 68} ${S + 12}" role="group" aria-label="Radar over dagens kursudsving. Jo længere fra midten, jo større udsving.">${rings}${spokes}${dots}</svg>`;
  }
  function detail() {
    const d = DATA.find(x => x[0] === selected);
    const [, name, , sector, price, cur, change, , head, link] = d;
    return `<div class="box dark"><div class="sec-head"><h2>${name}</h2><span class="mono">${SECTORS[sector]}</span></div>
      <p class="quote"><b>${f(price)}</b> ${cur} <span>${dir(change)[1]} ${dir(change)[2]}${f(Math.abs(change), 1)} %</span></p>
      ${head ? `<p><span class="mono">Relateret på Y</span><br><a href="${link}"><u>${head}</u></a></p>` : '<p class="note" style="color:inherit">Ingen dækning på Y i dag.</p>'}</div>`;
  }
  function inner(pro) {
    const rows = DATA.filter(d => !mine || d[7]);
    if (!rows.some(d => d[0] === selected)) selected = rows[0][0];
    const top = [...rows].sort((a, b) => Math.abs(b[6]) - Math.abs(a[6])).slice(0, 6);
    return `<div class="radar-main box">
      <div class="sec-head"><div><h2 class="radar-title">Markedsradar</h2><span class="note">Jo længere fra midten, jo større udsving i dag. ▲ op · ▼ ned.</span></div>
        <div class="seg"><button class="sm-btn" data-mine="0" aria-pressed="${!mine}">Markedet</button>${pro ? `<button class="sm-btn" data-mine="1" aria-pressed="${mine}">Mine selskaber</button>` : '<button class="sm-btn" data-access="pro">Mine selskaber · Pro</button>'}</div></div>
      <div class="radar-body">${svg(rows)}<div>${detail()}</div></div>
      <div class="idx">${INDEX.map(([n, v, c]) => `<div><span class="mono quiet">${n}</span><b>${v}</b>${pct(c)}</div>`).join('')}</div>
      <p class="note">Demotal, ikke rigtige kurser · torsdag 17. december · ingen kursleverandør er koblet på.</p>
      <details class="radar-table"><summary>Vis alle tal som tabel</summary><div class="scroll"><table class="table"><tr><th>Selskab</th><th>Sektor</th><th>Kurs (demo)</th><th>I dag</th></tr>${rows.map(d => `<tr><td>${d[1]}</td><td>${SECTORS[d[3]]}</td><td>${f(d[4])} ${d[5]}</td><td>${pct(d[6])}</td></tr>`).join('')}</table></div></details>
    </div>
    <aside class="list"><h2>Største udsving</h2>${top.map(d => `<button data-stock="${d[0]}" aria-pressed="${d[0] === selected}"><span>${d[1]}</span>${pct(d[6])}</button>`).join('')}<p class="note">Kurser og udsving er demotal.</p></aside>`;
  }
  let pro = false;
  const html = isPro => { pro = isPro; if (!pro) mine = false; return `<section class="band radar" aria-label="Markedsradar">${inner(pro)}</section>`; };

  function act(e) {
    const t = e.target.closest('.radar [data-stock], .radar [data-mine]');
    if (!t) return;
    if (e.type === 'keydown') { if (!t.matches('g') || !['Enter', ' '].includes(e.key)) return; e.preventDefault(); }
    if (t.dataset.stock) selected = t.dataset.stock; else mine = t.dataset.mine === '1';
    const box = t.closest('.radar'), key = t.dataset.stock ? `${t.tagName.toLowerCase()}[data-stock="${t.dataset.stock}"]` : `[data-mine="${t.dataset.mine}"]`;
    box.innerHTML = inner(pro);
    box.querySelector(key)?.focus({ preventScroll: true });
  }
  document.addEventListener('click', act);
  document.addEventListener('keydown', act);
  return { html };
})();
