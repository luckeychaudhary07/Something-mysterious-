// =====================================================================================================
// STORY: "Upar wale flat se raat bhar kadmon ki awaaz aati thi... par hum toh top floor pe rehte hain"  ·  Horror Toon 2.5D short  ·  s01 (86.3 s)
// New flat, 10th floor: only the locked roof above. First night, 2 AM: thak... thak... thak — someone pacing on the roof,
// stopping right above my bed. Morning: the guard's key, a padlock under years of dust... yet bare footprints circle the roof
// and all stop right above my room. Guard: "Sharma ji, the last tenant, walked the roof at night. One night he went up and
// never came down." Next night the steps come again — not from the roof: inside my room, to my bed. "Beta... chhat par
// taala kyun lagwaya? Mujhe tahalna tha." (THE scare). Voice: Speko → Google Charon, tightened + 1.2x.
// =====================================================================================================
const TL = { D: 86.28, cut: [0, 7.17, 10.92, 12.89, 17.29, 23.51, 25.65, 28.01, 32.93, 39.82, 43.22, 45.45, 50.03, 54.88, 60.07, 64.77, 69.98, 76.39, 78.24],
  top: 4.12, roof: 9.56, k1: 15.55, k2: 16.12, k3: 16.66, stop: 21.9, back: 23.51, stop2: 24.63, dust: 28.01, swipe: 29.3, saal: 30.76, prints: 32.93, nange: 36.09, gol: 37.33,
  ek: 39.82, mere: 43.22, ask: 48.19, sharma: 50.03, tahal: 53.01, gaye: 54.88, never: 56.9, night2: 60.07, notroof: 62.47, inside: 64.77, bed: 66.96, voice: 69.98, beta: 73.03, taala: 74.32,
  hit: 76.39, cta: 78.24, sub: 84.13 };
const TITLE = { t: [0.15, 6.8], l1: 'UPAR SE AATI THI KADMON KI AWAAZ', l2: 'PAR HUM TOP FLOOR PE HAIN' };
const CAPS = [
  [0, 3.62, 'Upar wale flat se raat bhar *kadmon ki awaaz* aati thi...'], [4.12, 6.85, 'par hum toh *sabse upar* wali manzil par rehte hain.'],
  [7.17, 9.21, 'Naya flat, *dasvi* manzil.'], [9.56, 10.6, 'Upar bas *chhat* hai,'], [10.92, 12.53, 'aur chhat par hamesha *taala*.'],
  [12.89, 15.23, 'Pehli hi raat, theek *do baje*...'], [15.55, 15.95, '*Thak*...'], [16.12, 16.5, '*thak*...'], [16.66, 17.1, '*thak*.'],
  [17.29, 20.31, 'Chhat par koi *dheere-dheere* tahal raha tha.'], [20.63, 23.18, 'Kadam mere kamre ke *theek upar* aakar ruk jaate.'], [23.51, 24.3, 'Phir *wapas* jaate.'], [24.63, 25.33, 'Phir *ruk* jaate.'],
  [25.65, 27.68, 'Subah maine guard se chhat ki *chaabi* li.'], [28.01, 30.42, 'Taale par *moti dhool* jami thi.'], [30.76, 32.6, '*Saalon* se kisi ne nahi khola tha.'],
  [32.93, 35.76, 'Par chhat ki dhool mein *pairon ke nishaan* the.'], [36.09, 36.98, '*Nange* pair.'], [37.33, 39.13, '*Gol-gol* ghoomte hue.'],
  [39.82, 42.84, 'Aur saare nishaan *ek hi jagah* aakar rukte the...'], [43.22, 45.12, 'theek *mere kamre ke upar*.'],
  [45.45, 47.86, 'Neeche aaya toh guard ne dheere se poocha —'], [48.19, 49.71, '"*Kadmon ki awaaz* aati hai na?"'],
  [50.03, 52.45, '"Pichhle kirayedar *Sharma ji* ko neend nahi aati thi.'], [53.01, 54.55, 'Raat ko chhat par *tahalte* the.'], [54.88, 59.2, 'Ek raat tahalne gaye... aur phir *kabhi neeche nahi* aaye."'],
  [60.07, 62.12, 'Us raat phir *do baje* kadam aaye.'], [62.47, 64.36, 'Par is baar *chhat se nahi*.'], [64.77, 66.56, '*Mere kamre ke andar* se.'], [66.96, 69.28, 'Dheere-dheere mere *bed* ki taraf.'],
  [69.98, 72.4, 'Aur ek *bhaari, boodhi* awaaz —'], [73.03, 73.9, '"*Beta*...'], [74.32, 76.1, 'chhat par *taala* kyun lagwaya?'], [76.39, 78.0, '*Mujhe tahalna tha*."'],
  [78.24, 80.6, 'Tum us flat mein *rukte* ya agle din *nikal jaate*?'], [80.83, 83.9, 'Comment mein batao. Aur aisi hi *rahasyamayi* kahaniyon ke liye'], [84.13, 86.28, '*Something Mysterious* ko *follow* kar lo.'],
];
const RULES = [];
const END = null;
`__SHARED__`

// ---- cast ----  (a young guy alone in his first flat: navy tee + grey track pants; the society guard in khaki with a cap;
//                  Sharma ji: old man, white kurta, grey shawl, round glasses — pale blue when he comes back)
const ME01 = { jacket: '#35558a', pants: '#3a3e4a', skin: '#c98e6a', hair: '#151010', sleeves: 'short', bag: false };
const GUARD01 = { jacket: '#7a6a44', pants: '#4a4232', skin: '#8a5e3e', hair: '#c8c0b4', mustache: true, police: true, sleeves: 'long', bag: false };
const SHARMA = { jacket: '#ece8de', pants: '#ece8de', skin: '#b88a66', hair: '#e4e0d8', mustache: true, glasses: true, robe: true, shawl: '#6a6a72', bag: false };
const SHARMAG = Object.assign({}, SHARMA, { jacket: '#c8d4f0', pants: '#c8d4f0', skin: '#bccae6', hair: '#eef2ff', shawl: '#8a98b8', alpha: 0.8, glowCol: 'rgba(140,170,255,0.9)' });

// ---- sets ----
const NSKY01 = SKY('sky01', { moon: [575, 150, 40], horizon: 1150, stars: 120, seed: 's01', clouds: 4 });
const DUSK01 = SKY('dusk01', { top: '#25285a', bot: '#d98a66', horizon: 1150, stars: 25, seed: 'd01', clouds: 5 });
const OVER01 = SKY('over01', { top: '#59637a', bot: '#cfcac0', horizon: 900, stars: 0, seed: 'o01', clouds: 8 });
const CITY01 = { d: 3.2, cache: ['city01', -800, 300, 1500, 1800, (c) => { skylineArt(c, -800, 1500, 1500, 'c01'); c.fillStyle = '#14121e'; c.fillRect(-800, 1500, 2300, 300); }] };
const CITYDAY = { d: 3.2, cache: ['cityday01', -800, 300, 1500, 1300, (c) => { skylineArt(c, -800, 1500, 1000, 'c01d'); c.fillStyle = 'rgba(196,194,198,0.72)'; c.fillRect(-800, 300, 2300, 1000); }] };
const TOWER01 = { d: 1.6, cache: ['tower01', -60, 160, 780, 1900, (c) => apartmentArt(c, { mine: true, seed: 'a01', litP: 0.16 })] };
const PARA01 = { d: 1.6, cache: ['para01', 120, 310, 600, 400, (c) => aptParapet(c)] };
// roof door with its padlock (full frame), steel door in the stair-room wall
const DOORWALL = { d: 1.0, cache: ['doorwall01', -300, -300, 1020, 1600, (c) => { c.fillStyle = '#3a3646'; c.fillRect(-300, -300, 1320, 1900); const R = rng('dw'); for (let i = 0; i < 160; i++) { c.fillStyle = R() < 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.07)'; c.beginPath(); c.arc(-280 + R() * 1280, -280 + R() * 1860, 8 + R() * 30, 0, TAU); c.fill(); }
  c.beginPath(); c.rect(130, 40, 460, 1240); inked(c, '#2a2630', 6); c.beginPath(); c.rect(150, 60, 420, 1220); inked(c, '#3d4c46', 5); c.fillStyle = 'rgba(0,0,0,0.16)'; for (let y = 120; y < 1260; y += 150) c.fillRect(150, y, 420, 10); c.fillStyle = 'rgba(255,255,255,0.05)'; for (let y = 132; y < 1260; y += 150) c.fillRect(150, y, 420, 4);
  c.fillStyle = 'rgba(120,70,40,0.25)'; [[200, 300, 60], [480, 900, 80], [260, 1100, 50]].forEach(([x, y, r]) => { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); });
  c.beginPath(); c.rect(560, 560, 130, 34); inked(c, '#8a8690', 3); c.beginPath(); c.rect(520, 548, 60, 58); inked(c, '#77737c', 3); c.fillStyle = '#05040a'; c.fillRect(-300, 1280, 1320, 320); }] };
// my bedroom (city through the window on the right, door on the left)
const WIN01 = { x: 480, y: 300, w: 190, h: 240 };
const OUT01 = { d: 4, cache: ['out01', -500, -400, 1300, 1500, (c) => { skyArt(c, -500, -400, 1300, 1500, { moon: [600, 330, 30], horizon: 900, stars: 90, seed: 'o1' }); skylineArt(c, -500, 1300, 900, 'w01'); c.fillStyle = '#100e18'; c.fillRect(-500, 900, 1800, 700); }] };
const WALL01 = { d: 1, cache: ['wall01', -500, -400, 1300, 1500, (c) => { roomWallArt(c, -500, 1300, WIN01, { wall: '#2e3a50', wainscot: '#232d42', floor: '#3c3842', frames: [[150, 380, 100, 130, '#7a6a9a']], door: [-150, 170] }); clockArt(c, 330, 260, 40, 2, 0); }] };
const BED01 = { d: 0.8, cache: ['bed01', 300, 800, 800, 1100, (c) => { c.beginPath(); c.roundRect(400, 940, 320, 90, 10); inked(c, '#5a3a2a', 4); c.beginPath(); c.rect(392, 860, 22, 170); inked(c, '#4a2e22', 4); mattressArt(c, 410, 900, 300, '#c8d0e2'); }] };
// the roof terrace (day / night share it)
const TERR01 = { d: 1.0, cache: ['terr01', -500, 600, 1300, 1700, (c) => { parapetArt(c, -500, 1300, 790); c.beginPath(); c.roundRect(560, 590, 190, 150, 12); inked(c, '#2e2c36', 4); [580, 720].forEach((x) => { c.beginPath(); c.rect(x, 740, 12, 60); inked(c, '#2e2c36', 3); });
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-120, 640); c.lineTo(-120, 800); c.moveTo(-160, 650); c.lineTo(-80, 650); c.moveTo(-150, 680); c.lineTo(-90, 680); c.stroke(); c.beginPath(); c.moveTo(-400, 700); c.quadraticCurveTo(100, 730, 520, 690); c.stroke();
  c.fillStyle = '#8c8682'; c.fillRect(-500, 930, 1800, 800); c.fillStyle = INK; c.fillRect(-500, 926, 1800, 5); const R = rng('terr'); for (let i = 0; i < 700; i++) { c.fillStyle = R() < 0.55 ? 'rgba(220,214,204,0.25)' : 'rgba(60,54,50,0.12)'; c.beginPath(); c.ellipse(-500 + R() * 1800, 935 + R() * 760, 4 + R() * 26, 2 + R() * 8, 0, 0, TAU); c.fill(); }
  c.strokeStyle = 'rgba(0,0,0,0.13)'; c.lineWidth = 3; for (let y = 990; y < 1700; y += 90) { c.beginPath(); c.moveTo(-500, y); c.lineTo(1300, y); c.stroke(); } }] };
// stairwell / lobby wall for the guard
const STAIR01 = { d: 1.0, cache: ['stair01', -400, -300, 1120, 1500, (c) => { c.fillStyle = '#c2b49a'; c.fillRect(-400, -300, 1520, 1800); c.fillStyle = '#9a8a70'; c.fillRect(-400, 760, 1520, 180); c.fillStyle = INK; c.fillRect(-400, 756, 1520, 5);
  c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-300, 900); c.lineTo(420, 300); c.stroke(); for (let i = 0; i < 9; i++) { const x = -260 + i * 80, y = 867 - i * 67; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 120); c.stroke(); }
  c.beginPath(); c.rect(560, 160, 140, 170); inked(c, '#4a3a2a', 4); c.fillStyle = '#e8eef4'; c.fillRect(570, 170, 120, 150); c.fillStyle = 'rgba(140,170,200,0.5)'; c.fillRect(570, 245, 120, 75);
  c.beginPath(); c.rect(600, 420, 90, 120); inked(c, '#7a7a80', 3); c.beginPath(); c.rect(615, 440, 60, 40); inked(c, '#d8dcd0', 2);
  c.fillStyle = '#6a5a48'; c.fillRect(-400, 940, 1520, 600); c.fillStyle = INK; c.fillRect(-400, 936, 1520, 5); c.fillStyle = 'rgba(0,0,0,0.1)'; for (let x = -400; x < 1120; x += 110) c.fillRect(x, 940, 4, 600); }] };
const GATE01 = { d: 1.0, cache: ['gate01', -400, -300, 1120, 1500, (c) => { c.fillStyle = '#d6c8a8'; c.fillRect(-400, -300, 1520, 1800); c.fillStyle = 'rgba(0,0,0,0.07)'; for (let y = -300; y < 940; y += 70) c.fillRect(-400, y, 1520, 3);
  c.beginPath(); c.rect(-60, 360, 340, 580); inked(c, '#4a5a66', 5); c.fillStyle = 'rgba(200,230,255,0.45)'; c.fillRect(-50, 370, 155, 560); c.fillRect(115, 370, 155, 560); c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(-30, 390, 20, 500);
  c.beginPath(); c.rect(430, 520, 300, 420); inked(c, '#8a6a4a', 4); c.beginPath(); c.rect(450, 560, 260, 150); inked(c, '#cfe4ee', 3); c.beginPath(); c.rect(410, 500, 340, 30); inked(c, '#6a4a30', 3); txt(c, 'SECURITY', 580, 610, { f: CAP_F(26), c: '#7a2a2a', a: 'center' });
  c.beginPath(); c.rect(80, 200, 300, 70); inked(c, '#1e3a5a', 3); txt(c, 'SHANTI APARTMENTS', 230, 245, { f: CAP_F(22), c: '#f0e6c8', a: 'center' });
  c.fillStyle = '#9a9086'; c.fillRect(-400, 940, 1520, 600); c.fillStyle = INK; c.fillRect(-400, 936, 1520, 5); }] };

// ---- helpers ----
function shakeY(t, times, amp = 14) { let s = 0; times.forEach((h) => { if (t >= h && t < h + 0.5) s += Math.sin((t - h) * 70) * amp * (1 - (t - h) / 0.5); }); return s; }
function dustPrint(c, x, y, ang, s, col, a = 1) { c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); c.globalAlpha *= a; c.fillStyle = col; c.beginPath(); c.ellipse(0, 6, 20, 38, 0, 0, TAU); c.fill(); [[-14, -38, 7], [-4, -44, 6], [6, -42, 5.5], [14, -36, 5], [20, -27, 4.5]].forEach(([a2, b, r]) => { c.beginPath(); c.arc(a2, b, r, 0, TAU); c.fill(); }); c.restore(); }
function chappalArt(c, x, y, s, rot) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(rot * 0.2); c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(4, 8, 62, 14, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-60, 0); c.quadraticCurveTo(-58, -16, -30, -16); c.lineTo(40, -14); c.quadraticCurveTo(64, -12, 62, 2); c.quadraticCurveTo(60, 12, 30, 12); c.lineTo(-40, 12); c.quadraticCurveTo(-62, 12, -60, 0); c.closePath(); inked(c, '#6a4428', 3); c.strokeStyle = '#2a1a10'; c.lineWidth = 7; c.beginPath(); c.moveTo(-6, -14); c.quadraticCurveTo(10, -34, 28, -14); c.stroke(); c.restore(); }
// the roof walker in the hook: a pale old man pacing behind the parapet
function roofWalker(c, t, a) { const u = t * 0.42, x = 360 + 120 * Math.sin(u), f = Math.cos(u) >= 0 ? 1 : -1; c.save(); c.globalAlpha = a; glow(c, x, APT.top - 60, 70, 'rgba(140,170,255,0.35)'); toon(c, Object.assign({ x, y: APT.top + 4, s: 0.36, f, t, pose: 'walk', ph: t * 3.2, eyes: 'void', blink: false, mouth: 'line' }, SHARMAG)); c.restore(); }
function towerLight(c, cam, k = 1) { const [mx, my, mr] = toScreen(cam, 1.6, 401, 437), [rx, ry] = toScreen(cam, 1.6, 360, APT.top - 80); darkness(c, 0.42 * k, [{ x: mx, y: my, r: 170 * mr, k: 0.8 }, { x: rx, y: ry, r: 260 * mr, k: 0.45 }]); }
// bedroom, night: lead lying on the bed, blanket; o.lead overrides, o.ghost = alpha of Sharma ji standing by the bed
function bedroom(c, t, cam, o = {}) { view(c, cam, [OUT01, { d: 1.0, live: (c) => windowGlass(c, WIN01, 0.1) }, WALL01, { d: 0.97, live: (c, t) => curtainsArt(c, WIN01, 0.62, t, '#3e4a6a') }, BED01,
    { d: 0.79, live: (c, t) => { if (o.prints) o.prints(c, t); if (o.ghost) { c.save(); c.globalAlpha = o.ghost; glow(c, 300, 820, 220, 'rgba(120,160,255,0.3)'); toon(c, Object.assign({ x: 300, y: 1060, s: 1.02, f: 1, t, eyes: 'void', blink: false, look: [0.8, 0.6], mouth: o.gMouth || 'line', breathe: true }, SHARMAG, o.gO || {})); c.restore(); }
      lying(c, 640, 905, Object.assign({ s: 0.62, t, f: 1, eyes: 'wide', blink: false, look: [1, 0], mouth: 'line' }, ME01, o.lead || {})); blanketArt(c, o.blanketX || 548, 908, o.blanketW || 160, '#5a4a7a'); } }], t);
  nightLight(c, cam, WIN01, 1, 1, o.extra || []); if (o.ghost) ghostGlow(c, cam, 300, 820); }
// the ceiling seen from the bed; steps = [[t, x, y, ang, side]] become dust puffs + dark prints that fade
const CEIL01 = { d: 1.0, cache: ['ceil01', -500, -500, 1220, 1800, (c) => ceilingArt(c)] };
const CSTEPS = (() => { const a = [], pts = [[17.45, -20, 210], [18.25, 90, 300], [19.05, 170, 390], [19.85, 250, 470], [20.65, 300, 560], [21.45, 345, 640]]; pts.forEach(([t, x, y], i) => a.push([t, x + (i % 2 ? 26 : -26), y, 2.35, i % 2])); [[23.65, 250, 520], [24.3, 160, 430]].forEach(([t, x, y], i) => a.push([t, x + (i % 2 ? -26 : 26), y, -0.8, i % 2])); return a; })();
function ceilShot(c, t, cam, o = {}) { view(c, cam, [CEIL01, { d: 1.0, live: (c, t) => { CSTEPS.forEach(([ts, x, y, ang]) => { if (t < ts) return; const a = 1 - span(t, ts + 1.2, ts + 3.2); if (a > 0) dustPrint(c, x, y, ang, 0.95, 'rgba(14,10,16,0.55)', a * inn(t, ts, 0.15)); dustFall(c, x, y, t, ts, { n: 30, spread: 110 }); });
      if (o.ring) { const [x, y] = [345, 600]; c.save(); c.globalAlpha = o.ring; c.strokeStyle = '#ff4b5c'; c.lineWidth = 7; c.setLineDash([18, 12]); c.lineDashOffset = -t * 40; c.beginPath(); c.arc(x, y, 150, 0, TAU); c.stroke(); c.restore(); } } },
    { d: 0.6, live: (c, t) => fanArt(c, 360, 760, 0.95, 0.4 + 0.05 * Math.sin(t * 0.7)) }], t);
  darkness(c, 0.62, [{ x: W / 2, y: H * 0.55, r: 560, k: 0.55 }]); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.07; c.fillStyle = '#5a7aff'; c.fillRect(0, 0, W, H); c.restore(); }

// =============================== SHOTS ===============================
// 0  Hook: 2 AM, the tower; someone pale paces the roof above the only lit window (ours).
function sHook(c, t) { const cam = camAt([[0, ...aim(1.6, 360, 560, 0.1)], [TL.top, ...aim(1.6, 370, 470, 0.4)], [TL.cut[1], ...aim(1.6, 370, 430, 0.55)]], t);
  view(c, cam, [NSKY01, CITY01, TOWER01, { d: 1.6, live: (c, t) => roofWalker(c, t, 0.7 + 0.3 * Math.sin(t * 2.3) ** 2) }, PARA01], t); towerLight(c, cam); fog(c, t, 900, 260, 0.1, 2);
  if (t > TL.top) { const [mx, my, mr] = toScreen(cam, 1.6, 401, 437), p = pop(t, TL.top + 0.1, 0.35, 2); c.save(); c.strokeStyle = '#ffd166'; c.lineWidth = 5; c.globalAlpha = inn(t, TL.top, 0.3); c.strokeRect(mx - 40 * mr, my - 42 * mr, 80 * mr, 84 * mr); c.restore();
    if (p > 0) { c.save(); c.translate(mx + 150, my + 40); c.scale(p, p); chip(c, 'HUMARA FLAT · TOP FLOOR', 0, 0, { f: TITLE_F(20), bg: '#ffd166', fg: '#16141c', a: 'center', r: 8 }); c.restore(); }
    const [rx, ry] = toScreen(cam, 1.6, 360, APT.top - 150), q = pop(t, 5.3, 0.35, 2); if (q > 0) { c.save(); c.translate(rx, ry - 40); c.scale(q, q); chip(c, 'TOH UPAR KAUN?', 0, 0, { f: TITLE_F(26), bg: '#ff4b5c', fg: '#fff', a: 'center', r: 8 }); c.restore(); } } }
// 1  New flat, 10th floor (dusk tilt, floors count up). Above it, only the roof.
function sTower(c, t) { const cam = camAt([[TL.cut[1], ...aim(1.6, 360, 1200, 0.25)], [9.3, ...aim(1.6, 360, 620, 0.3)], [TL.cut[2], ...aim(1.6, 380, 380, 0.5)]], t);
  view(c, cam, [DUSK01, CITY01, TOWER01, PARA01], t); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.12; c.fillStyle = '#ff9a6a'; c.fillRect(0, 0, W, H); c.restore(); towerLight(c, cam, 0.5);
  for (let f = 1; f <= 10; f++) { const tf = 7.35 + (f - 1) * 0.2, p = pop(t, tf, 0.25, 2); if (p <= 0) continue; const [x, y] = toScreen(cam, 1.6, 600, APT.base - (f - 0.5) * APT.fh); c.save(); c.translate(x, y); c.scale(p, p); txt(c, String(f), 0, 12, { f: TITLE_F(f === 10 ? 44 : 28), c: f === 10 ? '#ffd166' : 'rgba(255,255,255,0.7)', a: 'center', st: INK, sw: 6 }); c.restore(); }
  if (t > TL.roof) { const [x, y] = toScreen(cam, 1.6, 360, APT.top - 120), p = pop(t, TL.roof + 0.1, 0.35, 2); if (p > 0) { c.save(); c.translate(x, y - 90); c.scale(p, p); chip(c, '⬆ SIRF CHHAT', 0, 0, { f: TITLE_F(26), bg: '#ffd166', fg: '#16141c', a: 'center', r: 8 }); c.restore(); } } }
// 2  ...and on the roof door, always a padlock.
function sLock(c, t) { const cam = camAt([[TL.cut[2], ...aim(1, 520, 640, 0.15)], [TL.cut[3], ...aim(1, 580, 640, 0.6)]], t), sw = 0.08 * Math.sin(t * 2.2) * (1 - span(t, 11, 12.8));
  view(c, cam, [DOORWALL, { d: 0.9, live: (c, t) => padlockArt(c, 590, 600, 0.95, { rot: sw }) }], t); darkness(c, 0.5, [{ x: toScreen(cam, 0.9, 590, 620)[0], y: toScreen(cam, 0.9, 590, 620)[1], r: 380, k: 0.75 }]);
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.08; c.fillStyle = '#6a8aff'; c.fillRect(0, 0, W, H); c.restore(); popWord(c, 'HAMESHA TAALA', W / 2, 260, t, 11.3, { px: 44, col: '#ffd166', hold: 1.4 }); }
// 3  First night, exactly 2 AM — thak... thak... thak. Dust drifts down onto the bed; my eyes snap open.
function sBed(c, t) { const sy = shakeY(t, [TL.k1, TL.k2, TL.k3], 10), z = lerp(0.35, 0.75, ez.inout3(span(t, TL.cut[3], TL.cut[4]))), cam = camAt([[TL.cut[3], ...aim(0.6, 510, 840, 0.5)], [TL.cut[4], ...aim(0.6, 520, 830, 0.95)]], t); cam.y += sy;
  const wide = t > TL.k1; bedroom(c, t, cam, { lead: { eyes: wide ? 'wide' : 'normal', look: [1, 0], sweat: t > TL.k3 } });
  [TL.k1, TL.k2, TL.k3].forEach((h, i) => { const [x, y] = toScreen(cam, 0.79, 520 + i * 40, 520); dustFall(c, x, y - 300, t, h, { n: 40, spread: 160, life: 1.8 }); popWord(c, 'THAK', 220 + i * 140, 330 + i * 30, t, h, { px: 46, col: '#fff', hold: 0.45, shake: true }); });
  timeChip(c, 'RAAT 2:00', t, 13.0, 15.3, 250, '#ff4b5c'); }
// 4  On the ceiling: someone pacing slowly... the steps come right above my bed and stop. (One continuous ceiling shot.)
function sCeil(c, t) { const cam = camAt([[TL.cut[4], ...aim(1, 200, 400, 0.15)], [TL.stop, ...aim(1, 340, 600, 0.45)], [TL.cut[5], ...aim(1, 345, 610, 0.6)]], t); cam.y += shakeY(t, CSTEPS.map((s) => s[0]), 5);
  ceilShot(c, t, cam, { ring: span(t, TL.stop, TL.stop + 0.4) }); if (t > TL.stop) { const p = pop(t, TL.stop + 0.1, 0.35, 2); c.save(); c.translate(W / 2, 250); c.scale(p, p); chip(c, 'THEEK MERE UPAR', 0, 0, { f: TITLE_F(34), bg: '#ff4b5c', fg: '#fff', a: 'center', r: 10 }); c.restore(); } }
// 5  My face: the eyes follow the steps back... then they stop again.
function sFace(c, t) { const cam = camAt([[TL.cut[5], ...aim(0.79, 520, 870, 0.95)], [TL.cut[6], ...aim(0.79, 510, 870, 1.08)]], t), u = ez.inout3(span(t, TL.back, TL.stop2)), stopped = t > TL.stop2;
  bedroom(c, t, cam, { lead: { eyes: stopped ? 'scared' : 'wide', look: [0.7, lerp(0.5, -0.7, u)], mouth: stopped ? 'o' : 'line', sweat: true }, blanketX: 540, blanketW: 170 }); }
// 6  Morning: the guard hands me the roof key.
function sKey(c, t) { const cam = camAt([[TL.cut[6], ...aim(0.6, 360, 860, 0.3)], [TL.cut[7], ...aim(0.6, 380, 840, 0.45)]], t), give = ez.inout3(span(t, 26.2, 27.0));
  const gd = Object.assign({ x: 470, y: 1120, s: 1.0, f: -1, t, eyes: 'normal', look: [-0.8, 0], mouth: 'line', arms: [lerp(0.2, 1.25, give), lerp(0.4, 0.15, give), -0.1, 0.3] }, GUARD01), me = Object.assign({ x: 230, y: 1120, s: 0.97, f: 1, t, eyes: 'normal', look: [0.8, 0], mouth: 'line', arms: [lerp(0.15, 1.1, give), 0.3, -0.1, 0.3] }, ME01);
  view(c, cam, [GATE01, { d: 0.6, live: (c, t) => { toon(c, me); toon(c, gd); const [hx, hy] = handPos(gd, gd.arms); keyArt(c, hx, hy, 0.45, 0.4, give); } }], t);
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.1; c.fillStyle = '#ffd8a0'; c.fillRect(0, 0, W, H); c.restore(); timeChip(c, 'SUBAH', t, 25.75, 27.6, 250, '#ffd166'); }
// 7  The padlock: a thick coat of dust. My finger draws a line through it. Nobody has opened it in years.
function sDust(c, t) { const cam = camAt([[TL.cut[7], ...aim(1, 590, 640, 0.55)], [TL.cut[8], ...aim(1, 590, 660, 0.95)]], t), sw = ez.inout3(span(t, TL.swipe, TL.swipe + 0.8));
  view(c, cam, [DOORWALL, { d: 0.9, live: (c, t) => { padlockArt(c, 590, 600, 0.95, { dust: 1, swipe: sw, seed: 1 }); const hk = span(t, TL.swipe - 0.5, TL.swipe) * (1 - span(t, TL.swipe + 1.0, TL.swipe + 1.5)); if (hk > 0) handArt(c, 530 + 140 * sw, 720 + (1 - hk) * 360, 0.5, { rot: -0.2, skin: ME01.skin, sleeve: ME01.jacket, wound: false }); } }], t);
  const [lx, ly] = toScreen(cam, 0.9, 590, 620); darkness(c, 0.35, [{ x: lx, y: ly, r: 420, k: 0.7 }]); fog(c, t, 520, 400, 0.08, 4);
  bigWord(c, 'SAALON SE BAND', W / 2, 270, t, TL.saal + 0.1, 46, '#ffd166', 1.6); }
// 8  The roof: bare footprints in the dust, going round and round.
const RING = { cx: 380, cy: 1110, rx: 250, ry: 92, n: 20 };
function ringPrints(c, t, t0, t1, a = 1) { for (let i = 0; i < RING.n; i++) { const th = -PI / 2 + i * TAU / RING.n, ap = inn(t, lerp(t0, t1, i / RING.n), 0.25); if (ap <= 0) continue; const x = RING.cx + RING.rx * Math.cos(th) + (i % 2 ? 1 : -1) * 12 * Math.cos(th), y = RING.cy + RING.ry * Math.sin(th);
    c.save(); c.translate(x, y); c.scale(1, 0.55); dustPrint(c, 0, 0, th + PI, 0.62, 'rgba(46,40,38,0.62)', ap * a); c.restore(); } }
function roofDay(c, t, cam, live) { view(c, cam, [OVER01, CITYDAY, TERR01, { d: 1.0, live }], t); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.05; c.fillStyle = '#c8d0ff'; c.fillRect(0, 0, W, H); c.restore(); darkness(c, 0.16, [{ x: W / 2, y: H * 0.55, r: 700, k: 0.6 }]); }
function sRoof(c, t) { const near = ez.inout3(span(t, TL.nange - 0.3, TL.nange + 0.4)) * (1 - ez.inout3(span(t, TL.gol - 0.2, TL.gol + 0.6))), cam = camAt([[TL.cut[8], ...aim(1, 360, 900, 0.0)], [34.5, ...aim(1, 380, 1020, 0.25)], [TL.cut[9], ...aim(1, 380, 1040, 0.3)]], t);
  cam.x += near * 260; cam.y += near * 260; cam.z += near * 0.5;
  roofDay(c, t, cam, (c, t) => { ringPrints(c, t, 33.3, 35.6); if (t > TL.gol) { const u = ((t - TL.gol) * 0.6) % 1, th = -PI / 2 + u * TAU; glow(c, RING.cx + RING.rx * Math.cos(th), RING.cy + RING.ry * Math.sin(th), 70, 'rgba(255,80,90,0.5)'); c.save(); c.strokeStyle = 'rgba(255,75,92,0.6)'; c.lineWidth = 5; c.setLineDash([16, 12]); c.lineDashOffset = -t * 60; c.beginPath(); c.ellipse(RING.cx, RING.cy, RING.rx + 40, RING.ry + 30, 0, 0, TAU); c.stroke(); c.restore(); } });
  const dk = 1 - span(t, TL.cut[8], TL.cut[8] + 0.7); if (dk > 0) { c.fillStyle = `rgba(0,0,0,${0.85 * dk})`; c.fillRect(0, 0, W, H); }
  bigWord(c, 'NANGE PAIR', W / 2, 280, t, TL.nange + 0.05, 52, '#fff', 1.0); bigWord(c, 'GOL-GOL', W / 2, 280, t, TL.gol + 0.1, 52, '#ffd166', 1.4); }
// 9  ...and every print ends at one spot.
const SPOT = [470, 1000];
function sSpot(c, t) { const cam = camAt([[TL.cut[9], ...aim(1, 380, 1040, 0.3)], [42.6, ...aim(1, SPOT[0], SPOT[1] + 20, 0.6)], [TL.cut[10], ...aim(1, SPOT[0], SPOT[1] + 20, 0.7)]], t);
  roofDay(c, t, cam, (c, t) => { ringPrints(c, t, 0, 0.1, 0.8); for (let i = 0; i < 4; i++) { const ap = inn(t, 40.0 + i * 0.5, 0.2), x = lerp(RING.cx + 60, SPOT[0], (i + 1) / 5) + (i % 2 ? 12 : -12), y = lerp(RING.cy - RING.ry, SPOT[1] + 20, (i + 1) / 5); c.save(); c.translate(x, y); c.scale(1, 0.55); dustPrint(c, 0, 0, -0.3, 0.62, 'rgba(46,40,38,0.7)', ap); c.restore(); }
    const ap = inn(t, 42.0, 0.25); [-16, 16].forEach((dx) => { c.save(); c.translate(SPOT[0] + dx, SPOT[1]); c.scale(1, 0.55); dustPrint(c, 0, 0, 0, 0.62, 'rgba(30,26,26,0.85)', ap); c.restore(); });
    if (t > 42.3) { c.save(); c.globalAlpha = inn(t, 42.3, 0.3); c.strokeStyle = '#ff4b5c'; c.lineWidth = 6; c.setLineDash([14, 10]); c.lineDashOffset = -t * 40; c.beginPath(); c.ellipse(SPOT[0], SPOT[1], 90, 46, 0, 0, TAU); c.stroke(); c.restore(); } });
  popWord(c, 'EK HI JAGAH', W / 2, 270, t, 40.3, { px: 44, col: '#ffd166', hold: 2.0 }); }
// 10 Cut-away: that spot on the roof is exactly above my bed.
function sCross(c, t) { const z = lerp(1.0, 1.08, span(t, TL.cut[10], TL.cut[11])); c.fillStyle = '#0c0a14'; c.fillRect(0, 0, W, H); c.save(); c.translate(W / 2, 600); c.scale(z, z); c.translate(-W / 2, -600);
  c.fillStyle = '#8c8682'; c.fillRect(60, 300, 600, 60); c.fillStyle = INK; c.fillRect(60, 296, 600, 5); c.fillStyle = '#5a5662'; c.fillRect(60, 360, 600, 40); txt(c, 'CHHAT', 100, 280, { f: TITLE_F(26), c: '#cfc8c0' });
  [-14, 14].forEach((dx) => { c.save(); c.translate(470 + dx, 312); c.scale(1, 0.4); dustPrint(c, 0, 0, 0, 0.5, 'rgba(30,26,26,0.9)', 1); c.restore(); }); c.save(); c.globalAlpha = 0.85; toon(c, Object.assign({ x: 470, y: 300, s: 0.42, f: -1, t, eyes: 'void', blink: false }, SHARMAG)); c.restore();
  c.fillStyle = '#2e3a50'; c.fillRect(60, 400, 600, 420); c.fillStyle = '#3c3842'; c.fillRect(60, 780, 600, 40); c.beginPath(); c.roundRect(330, 720, 280, 60, 8); inked(c, '#5a3a2a', 4); mattressArt(c, 340, 690, 260, '#c8d0e2'); lying(c, 590, 694, Object.assign({ s: 0.5, t, f: 1, eyes: 'wide', blink: false, look: [1, 0] }, ME01)); blanketArt(c, 480, 696, 120, '#5a4a7a');
  txt(c, 'MERA KAMRA', 100, 460, { f: TITLE_F(26), c: '#cfc8c0' }); const k = ez.out3(span(t, TL.mere, TL.mere + 0.8)); c.save(); c.strokeStyle = '#ff4b5c'; c.lineWidth = 7; c.setLineDash([16, 12]); c.lineDashOffset = -t * 50; c.beginPath(); c.moveTo(470, 340); c.lineTo(470, lerp(340, 640, k)); c.stroke(); c.restore(); if (k > 0.95) { c.fillStyle = '#ff4b5c'; c.beginPath(); c.moveTo(450, 640); c.lineTo(490, 640); c.lineTo(470, 672); c.closePath(); c.fill(); }
  c.restore(); darkness(c, 0.2, [{ x: W / 2, y: 560, r: 600, k: 0.7 }]); }
// 11 Downstairs, the guard, quietly: "You hear the footsteps, don't you?"
function sGuard(c, t) { const cam = camAt([[TL.cut[11], ...aim(0.6, 400, 850, 0.45)], [TL.ask, ...aim(0.6, 430, 810, 0.7)], [TL.cut[12], ...aim(0.6, 440, 800, 0.8)]], t), speak = t > TL.ask && t < 49.7;
  view(c, cam, [STAIR01, { d: 0.6, live: (c, t) => { toon(c, Object.assign({ x: 520, y: 1120, s: 1.08, f: -1, t, eyes: 'normal', look: [-0.8, 0.1], mouth: speak ? talk(t, true) : 'line' }, GUARD01)); toon(c, Object.assign({ x: 170, y: 1160, s: 1.05, f: 1, t, eyes: t > TL.ask + 0.6 ? 'wide' : 'normal', look: [0.8, -0.1], mouth: 'line', sweat: t > TL.ask + 0.8 }, ME01)); } }], t);
  darkness(c, 0.42, [{ x: toScreen(cam, 1, 630, 245)[0], y: toScreen(cam, 1, 630, 245)[1] + 200, r: 520, k: 0.6 }]);
  talkBubble(c, 'Kadmon ki awaaz aati hai na?', W / 2 + 40, 300, t, TL.ask, 49.8, { px: 26, tail: 1, bg: '#16101c', col: '#fff', ring: '#ffd166' }); }
// flashback grade
function sepia(c, k = 1) { c.save(); c.globalCompositeOperation = 'color'; c.globalAlpha = 0.62 * k; c.fillStyle = '#9a7a5a'; c.fillRect(0, 0, W, H); c.restore(); c.save(); c.globalAlpha = 0.12 * k; c.fillStyle = '#2a1a0a'; c.fillRect(0, 0, W, H); c.restore(); }
function roofNight(c, t, cam, live) { view(c, cam, [NSKY01, CITY01, TERR01, { d: 1.0, live }], t); const [mx, my] = toScreen(cam, 10, 575, 150); darkness(c, 0.55, [{ x: mx, y: my + 300, r: 700, k: 0.55 }]); }
// 12 Flashback: Sharma ji, who couldn't sleep, pacing the roof at night.
function sFlash1(c, t) { const x = lerp(600, 260, span(t, TL.cut[12], TL.cut[13] + 0.5)), cam = camAt([[TL.cut[12], ...aim(1, 520, 880, 0.35)], [TL.cut[13], ...aim(1, 300, 900, 0.5)]], t);
  roofNight(c, t, cam, (c, t) => toon(c, Object.assign({ x, y: 1090, s: 1.12, f: -1, t, pose: 'walk', ph: t * 3.6, eyes: 'normal', look: [-0.5, 0.3], mouth: 'line' }, SHARMA)));
  sepia(c); const p = pop(t, 50.4, 0.35, 2); if (p > 0) { c.save(); c.translate(W / 2, 300); c.scale(p, p); chip(c, 'SHARMA JI · PICHHLE KIRAYEDAR', 0, 0, { f: TITLE_F(24), bg: '#e8dcc0', fg: '#2a1a0a', a: 'center', r: 8 }); c.restore(); }
  timeChip(c, 'NEEND NAHI AATI THI', t, 51.0, 52.6, 380, '#e8dcc0'); }
// 13 One night he went for his walk... and never came down. Only one chappal left by the parapet.
function sFlash2(c, t) { const cam = camAt([[TL.cut[13], ...aim(1, 380, 880, 0.3)], [57.6, ...aim(1, 520, 900, 0.45)], [TL.cut[14], ...aim(1, 560, 960, 0.85)]], t), fade = 1 - span(t, 55.6, 57.4), x = lerp(260, 560, span(t, TL.cut[13], 57.4));
  roofNight(c, t, cam, (c, t) => { if (fade > 0) { c.save(); c.globalAlpha = fade; toon(c, Object.assign({ x, y: 1040 - 40 * span(t, TL.cut[13], 57.4), s: 0.9, f: 1, t, pose: 'walk', ph: t * 3.2, eyes: 'normal', mouth: 'line' }, SHARMA)); c.restore(); } chappalArt(c, 585, 1010, 0.9, 0.5); });
  fog(c, t, 820, 300, 0.22, 7); sepia(c); if (t > 57.6) { const [cx, cy] = toScreen(cam, 1, 585, 1010); glow(c, cx, cy, 90, 'rgba(255,220,160,0.35)'); } popWord(c, 'KABHI NEECHE NAHI AAYE', W / 2, 290, t, TL.never, { px: 34, col: '#e8dcc0', hold: 2.0 }); }
// 14 That night, 2 AM again — steps... but not from the roof this time. My eyes slide to the door.
function sNight2(c, t) { const u = ez.inout3(span(t, TL.notroof, TL.cut[15])), cam = camAt([[TL.cut[14], ...aim(0.6, 520, 820, 0.45)], [TL.notroof, ...aim(0.6, 480, 830, 0.55)], [TL.cut[15], ...aim(0.6, 200, 860, 0.55)]], t);
  bedroom(c, t, cam, { lead: { eyes: t > TL.notroof ? 'scared' : 'wide', look: t > TL.notroof ? [0.2, -1] : [1, 0], sweat: true }, blanketX: 530, blanketW: 180, extra: [{ x: toScreen(cam, 1, -65, 750)[0], y: toScreen(cam, 1, -65, 750)[1], r: 120, k: 0.3 }] });
  timeChip(c, 'PHIR RAAT 2:00', t, 60.2, 62.3, 250, '#ff4b5c'); if (t > TL.notroof) popWord(c, 'CHHAT SE NAHI...', W / 2, 330, t, TL.notroof + 0.2, { px: 40, col: '#fff', hold: 1.6 }); }
// 15 Inside my room: dusty bare footprints appear on the floor, one by one, from the door to my bed.
const FSTEPS = [65.0, 65.75, 66.5, 67.25, 68.0, 68.75];
function floorPrints(c, t) { FSTEPS.forEach((ts, i) => { const ap = inn(t, ts, 0.12); if (ap <= 0) return; const x = lerp(-40, 330, i / 5), y = 1080 + (i % 2 ? 22 : -10); c.save(); c.translate(x, y); c.scale(1, 0.5); dustPrint(c, 0, 0, PI / 2, 0.85, 'rgba(226,220,210,0.9)', ap); glow(c, 0, 0, 40, 'rgba(220,230,255,0.25)', ap); c.restore(); dustFall(c, x, y + 10, t, ts, { n: 10, spread: 50, life: 0.8 }); }); }
function sPrints(c, t) { const cam = camAt([[TL.cut[15], ...aim(0.79, 120, 1000, 0.55)], [TL.cut[16], ...aim(0.79, 360, 960, 0.62)]], t);
  bedroom(c, t, cam, { prints: floorPrints, lead: { eyes: 'scared', look: [0.3, -1], sweat: true }, blanketX: 520, blanketW: 190, ghost: 0.12 * span(t, 68.5, 69.9) }); }
// 16 A heavy, old voice by my bed: "Beta... chhat par taala kyun lagwaya?"
function sVoice(c, t) { const g = ez.inout3(span(t, TL.voice, 71.6)), cam = camAt([[TL.cut[16], ...aim(0.79, 420, 860, 0.5)], [TL.beta, ...aim(0.79, 380, 820, 0.75)], [TL.hit, ...aim(0.79, 360, 780, 1.0)]], t);
  bedroom(c, t, cam, { prints: (c, t) => floorPrints(c, 90), ghost: 0.85 * g, gMouth: (t > TL.beta && t < 73.8) || (t > TL.taala && t < 76.1) ? talk(t, true) : 'line', lead: { eyes: 'scared', look: [0.1, -1], sweat: true, mouth: 'o' }, blanketX: 520, blanketW: 190 });
  const [gx, gy] = toScreen(cam, 0.79, 300, 800); waves(c, gx + 60, gy, t, TL.beta, 76.2, 1); breath(c, gx + 40, gy - 20, t, 71.5, 76.3);
  talkBubble(c, 'Beta...', W / 2, 280, t, TL.beta, 74.0, { px: 30, bg: '#0e0c16', col: '#c8d4f0', ring: '#8a98b8' }); talkBubble(c, 'Chhat par taala kyun lagwaya?', W / 2, 280, t, TL.taala, 76.3, { px: 26, bg: '#0e0c16', col: '#c8d4f0', ring: '#8a98b8' }); }
// 17 THE scare: "Mujhe tahalna tha." — his face, right in mine.
function oldScareFace(c, x, y, s, t) { dblFace(c, x, y, s, t, { skin: '#b8c6e4', hair: '#eef2ff', shirt: '#dfe6f4' }); c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round';
  c.fillStyle = 'rgba(20,30,70,0.22)'; [-1, 1].forEach((sd) => { c.beginPath(); c.ellipse(sd * 95, 40, 90, 70, 0, 0, PI); c.fill(); });
  c.strokeStyle = INK; c.lineWidth = 14; [-1, 1].forEach((sd) => { c.beginPath(); c.arc(sd * 95, 10, 98, 0, TAU); c.stroke(); }); c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(0, -14, 6, 0); c.stroke();
  c.strokeStyle = '#c8ccd4'; c.lineWidth = 6; [-1, 1].forEach((sd) => { c.beginPath(); c.arc(sd * 95, 10, 98, 0, TAU); c.stroke(); });
  c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(40, -60); c.lineTo(90, 0); c.lineTo(70, 40); c.moveTo(90, 0); c.lineTo(150, 30); c.stroke();
  c.beginPath(); c.moveTo(-120, 96); c.quadraticCurveTo(-60, 60, 0, 86); c.quadraticCurveTo(60, 60, 120, 96); c.quadraticCurveTo(60, 118, 0, 104); c.quadraticCurveTo(-60, 118, -120, 96); inked(c, '#eef2ff', 5);
  [-1, 1].forEach((sd) => { glow(c, sd * 95 + 8, -4, 30, 'rgba(255,40,40,0.9)', 0.8 + 0.2 * Math.sin(t * 20)); }); c.restore(); }
function sScare(c, t) { const k = span(t, TL.hit, TL.hit + 0.22), sh = (1 - span(t, TL.hit, TL.hit + 0.9)) * 16; c.fillStyle = '#05030a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 560, 600, 'rgba(200,30,40,0.42)');
  oldScareFace(c, W / 2 + Math.sin(t * 80) * sh, 560, lerp(0.62, 1.0, ez.out3(k)) + 0.02 * Math.sin(t * 25), t); scareFX(c, t, TL.hit); }
// 18 CTA: the roof door — the padlock now hangs open.
function sCta(c, t) { const cam = camAt([[TL.cut[18], ...aim(1, 520, 640, 0.3)], [TL.D, ...aim(1, 560, 640, 0.5)]], t);
  view(c, cam, [DOORWALL, { d: 0.9, live: (c, t) => { c.save(); c.translate(560, 560); c.rotate(0.12 * Math.sin(t * 1.5)); padlockArt(c, 30, 40, 0.95, { dust: 0.6, rot: 0.5, seed: 2 }); c.restore(); } }], t); darkness(c, 0.55, [{ x: W / 2 + 150, y: 640, r: 360, k: 0.7 }]); }

const SCENES = [sHook, sTower, sLock, sBed, sCeil, sFace, sKey, sDust, sRoof, sSpot, sCross, sGuard, sFlash1, sFlash2, sNight2, sPrints, sVoice, sScare, sCta];
const CUTS = [{ t: 7.17, d: 0.35, type: 'fade' }, { t: 10.92, d: 0.001 }, { t: 12.89, d: 0.3, type: 'fade' }, { t: 17.29, d: 0.001 }, { t: 23.51, d: 0.001 }, { t: 25.65, d: 0.4, type: 'fade' }, { t: 28.01, d: 0.001 },
  { t: 32.93, d: 0.25, type: 'whip', dir: 1 }, { t: 39.82, d: 0.001 }, { t: 43.22, d: 0.2, type: 'fade' }, { t: 45.45, d: 0.001 }, { t: 50.03, d: 0.5, type: 'fade' }, { t: 54.88, d: 0.001 }, { t: 60.07, d: 0.5, type: 'fade' },
  { t: 64.77, d: 0.001 }, { t: 69.98, d: 0.001 }, { t: 76.39, d: 0.15, type: 'flash', color: '#000' }, { t: 78.24, d: 0.3, type: 'fade' }];
function explainer(ctx, t) { shortExplainer(ctx, t, { q: 'TUM RUKTE YA NIKAL JAATE?', btn: '➕ FOLLOW KARO', chan: 'SOMETHING MYSTERIOUS' }); }

// =================================== SOUND SCORE ===================================
// Night city hum + soft wind on the tower, a metal clink for the padlock, a clock ticking in the bedroom, heavy muffled thuds
// for the steps above (THAK x3, then the pacing), dust, the key, the roof door creak, flashback swish, then bare-foot slaps on the
// floor coming to the bed, heartbeat, the old voice — ONE hit on "mujhe tahalna tha", and the low minor chord for the end.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const thud = (t, g = 1, pan = 0) => { k.voice(t, { f: [[0, 92], [0.07, 46]], dur: 0.26, gain: 0.34 * g, pan, filter: 'lowpass', ff: 240 }); k.hiss(t, { color: 'brown', dur: 0.14, filter: 'lowpass', ff: 380, gain: 0.09 * g, pan }); k.hiss(t + 0.05, { color: 'pink', dur: 0.5, filter: 'highpass', ff: 3000, gain: 0.006 * g, a: 0.1 }); };
  const slap = (t, g = 1, pan = 0) => { k.voice(t, { f: [[0, 260], [0.04, 110]], dur: 0.07, gain: 0.12 * g, pan, soft: true }); k.hiss(t, { color: 'pink', dur: 0.05, filter: 'bandpass', ff: 2200, q: 1.5, gain: 0.05 * g, pan, soft: true }); };
  const creak = (t, d = 1.2, g = 1) => k.voice(t, { type: 'sawtooth', f: [[0, 170], [d * 0.5, 240], [d, 140]], dur: d, gain: 0.016 * g, a: 0.08, filter: 'bandpass', ff: 900, q: 6, verb: 0.3 });
  const clink = (t, g = 1) => { k.voice(t, { type: 'triangle', f: 'E6', dur: 0.4, gain: 0.025 * g, a: 0.002, verb: 0.4 }); k.voice(t + 0.06, { type: 'triangle', f: 'B6', dur: 0.3, gain: 0.015 * g, a: 0.002, verb: 0.4 }); };
  // 0-12.9 exterior night: city hum, faint roof steps, floor ticks on the tilt, the padlock
  k.voice(0, { type: 'sawtooth', f: 55, dur: 12.9, gain: 0.005, a: 1.0, filter: 'lowpass', ff: 180, bus: 'amb' }); ambNight(k, 0, 12.9, 1.1); k.drone(0, 7.3, { note: 'D2', gain: 0.28 });
  [1.0, 1.9, 2.8, 3.7, 4.6, 5.5].forEach((t, i) => stepSnd(k, t, 0.3, -0.2 + i * 0.08)); for (let f = 0; f < 10; f++) SND.tick1(k, 7.35 + f * 0.2, 0, 0.3);
  clink(11.1); clink(11.9, 0.6); k.drone(10.9, 12.9, { note: 'A1', gain: 0.25 });
  // 12.9-25.6 bedroom night: clock, THAK x3, pacing above, heartbeat
  for (let t = 13.1; t < 25.6; t += 1.0) SND.tick1(k, t, 0.3, 0.32); k.drone(12.9, 25.6, { note: 'D2', gain: 0.3 });
  [TL.k1, TL.k2, TL.k3].forEach((t) => { thud(t, 1.0); k.hiss(t + 0.08, { color: 'pink', dur: 1.2, filter: 'highpass', ff: 4000, gain: 0.008, a: 0.2 }); });
  CSTEPS.forEach(([t], i) => thud(t, 0.75, -0.3 + i * 0.08)); k.voice(TL.stop, { type: 'sine', f: [[0, 'E5'], [1.6, 'Eb5']], dur: 1.9, gain: 0.022, a: 0.05, verb: 0.6 });
  heartSnd(k, 20.7, 25.5, 0.95, 0.62, 0.55);
  // 25.6-45.4 morning: key, dust, roof door creak, wind on the roof, the reveal stings
  [26.45, 26.55, 26.7].forEach((t, i) => clink(t, 0.6 - i * 0.15)); k.hiss(TL.swipe, { color: 'pink', dur: 0.8, filter: 'bandpass', ff: 1600, q: 1.2, gain: 0.03, a: 0.2 }); k.drone(28.0, 32.9, { note: 'F2', gain: 0.22 });
  creak(32.95, 1.4, 1.2); k.hiss(33.0, { color: 'pink', dur: 12.4, filter: 'bandpass', ff: 700, q: 0.5, gain: 0.012, a: 1.0, bus: 'amb' }); k.drone(33.5, 45.4, { note: 'A1', gain: 0.3 });
  k.voice(34.0, { type: 'sine', f: [[0, 'G5'], [1.4, 'F#5']], dur: 1.6, gain: 0.02, a: 0.1, verb: 0.6 }); k.voice(TL.gol, { type: 'sine', f: [[0, 'C5'], [1.6, 'B4']], dur: 1.8, gain: 0.016, a: 0.2, verb: 0.6 });
  k.voice(42.0, { type: 'sine', f: [[0, 'E5'], [1.4, 'Eb5']], dur: 1.6, gain: 0.022, a: 0.05, verb: 0.6 }); k.play('boom', TL.mere, { gain: 0.35 });
  // 45.4-60 guard + flashback
  k.drone(45.4, 50.0, { note: 'D2', gain: 0.3 }); heartSnd(k, 48.0, 50.0, 0.9, 0.8, 0.4);
  k.drone(50.0, 60.0, { note: 'G1', gain: 0.32 }); [50.6, 51.5, 52.4, 53.3, 54.2, 55.1, 56.0, 56.9].forEach((t, i) => stepSnd(k, t, 0.45, 0.3 - i * 0.08));
  k.voice(57.6, { type: 'sine', f: [[0, 'A4'], [2.0, 'G#4']], dur: 2.4, gain: 0.02, a: 0.3, verb: 0.7 });
  // 60-76.4 night again: clock, two roof steps, silence, then bare feet inside the room, heartbeat, the voice
  for (let t = 60.2; t < 76.3; t += 1.0) SND.tick1(k, t, 0.3, 0.28); k.drone(60.1, 76.3, { note: 'D2', gain: 0.32 }); thud(60.9, 0.5); thud(61.6, 0.45);
  FSTEPS.forEach((t, i) => slap(t, 0.9 + i * 0.05, -0.6 + i * 0.12)); heartSnd(k, 66.2, 76.2, 0.9, 0.48, 0.75);
  k.drone(TL.voice, TL.hit, { note: 'F1', gain: 0.45 }); k.voice(TL.voice, { type: 'sine', f: [[0, 'A4'], [6, 'Ab4']], dur: 6.3, gain: 0.012, a: 0.8, verb: 0.7 }); whisperSnd(k, TL.beta, 1.0, 0.6); whisperSnd(k, TL.taala, 1.8, 0.6);
  // THE hit + end
  hitSnd(k, TL.hit); k.drone(TL.hit + 0.4, TL.cta, { note: 'D2', gain: 0.45 }); ctaSnd(k);
}
// REAL-SOUND CUES: soft wind under the tower hook, a cinematic swish on the title and into the flashback, the drum in the one scare.
SAMPLE_CUES.push([0.0, 'graveyard_wind', { gain: 0.09, dur: 11.5, fadeIn: 1.2, fadeOut: 2.0 }]);
SAMPLE_CUES.push([0.95, 'horror_swish', { gain: 0.26, hitAt: 0.99, dur: 2.0, fadeOut: 0.6 }]);
SAMPLE_CUES.push([TL.sharma, 'horror_swish', { gain: 0.2, hitAt: 0.99, dur: 2.0, fadeOut: 0.6 }]);
SAMPLE_CUES.push([54.9, 'graveyard_wind', { gain: 0.13, from: 2.0, dur: 5.1, fadeIn: 1.0, fadeOut: 1.5 }]);
SAMPLE_CUES.push([TL.hit, 'hit_drum', { gain: 0.6, hitAt: 0.03 }]);
