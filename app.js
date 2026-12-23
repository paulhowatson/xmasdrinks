const $ = (s, r = document) => r.querySelector(s);
const BOWL = 'M80 90C52 150 44 215 70 258C92 294 124 310 150 310C176 310 208 294 230 258C256 215 248 150 220 90Z';
const LEAF = 'M0 0C-17-13-21-40 0-60C21-40 17-13 0 0Z';
let uid = 0;

function citrus(x, y, r, kind) {
  const [rind, pith, flesh] = kind === 'lime' ? ['#5c9a1f', '#f3fbd3', '#a9d13c'] : ['#ff8a00', '#fff1cf', '#ffab2e'];
  let w = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 + 4) * Math.PI / 180, b = (i * 45 + 41) * Math.PI / 180, R = r * .78, q = r * .1, m = (a + b) / 2;
    w += `M${x + q * Math.cos(m)} ${y + q * Math.sin(m)}L${x + R * Math.cos(a)} ${y + R * Math.sin(a)}A${R} ${R} 0 0 1 ${x + R * Math.cos(b)} ${y + R * Math.sin(b)}Z`;
  }
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${rind}"/><circle cx="${x}" cy="${y}" r="${r * .88}" fill="${pith}"/><path d="${w}" fill="${flesh}" stroke="${flesh}" stroke-width="2" stroke-linejoin="round"/>`;
}
const leaves = (x, y, list) => `<g transform="translate(${x} ${y})">` + list.map(([rot, s], i) =>
  `<g transform="rotate(${rot}) scale(${s})"><path d="${LEAF}" fill="${i % 2 ? '#2f8f46' : '#47ad57'}"/><path d="M0-4V-46" stroke="#1f6b35" stroke-width="2" fill="none"/></g>`).join('') + '</g>';

// The drawn glass. s says what is in it so far (a step's "glass"); by default it is the finished drink.
function glass(d, s = d.steps.at(-1).glass) {
  const id = 'g' + uid++, top = 296 - 168 * (s.fill || 0), ink = '#0c4334';
  const half = 60 + 32 * Math.sin(Math.PI * Math.min(1, (310 - top) / 230));
  const col = s.plain ? '#f6e08a' : d.color, deep = s.plain ? '#e5c65a' : d.deep;
  const cubes = [[92, 158, -12], [150, 146, 14], [112, 214, 20], [170, 206, -16], [136, 256, 6]].map(([x, y, r]) =>
    `<rect x="${x}" y="${y}" width="50" height="50" rx="9" transform="rotate(${r} ${x + 25} ${y + 25})" fill="${s.fill ? '#fff' : '#d3ecf2'}" fill-opacity="${s.fill ? .36 : .8}" stroke="${s.fill ? '#fff' : '#8fc3d1'}" stroke-opacity=".75" stroke-width="3"/>`).join('');
  const fizz = [[98, 280], [126, 246], [186, 268], [206, 190], [82, 200], [150, 190], [170, 292], [120, 150]].map(([x, y], i) =>
    `<circle class="fizz" style="--i:${i}" cx="${x}" cy="${y}" r="${3 + i % 3}" fill="#fff" fill-opacity=".8"/>`).join('');
  const seeds = [[96, 262, 20], [122, 284, -30], [150, 294, 10], [180, 284, 50], [204, 262, -20], [138, 262, 70], [168, 260, -60], [110, 240, 35], [190, 238, 15], [150, 236, -40]].map(([x, y, r]) =>
    `<ellipse cx="${x}" cy="${y}" rx="7" ry="4.5" transform="rotate(${r} ${x} ${y})" fill="${d.seeds === 'pomegranate' ? '#8e0c2b' : '#3b1a12'}"/>`).join('');
  return `<svg class="glass" viewBox="0 0 300 450" aria-hidden="true"><defs><clipPath id="${id}"><path d="${BOWL}"/></clipPath></defs>
  <path d="${BOWL}" fill="#fff" fill-opacity=".6"/>
  ${s.garnish && d.mint ? leaves(104, 104, [[-48, 1], [18, 1.05], [-14, 1.25], [-80, .8], [46, .75]]) : ''}
  <g clip-path="url(#${id})">
    ${s.fill ? `<rect x="30" y="${top}" width="240" height="220" fill="${col}"/><path d="M30 250Q150 292 270 250V320H30Z" fill="${deep}" fill-opacity=".42"/><ellipse cx="150" cy="${top}" rx="${half + 6}" ry="9" fill="${s.plain ? '#fff3bd' : d.pale}"/>` : ''}
    ${s.leaves && d.mint ? leaves(116, 300, [[-30, .8], [30, .75]]) + leaves(196, 286, [[-20, .8], [40, .6]]) : ''}
    ${s.fill && d.seeds === 'passionfruit' || s.seeds ? seeds : ''}${s.ice ? cubes : ''}${s.fill ? fizz : ''}
  </g>
  <path d="${BOWL}" fill="none" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M144 309H156L154 414Q156 424 206 428Q212 436 150 437Q88 436 94 428Q144 424 146 414Z" fill="${ink}"/><path d="M76 160Q64 212 84 248" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-opacity=".75"/>
  ${s.garnish ? citrus(212, 100, 42, d.garnish) : ''}</svg>`;
}
const parts = d => d.parts.map(([n, t]) => `<li><b>${n}</b> <span>${t}</span></li>`).join('');

// Opens a drink from its #id, goes home after five quiet minutes, keeps the screen awake where allowed.
function bar(show) {
  const now = () => show(DRINKS.find(d => '#' + d.id === location.hash) || null);
  addEventListener('hashchange', now); now();
  let t; const nudge = () => { clearTimeout(t); t = setTimeout(() => { if (location.hash.length > 1) location.hash = ''; }, 300000); };
  ['pointerdown', 'keydown'].forEach(e => addEventListener(e, nudge)); nudge();
  addEventListener('keydown', e => { if (e.key === 'Escape') location.hash = ''; });
  const wake = () => navigator.wakeLock?.request('screen').catch(() => {});
  addEventListener('pointerdown', wake, { once: true });
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && wake());
}

// The wrapping paper: native Christmas flowers with a few traditional pieces, on a fixed grid.
const R = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const bloom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${R(5, i => `<path transform="rotate(${i * 72})" d="M0 0C-17-12-16-34 0-48C16-34 17-12 0 0Z" fill="${i % 2 ? '#e8384a' : '#d4202f'}"/><path transform="rotate(${i * 72})" d="M0-8V-36" stroke="#8f0f1c" stroke-width="2"/>`)}<circle r="8" fill="#ffd23c"/></g>`;
const gum = (c, r = 0) => `<path transform="rotate(${r})" d="M0 0C-26-30-24-84 12-122C18-78 22-34 0 0Z" fill="${c}"/><path transform="rotate(${r})" d="M0-4C-8-40-2-80 10-112" fill="none" stroke="#0c4334" stroke-width="2.5"/>`;
const M = [
 () => gum('#7dba9b', 150) + gum('#4f9a7b', 215) + bloom(-26, -22, 1) + bloom(32, -30, .85) + bloom(4, 26, .95),
 () => `<path d="M0 90Q8 40 0-10" stroke="#a8743f" stroke-width="6" fill="none"/>` + gum('#7dba9b', 120) + gum('#4f9a7b', -125) + R(33, i => { const a = (-168 + i * 4.9) * Math.PI / 180, l = 68 + (i * 7 % 3) * 8; return `<path d="M0 0L${l * Math.cos(a)} ${l * Math.sin(a)}" stroke="${i % 2 ? '#ff7f96' : '#ff5d7a'}" stroke-width="3"/><circle cx="${l * Math.cos(a)}" cy="${l * Math.sin(a)}" r="4" fill="#ffd23c"/>`; }) + `<path d="M-27-4H27C28 20 16 38 0 40C-16 38-28 20-27-4Z" fill="#c99a5b"/><path d="M-27-4H27V7H-27Z" fill="#a8743f"/>`,
 () => `<path d="M-60 80Q0 20 40-80" stroke="#4f9a7b" stroke-width="5" fill="none"/>` + [[-50, 48, 20], [-14, 60, 17], [-32, 12, 22], [14, 26, 20], [-4, -22, 21], [38, -14, 18], [16, -58, 20], [56, -54, 16], [36, -88, 15]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffcb2e"/>${R(9, i => `<circle cx="${x + r * .62 * Math.cos(i * 2.4) * (i % 3 + 1) / 3}" cy="${y + r * .62 * Math.sin(i * 2.4) * (i % 3 + 1) / 3}" r="2" fill="#e59a00"/>`)}`).join(''),
 () => R(6, i => `<path transform="translate(0 70) rotate(${-100 + i * 40})" d="M0 0C-12-24-14-60 0-92C14-60 12-24 0 0Z" fill="${i % 2 ? '#7dba9b' : '#4f9a7b'}"/>`) + `<rect x="-34" y="-86" width="68" height="146" rx="34" fill="#f08a24"/>` + R(8, r => R(5, c => `<circle cx="${-26 + c * 13 + (r % 2 ? 0 : 3)}" cy="${-66 + r * 16}" r="4.6" fill="${r % 2 ? '#ffc46b' : '#c4560c'}"/>`)),
 () => `<g fill="none" stroke-linecap="round"><path d="M-16 88V-34C-16-86 52-86 52-34" stroke="#fff" stroke-width="26"/><path d="M-16 88V-34C-16-86 52-86 52-34" stroke="#d4202f" stroke-width="26" stroke-dasharray="14 22" stroke-linecap="butt"/></g>` + bloom(-16, 34, .55),
 () => `<path d="M0-96V-60" stroke="#fff" stroke-width="3"/><rect x="-11" y="-70" width="22" height="16" rx="3" fill="#ffcb2e"/><circle r="56" fill="#fff"/><path d="M-54-14Q0 12 54-14L56 8Q0 36-56 8Z" fill="#d4202f"/><path d="M-46 32Q0 54 46 32" fill="none" stroke="#4f9a7b" stroke-width="7"/><path d="M-32-32Q-20-44-8-46" stroke="#cfe6db" stroke-width="7" stroke-linecap="round" fill="none"/>`
];
const paper = $('#paper');
// It is drawn as a square as long as the screen's longest side, so turning the iPad never leaves a bare edge.
let side = 0;
const wrap = () => {
  const need = Math.max(screen.width, screen.height, innerWidth, innerHeight);
  if (need <= side) return;
  side = need;
  paper.style.width = paper.style.height = side + 'px';
  const W = side, H = side, S = 172, order = [0, 2, 1, 4, 3, 0, 5, 1];
  let o = '';
  for (let r = -1; r * S * .82 < H + S; r++) for (let c = -1; c * S < W + S; c++) {
    const k = ((r * 3 + c) % 8 + 8) % 8, x = c * S + (r % 2 ? S / 2 : 0), y = r * S * .82, a = ((r * 53 + c * 97) % 70);
    o += `<g transform="translate(${x} ${y}) rotate(${a}) scale(.82)">${M[order[k]]()}</g><circle cx="${x + S / 2}" cy="${y + 8}" r="7" fill="#e8384a"/><circle cx="${x + S / 2 + 13}" cy="${y + 20}" r="5" fill="#ffcb2e"/>`;
  }
  paper.innerHTML = o;
};
wrap(); addEventListener('resize', wrap);

$('#tags').innerHTML = DRINKS.map(d => `<button class="tag" style="--c:${d.pale}" onclick="location.hash='${d.id}'"><i class="cord"></i><span class="card"><span>${glass(d)}<span class="name">${d.name}</span><small>${d.taste}</small></span></span></button>`).join('');

document.body.classList.toggle('many', DRINKS.length > 3);

let drink, done = 0;
// Tap a step to mark everything up to it as done; tap the latest one again to undo it.
function tick(n) {
  done = n === done ? n - 1 : n;
  $('.side').innerHTML = glass(drink, done ? drink.steps[done - 1].glass : undefined);
  document.querySelectorAll('.steps button').forEach((b, i) => b.setAttribute('aria-pressed', i < done));
  $('#hint').textContent = done === drink.steps.length ? 'Merry Christmas. Enjoy!' : 'Tap each step as you go.';
}
bar(d => {
  $('#home').hidden = !!d; $('#recipe').hidden = !d;
  drink = d; done = 0;
  if (d) $('#recipe').innerHTML = `<div class="big" style="--c:${d.pale}"><div><div class="side">${glass(d)}</div><div class="txt"><h2>${d.name}</h2><ul class="parts">${parts(d)}</ul>
  <ol class="steps">${d.steps.map((s, i) => `<li><button aria-pressed="false" onclick="tick(${i + 1})"><i><b>${i + 1}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span>${s.do.replace(/\d+( ml| tbsp)?/g, '<em>$&</em>')}</span></button></li>`).join('')}</ol>
  <div class="foot"><button class="back" onclick="location.hash=''">Return to menu</button><span id="hint" aria-live="polite">Tap each step as you go.</span></div></div>
  <button class="close" aria-label="Close" onclick="location.hash=''"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></button></div></div>`;
});
