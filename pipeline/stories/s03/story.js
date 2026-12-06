// =====================================================================================================
// STORY: "Train mein saamne wali aunty ne paratha khilaya... par wo berth toh poore safar khaali thi"  ·  Horror Toon 2.5D short  ·  s03 (82.7 s)
// Night train, sleeper coach. The aunty on the opposite berth, red shawl, feeds me aloo paratha: "My son was your age too."
// 3 AM the TT marks her berth VACANT: "Which aunty? This berth is going empty." I turn — only the red shawl. "Nobody sits
// here. Twenty years ago this coach burned; a mother kept searching for her son." Morning: in my bag an old steel dibba,
// scratched on the lid: "Mere bete ke liye". And the paratha inside... still warm. (THE scare: her burnt face in the lid.)
// Voice: Speko → Google Charon at 1.0x, pauses tightened.
// =====================================================================================================
const TL = { D: 82.73, cut: [0, 6.81, 9.82, 14.18, 20.63, 26.71, 33.64, 42.72, 48.12, 52.17, 58.41, 62.41, 70.06, 72.75, 74.39],
  khaali: 3.84, sleeper: 8.3, shawl: 12.41, beta: 15.12, lo: 17.18, ghar: 19.51, mera: 24.29, chart: 31.22, ask: 34.7, look: 36.98, kaun: 39.57, empty: 44.15, shawlonly: 45.27,
  ttsay: 49.87, aag: 52.17, maa: 55.11, subah: 58.41, bag: 59.46, dibba: 62.41, scratch: 65.14, mere: 68.05, paratha: 70.06, garam: 72.15, hit: 72.75, cta: 74.39, sub: 80.17 };
const TITLE = { t: [0.15, 6.5], l1: 'SAAMNE WALI AUNTY NE PARATHA KHILAYA', l2: 'PAR WO BERTH KHAALI THI' };
const CAPS = [
  [0, 3.31, 'Train mein saamne wali *aunty* ne paratha khilaya...'], [3.84, 6.26, 'par wo berth toh *poore safar khaali* thi.'],
  [6.81, 7.85, 'Raat ki *train*.'], [8.3, 9.32, 'Sleeper coach.'], [9.82, 11.96, 'Mere saamne wali berth par ek *aunty*,'], [12.41, 13.66, '*laal shawl* odhe.'],
  [14.18, 14.63, 'Boli —'], [15.12, 16.67, '"Beta, *akele* ja rahe ho?'], [17.18, 19.08, 'Lo, *aloo ka paratha* khao.'], [19.51, 20.12, 'Ghar ka hai."'],
  [20.63, 22.85, 'Bahut *apnapan* tha unki baaton mein.'], [23.36, 23.81, 'Boli —'], [24.29, 26.19, '"Mera *beta* bhi teri umar ka tha."'],
  [26.71, 28.72, 'Raat *teen baje* TT aaya.'], [29.22, 30.83, 'Saamne wali berth dekhi,'], [31.22, 33.18, 'aur *chart* par kuch likh diya.'],
  [33.64, 34.2, 'Maine kaha —'], [34.7, 36.18, '"Aunty ka *ticket* nahi dekhenge?"'], [36.98, 39.06, 'TT ne mujhe *ajeeb nazar* se dekha.'], [39.57, 42.22, '"*Kaun aunty*? Ye berth toh *khaali* ja rahi hai."'],
  [42.72, 43.66, 'Maine mudkar dekha.'], [44.15, 45.05, 'Berth *khaali* thi.'], [45.27, 47.62, 'Bas *laal shawl* padi thi.'],
  [48.12, 49.38, 'TT ne dheere se kaha —'], [49.87, 51.67, '"Is berth par *koi nahi* baithta.'], [52.17, 54.61, '*Bees saal* pehle isi coach mein *aag* lagi thi.'], [55.11, 55.67, 'Ek *maa*'], [56.16, 57.97, 'apne *bete* ko dhoondhti reh gayi."'],
  [58.41, 59.0, 'Subah'], [59.46, 61.69, 'station par utarkar *bag* khola.'], [62.41, 64.78, 'Andar ek *purana steel ka dibba* tha.'], [65.14, 67.26, 'Dhakkan par *khurachkar* likha tha —'], [68.05, 69.56, '"*Mere bete ke liye*."'],
  [70.06, 71.65, 'Aur andar rakha paratha...'], [72.15, 73.44, '*abhi bhi garam* tha.'],
  [74.39, 75.61, 'Tum wo *paratha khaate*?'], [76.03, 79.67, 'Comment mein batao. Aur aisi hi *rahasyamayi* kahaniyon ke liye'], [80.17, 82.73, '*Something Mysterious* ko *follow* kar lo.'],
];
const RULES = [];
const END = null;
`__SHARED__`

// ---- cast ----  (a young guy travelling alone: maroon sweater, jeans; the aunty in a saffron saree with a red shawl, hair in a bun;
//                  the TT in a black coat with a chart; her ghost later: burnt face under the red shawl)
const ME03 = { jacket: '#7a2a3a', pants: '#2a3a5a', skin: '#c98e6a', hair: '#151010', sleeves: 'long', bag: false };
const AUNTY = { jacket: '#d88a40', pants: '#d88a40', skin: '#b87a56', hair: '#141010', hairStyle: 'bun', robe: true, shawl: '#b81e2a', sleeves: 'long', bag: false };
const TT = { jacket: '#1c1c24', pants: '#1c1c24', skin: '#9a6a48', hair: '#2a2420', mustache: true, sleeves: 'long', bag: false };

// ---- sets ----
const WIN03 = { x: 220, y: 330, w: 280, h: 300 };
const BAY = { d: 1.0, cache: ['bay03', -500, -400, 1220, 1500, (c) => coachBayArt(c, -500, 1220, WIN03, { num: '34' })] };
const OUTT = { d: 4, live: (c, t) => trainNight(c, -400, 100, 1500, 800, t, { speed: 520 }) };
const NSKY03 = SKY('sky03', { moon: [560, 220, 36], horizon: 1000, stars: 110, seed: 's03', clouds: 3 });
const PLAINS = { d: 3, cache: ['plains03', -900, 600, 1600, 1500, (c) => { hillsArt(c, -900, 1600, 900, 80, '#1c1838', 'p03'); c.fillStyle = '#120f22'; c.fillRect(-900, 900, 2500, 600); }] };
const PLATFORM = { d: 1.0, cache: ['plat03', -500, -400, 1220, 1600, (c) => { c.fillStyle = '#c9b48a'; c.fillRect(-500, -400, 1720, 1300); c.fillStyle = '#e8d8b0'; c.fillRect(-500, -400, 1720, 120); [-200, 300, 800].forEach((x) => { c.beginPath(); c.rect(x, -280, 40, 1180); inked(c, '#7a6a50', 3); });
  c.beginPath(); c.rect(80, 120, 420, 90); inked(c, '#f0c020', 4); txt(c, 'STATION', 290, 180, { f: TITLE_F(44), c: '#1a1a1a', a: 'center' }); c.fillStyle = '#8a8070'; c.fillRect(-500, 900, 1720, 700); c.fillStyle = '#e0c040'; c.fillRect(-500, 900, 1720, 16); c.fillStyle = INK; c.fillRect(-500, 896, 1720, 5); }] };
// the bay with people: aunty on the right berth facing left, me on the left berth facing right
function bay(c, t, cam, o = {}) { view(c, cam, [OUTT, BAY, { d: 0.75, live: (c, t) => { berthArt(c, 110, 880, 300, 1); berthArt(c, 610, 880, 300, -1);
      if (o.shawlOnly) { c.save(); c.translate(620, 880); c.beginPath(); c.moveTo(-120, 0); c.quadraticCurveTo(-60, -40, 20, -16); c.quadraticCurveTo(80, -50, 130, -6); c.lineTo(130, 6); c.lineTo(-120, 6); c.closePath(); inked(c, AUNTY.shawl, 3.5); c.restore(); }
      const au = Object.assign({ x: 600, y: 1010, s: 1.0, f: -1, t, pose: 'chair', eyes: 'normal', look: [-0.8, 0.1], mouth: 'smile' }, AUNTY, o.au || {}); if (o.offer) au.arms = [lerp(0.7, 1.4, o.offer), lerp(-0.95, -0.15, o.offer), 0.6, -0.8];
      if (o.aunty) { c.save(); c.globalAlpha = o.aunty; toon(c, au); c.restore(); }
      if (o.me !== false) toon(c, Object.assign({ x: 140, y: 1010, s: 1.0, f: 1, t, pose: 'chair', eyes: 'normal', look: [0.8, 0], mouth: 'line' }, ME03, o.meO || {}));
      if (o.offer && o.aunty > 0.05) { const [hx, hy0] = handPos(au, au.arms), hy = hy0 - 12; c.save(); c.globalAlpha = o.aunty; c.beginPath(); c.ellipse(hx, hy, 70, 18, 0, 0, TAU); inked(c, '#c0c4cc', 3); c.beginPath(); c.ellipse(hx, hy - 8, 56, 12, 0, 0, TAU); inked(c, '#d8a050', 2.5); for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; c.save(); c.globalAlpha = 0.4 * (1 - u); c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.moveTo(hx - 20 + i * 20, hy - 20 - u * 20); c.quadraticCurveTo(hx - 30 + i * 20, hy - 60 - u * 40, hx - 20 + i * 20, hy - 90 - u * 60); c.stroke(); c.restore(); }  c.restore(); }
      if (o.tt) toon(c, Object.assign({ x: 690, y: 1230, s: 1.22, f: -1, t, eyes: 'normal', look: [-0.8, 0.1], mouth: 'line' }, TT, o.ttO || {})); } }], t);
  const [lx, ly] = toScreen(cam, 1.0, 360, 120); darkness(c, o.dark == null ? 0.5 : o.dark, [{ x: lx, y: ly + 300, r: 620, k: 0.55 }].concat(o.lights || [])); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = o.warm ? 0.1 : 0.06; c.fillStyle = o.warm ? '#ffb070' : '#5a7aff'; c.fillRect(0, 0, W, H); c.restore(); }

// =============================== SHOTS ===============================
// 0  Hook: she holds out a paratha... and then her berth is empty.
function sHook(c, t) { const g = 1 - span(t, TL.khaali + 0.2, TL.khaali + 1.2), cam = camAt([[0, ...aim(0.75, 360, 820, 0.3)], [TL.cut[1], ...aim(0.75, 470, 800, 0.55)]], t);
  bay(c, t, cam, { aunty: g, shawlOnly: g < 0.5, offer: g > 0.3 ? 0.8 : 0, meO: { eyes: g < 0.6 ? 'wide' : 'normal', look: [0.9, 0] }, au: { mouth: 'smile' } });
  if (g < 0.5) { const [x, y] = toScreen(cam, 0.75, 610, 720), p = pop(t, TL.khaali + 1.0, 0.35, 2); if (p > 0) { c.save(); c.translate(x, y); c.scale(p, p); chip(c, 'BERTH 34 · KHAALI', 0, 0, { f: TITLE_F(24), bg: '#c0182a', fg: '#fff', a: 'center', r: 8 }); c.restore(); } } }
// 1  The night train (outside, a train racing across dark plains), sleeper coach.
function sTrain(c, t) { const cam = camAt([[TL.cut[1], ...aim(1.4, 300, 700, 0.1)], [TL.cut[2], ...aim(1.4, 420, 720, 0.3)]], t), x = -700 - (t - TL.cut[1]) * 260;
  view(c, cam, [NSKY03, PLAINS, { d: 1.4, live: (c, t) => { c.fillStyle = '#0c0a16'; c.fillRect(-900, 900, 2600, 600); c.fillStyle = '#3a3440'; c.fillRect(-900, 896, 2600, 12); for (let i = 0; i < 40; i++) { const sx = -900 + ((i * 70 - t * 30) % 2800 + 2800) % 2800; c.fillStyle = '#241e2a'; c.fillRect(sx, 908, 40, 10); } trainSideArt(c, x, 900, 5, t); } }], t);
  darkness(c, 0.45, [{ x: W / 2, y: 650, r: 500, k: 0.4 }]); timeChip(c, 'RAAT KI TRAIN', t, 6.9, 8.2, 260, '#ffd166'); if (t > TL.sleeper) popWord(c, 'SLEEPER COACH · S7', W / 2, 260, t, TL.sleeper, { px: 38, col: '#fff', hold: 1.2 }); }
// 2  Across from me, an aunty in a red shawl.
function sAunty(c, t) { const cam = camAt([[TL.cut[2], ...aim(0.75, 360, 800, 0.35)], [TL.cut[3], ...aim(0.75, 560, 780, 0.8)]], t);
  bay(c, t, cam, { aunty: 1, au: { look: [-0.8, 0], mouth: 'smile' }, meO: { look: [0.9, 0] } }); if (t > TL.shawl) { const [x, y, r] = toScreen(cam, 0.75, 596, 850); c.save(); c.globalAlpha = inn(t, TL.shawl, 0.3) * (0.6 + 0.4 * Math.sin(t * 5)); c.strokeStyle = '#ff4b5c'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 70 * r, 0, TAU); c.stroke(); c.restore(); } }
// 3  "Beta, travelling alone? Here, have an aloo paratha. Home-made."
function sOffer(c, t) { const k = ez.inout3(span(t, TL.lo - 0.2, TL.lo + 0.8)), cam = camAt([[TL.cut[3], ...aim(0.75, 400, 800, 0.5)], [TL.cut[4], ...aim(0.75, 380, 790, 0.7)]], t), speak = (t > TL.beta && t < 16.67) || (t > TL.lo && t < 20.12);
  bay(c, t, cam, { aunty: 1, offer: 0.2 + 0.8 * k, au: { mouth: speak ? talk(t, true) : 'smile' }, meO: { look: [0.9, 0.1], mouth: k > 0.8 ? 'smile' : 'line' }, warm: true, dark: 0.42 });
  talkBubble(c, 'Beta, akele ja rahe ho?', W / 2 + 40, 300, t, TL.beta, 16.9, { px: 26, tail: 1 }); talkBubble(c, 'Lo, aloo ka paratha khao. Ghar ka hai.', W / 2, 300, t, TL.lo, 20.4, { px: 22, tail: 1 }); }
// 4  So much warmth in her words. "My son was your age too."
function sWarm(c, t) { const cam = camAt([[TL.cut[4], ...aim(0.75, 360, 780, 0.45)], [TL.mera, ...aim(0.75, 560, 760, 0.85)], [TL.cut[5], ...aim(0.75, 580, 750, 1.0)]], t), speak = t > TL.mera && t < 26.19;
  bay(c, t, cam, { aunty: 1, au: { mouth: speak ? talk(t, true) : 'smile', eyes: t > TL.mera ? 'shut' : 'normal', blink: false, tear: t > 25.2 }, meO: { look: [0.9, 0], mouth: 'smile', arms: [1.1 + Math.sin(t * 6) * 0.15, -1.6, 0.6, -0.8] }, warm: true, dark: 0.4 });
  talkBubble(c, 'Mera beta bhi teri umar ka tha.', W / 2, 300, t, TL.mera, 26.5, { px: 24, tail: 1 }); }
// 5  3 AM: the TT comes, looks at her berth, writes on his chart.
function sTT(c, t) { const cam = camAt([[TL.cut[5], ...aim(0.75, 420, 800, 0.4)], [TL.chart, ...aim(0.75, 560, 820, 0.6)], [TL.cut[6], ...aim(0.75, 560, 820, 0.65)]], t);
  if (t > TL.chart + 0.3 && t < 33.4) { c.fillStyle = '#2a2a34'; c.fillRect(0, 0, W, H); paperPage(c, W / 2, 620, 520, 640, { head: 'RESERVATION CHART · S7', write: (c, w, h) => { [['31', 'R. SHARMA', ''], ['32', 'A. KHAN', ''], ['33', 'YOU', ''], ['34', '—', 'VACANT']].forEach(([n, nm, v], i) => { const y = -h / 2 + 170 + i * 80; txt(c, n, -w / 2 + 90, y, { f: MONO(26), c: '#2a2a3a' }); txt(c, nm, -w / 2 + 160, y, { f: MONO(24), c: '#2a2a3a' }); if (v) handWrite(c, v, -w / 2 + 330, y, span(t, 31.6, 32.6), { px: 30, col: 'rgba(170,20,30,0.9)' }); }); } }); darkness(c, 0.35, [{ x: W / 2, y: 600, r: 500, k: 0.7 }]); return; }
  bay(c, t, cam, { aunty: 1, au: { mouth: 'line', look: [-0.8, 0.2] }, meO: { look: [0.6, 0.3], eyes: 'normal' }, tt: true, ttO: { look: [-0.9, -0.2] }, lights: [{ x: toScreen(cam, 0.75, 600, 760)[0], y: toScreen(cam, 0.75, 600, 760)[1], r: 260, k: 0.4 }] });
  timeChip(c, 'RAAT 3:00', t, 26.8, 28.6, 260, '#ff4b5c'); }
// 6  "Won't you check aunty's ticket?" — the TT stares: "Which aunty? This berth is going empty."
function sAsk(c, t) { const cam = camAt([[TL.cut[6], ...aim(0.75, 300, 820, 0.55)], [TL.look, ...aim(0.75, 520, 860, 0.6)], [TL.cut[7], ...aim(0.75, 560, 860, 0.75)]], t), meSpeak = t > TL.ask && t < 36.18, ttSpeak = t > TL.kaun && t < 42.22;
  bay(c, t, cam, { aunty: 1, au: { mouth: 'line', look: [-0.9, 0.1], eyes: t > TL.kaun ? 'void' : 'normal', blink: false }, meO: { mouth: meSpeak ? talk(t, true) : 'line', look: t > TL.look ? [0.9, -0.3] : [0.8, 0.1] }, tt: true, ttO: { mouth: ttSpeak ? talk(t, true) : 'line', eyes: t > TL.look ? 'wide' : 'normal', look: [-0.9, 0.2] } });
  talkBubble(c, 'Aunty ka ticket nahi dekhenge?', W / 2 - 40, 300, t, TL.ask, 36.5, { px: 24, tail: -1 }); talkBubble(c, 'Kaun aunty? Ye berth toh khaali ja rahi hai.', W / 2, 300, t, TL.kaun, 42.6, { px: 22, tail: 1, bg: '#16101c', col: '#fff', ring: '#ffd166' }); }
// 7  I turn around. The berth is empty. Only the red shawl.
function sEmpty(c, t) { const cam = camAt([[TL.cut[7], ...aim(0.75, 220, 820, 0.7)], [TL.empty - 0.2, ...aim(0.75, 600, 840, 0.7)], [TL.cut[8], ...aim(0.75, 620, 880, 1.15)]], t);
  bay(c, t, cam, { aunty: 0, shawlOnly: true, meO: { eyes: t > TL.empty ? 'wide' : 'normal', look: [0.9, 0.2], sweat: t > TL.empty, mouth: t > TL.empty ? 'o' : 'line' }, dark: 0.55 });
  if (t > TL.shawlonly) { const [x, y] = toScreen(cam, 0.75, 620, 870); glow(c, x, y, 160, 'rgba(255,60,60,0.25)'); } bigWord(c, 'KHAALI', W / 2, 270, t, TL.empty + 0.1, 64, '#ff4b5c', 1.4); }
// 8  The TT, low: "Nobody sits on this berth."
function sGrave(c, t) { const cam = camAt([[TL.cut[8], ...aim(0.75, 640, 880, 0.9)], [TL.cut[9], ...aim(0.75, 660, 860, 1.15)]], t), speak = t > TL.ttsay && t < 51.67;
  bay(c, t, cam, { aunty: 0, shawlOnly: true, me: false, tt: true, ttO: { mouth: speak ? talk(t, true) : 'line', look: [-0.9, 0.3], sweat: true }, dark: 0.55 }); talkBubble(c, 'Is berth par koi nahi baithta.', W / 2, 300, t, TL.ttsay, 52.0, { px: 26, tail: 1, bg: '#16101c', col: '#fff', ring: '#ff4b5c' }); }
// 9  Flashback, 20 years ago: the coach on fire; a mother searching for her son through the smoke.
function sFire(c, t) { const cam = camAt([[TL.cut[9], ...aim(0.75, 400, 820, 0.4)], [TL.cut[10], ...aim(0.75, 480, 800, 0.75)]], t), walk = span(t, TL.cut[9], TL.cut[10]);
  view(c, cam, [OUTT, BAY, { d: 0.75, live: (c, t) => { berthArt(c, 110, 880, 300, 1); berthArt(c, 610, 880, 300, -1); toon(c, Object.assign({ x: lerp(640, 300, walk), y: 1010, s: 1.0, f: -1, t, pose: 'walk', ph: t * 5, eyes: 'scared', look: [-0.6, -0.3], mouth: t > TL.maa ? 'o' : 'pant', arms: [1.6 + Math.sin(t * 4) * 0.2, -0.3, 1.2, -0.3] }, AUNTY)); } }], t);
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const x = (i * 130 + Math.sin(t * 3 + i) * 30) % W, h = 160 + 80 * Math.sin(t * 6 + i * 2); glow(c, x, H - 220, h, 'rgba(255,110,30,0.45)'); } c.restore(); fog(c, t, 300, 600, 0.35, 9);
  c.save(); c.globalCompositeOperation = 'color'; c.globalAlpha = 0.5; c.fillStyle = '#9a5a2a'; c.fillRect(0, 0, W, H); c.restore(); timeChip(c, '20 SAAL PEHLE', t, 52.3, 54.8, 250, '#ffd8a0'); if (t > TL.maa) popWord(c, 'BETAAA...', W / 2, 330, t, TL.maa + 0.2, { px: 46, col: '#ffd8a0', hold: 2.4, shake: true }); }
// 10 Morning, the station: I open my bag.
function sStation(c, t) { const cam = camAt([[TL.cut[10], ...aim(0.6, 360, 820, 0.3)], [TL.cut[11], ...aim(0.6, 360, 860, 0.6)]], t), open = span(t, TL.bag + 0.6, TL.bag + 1.6);
  view(c, cam, [PLATFORM, { d: 0.6, live: (c, t) => { toon(c, Object.assign({ x: 300, y: 1120, s: 1.05, f: 1, t, eyes: 'normal', look: [0.6, 0.8], mouth: 'line', arms: [0.9, -0.4, 0.7, -0.3] }, ME03)); c.beginPath(); c.roundRect(370, 960, 200, 150, 18); inked(c, '#2a3a2a', 4); c.beginPath(); c.moveTo(380, 970); c.lineTo(560, 970 - 60 * open); c.lineTo(560, 990 - 60 * open); c.lineTo(380, 990); c.closePath(); inked(c, '#3a4a3a', 3); if (open > 0.5) glow(c, 470, 990, 80, 'rgba(255,240,220,0.4)'); } }], t);
  c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.1; c.fillStyle = '#ffd8a0'; c.fillRect(0, 0, W, H); c.restore(); timeChip(c, 'SUBAH', t, 58.5, 60.6, 260, '#ffd166'); }
// 11 Inside: an old steel dibba. Scratched on the lid: "Mere bete ke liye."
function sDibba(c, t) { c.fillStyle = '#2a3a2a'; c.fillRect(0, 0, W, H); const z = lerp(1, 1.12, span(t, TL.cut[11], TL.cut[12])), lidOn = t < TL.scratch, sk = span(t, TL.mere, TL.mere + 1.2);
  c.save(); c.translate(W / 2, 640); c.scale(z, z); c.translate(-W / 2, -640); tiffinArt(c, W / 2, 760, 1.2, t, { open: false }); if (lidOn) tiffinArt(c, W / 2, 760, 1.2, t, { lid: [0, -20, 0, 0.21] });
  else { tiffinArt(c, W / 2, 760, 1.2, t, { lid: [0, -300, 0, 0.92], scratch: sk > 0 ? 'MERE BETE KE LIYE'.slice(0, Math.ceil(17 * sk)) : '' }); handArt(c, W / 2 + 250, 470, 1.0, { rot: -1.9, skin: ME03.skin, sleeve: ME03.jacket, wound: false }); } c.restore(); darkness(c, 0.35, [{ x: W / 2, y: 600, r: 520, k: 0.7 }]); }
// 12 And the paratha inside... still warm. In the steel lid, behind me, she is there.
function sWarmP(c, t) { c.fillStyle = '#2a3a2a'; c.fillRect(0, 0, W, H); const z = lerp(1.0, 1.15, span(t, TL.cut[12], TL.cut[13])), fc = span(t, TL.garam - 0.3, TL.hit);
  c.save(); c.translate(W / 2, 640); c.scale(z, z); c.translate(-W / 2, -640); tiffinArt(c, W / 2, 860, 1.25, t, { open: true, steam: 1, lid: [0, -420, 0, 0.92], reflect: (c) => { c.save(); c.beginPath(); c.ellipse(0, 0, 190, 170, 0, 0, TAU); c.clip(); c.globalAlpha = 0.85 * fc; gauntFace(c, 20, 30, 0.42, t, { veil: AUNTY.shawl, burnt: true, skin: '#8a6a58', shirt: AUNTY.jacket, open: 0.3 }); c.restore(); } }); c.restore();
  darkness(c, 0.35, [{ x: W / 2, y: 640, r: 520, k: 0.7 }]); if (t > 70.6) popWord(c, 'ABHI BHI GARAM...', W / 2, 1000, t, 71.0, { px: 34, col: '#ffd8a0', hold: 1.6 }); }
// 13 THE scare: her burnt face, the red shawl, right in mine.
function sScare(c, t) { const k = span(t, TL.hit, TL.hit + 0.22), sh = (1 - span(t, TL.hit, TL.hit + 0.9)) * 16; c.fillStyle = '#05030a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 560, 600, 'rgba(220,70,20,0.4)');
  gauntFace(c, W / 2 + Math.sin(t * 80) * sh, 560, lerp(0.7, 1.1, ez.out3(k)), t, { veil: AUNTY.shawl, burnt: true, skin: '#8a6a58', shirt: AUNTY.jacket, open: 0.7 + 0.3 * Math.sin(t * 7) ** 2, eyeGlow: 'rgba(255,140,60,0.8)' }); scareFX(c, t, TL.hit); }
// 14 CTA: the empty berth in the moving train — the red shawl, and a steaming dibba.
function sCta(c, t) { const cam = camAt([[TL.cut[14], ...aim(0.75, 560, 840, 0.6)], [TL.D, ...aim(0.75, 600, 860, 0.8)]], t); bay(c, t, cam, { aunty: 0, shawlOnly: true, me: false, dark: 0.55 });
  const [x, y, r] = toScreen(cam, 0.75, 640, 860); tiffinArt(c, x, y - 10, 0.22 * r, t, { open: true, steam: 1 }); }

const SCENES = [sHook, sTrain, sAunty, sOffer, sWarm, sTT, sAsk, sEmpty, sGrave, sFire, sStation, sDibba, sWarmP, sScare, sCta];
const CUTS = [{ t: 6.81, d: 0.35, type: 'fade' }, { t: 9.82, d: 0.3, type: 'fade' }, { t: 14.18, d: 0.001 }, { t: 20.63, d: 0.001 }, { t: 26.71, d: 0.4, type: 'fade' }, { t: 33.64, d: 0.001 }, { t: 42.72, d: 0.25, type: 'whip', dir: 1 },
  { t: 48.12, d: 0.001 }, { t: 52.17, d: 0.5, type: 'fade' }, { t: 58.41, d: 0.5, type: 'fade' }, { t: 62.41, d: 0.001 }, { t: 70.06, d: 0.001 }, { t: 72.75, d: 0.15, type: 'flash', color: '#000' }, { t: 74.39, d: 0.3, type: 'fade' }];
function explainer(ctx, t) { shortExplainer(ctx, t, { q: 'TUM WO PARATHA KHAATE?', btn: '➕ FOLLOW KARO', chan: 'SOMETHING MYSTERIOUS' }); }

// =================================== SOUND SCORE ===================================
// The train: a steady low rumble with the clack-clack of the rails all night, a soft whistle, the TT's pen, the swish when she is
// gone, a fire roar in the flashback, the morning platform hum, the bag zip, the steel lid — ONE hit when her face is in the lid.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const rumble = (t0, t1, g = 1) => { k.hiss(t0, { color: 'brown', dur: t1 - t0, filter: 'lowpass', ff: 220, gain: 0.03 * g, a: 0.6, bus: 'amb' }); for (let t = t0 + 0.2; t < t1; t += 0.86) { k.voice(t, { f: [[0, 120], [0.05, 60]], dur: 0.08, gain: 0.07 * g, filter: 'lowpass', ff: 400, soft: true }); k.voice(t + 0.17, { f: [[0, 110], [0.05, 55]], dur: 0.08, gain: 0.06 * g, filter: 'lowpass', ff: 400, soft: true }); } };
  const clink = (t, g = 1) => { k.voice(t, { type: 'triangle', f: 'E6', dur: 0.4, gain: 0.025 * g, a: 0.002, verb: 0.4 }); k.voice(t + 0.06, { type: 'triangle', f: 'B6', dur: 0.3, gain: 0.015 * g, a: 0.002, verb: 0.4 }); };
  rumble(0, 52.2, 1); rumble(52.2, 58.4, 0.6); k.drone(0, 6.9, { note: 'D2', gain: 0.25 }); k.voice(TL.khaali + 0.3, { type: 'sine', f: [[0, 'E5'], [1.6, 'Eb5']], dur: 1.9, gain: 0.022, a: 0.05, verb: 0.6 });
  k.voice(7.0, { type: 'triangle', f: [[0, 'A4'], [1.2, 'A4']], dur: 1.3, gain: 0.02, a: 0.08, verb: 0.6 }); k.voice(7.0, { type: 'triangle', f: [[0, 'C#5'], [1.2, 'C#5']], dur: 1.3, gain: 0.014, a: 0.08, verb: 0.6 });
  k.drone(9.8, 26.7, { note: 'F2', gain: 0.18 }); clink(17.5); clink(18.0, 0.6);
  k.drone(26.7, 42.7, { note: 'D2', gain: 0.3 }); [27.0, 27.5, 28.0].forEach((t) => stepSnd(k, t, 0.7)); for (let x = 31.6; x < 32.6; x += 0.11) k.hiss(x, { color: 'white', dur: 0.06, filter: 'bandpass', ff: 3800, q: 3, gain: 0.012, soft: true });
  heartSnd(k, 37.0, 42.6, 0.95, 0.6, 0.6); k.voice(TL.kaun, { type: 'sine', f: [[0, 'G5'], [1.8, 'F#5']], dur: 2.0, gain: 0.02, a: 0.1, verb: 0.6 });
  k.voice(TL.empty, { type: 'sine', f: [[0, 'E5'], [1.5, 'Eb5']], dur: 1.8, gain: 0.03, a: 0.05, verb: 0.6 }); k.hiss(TL.empty, { color: 'white', dur: 1.2, filter: 'highpass', ff: 5000, gain: 0.03, a: 0.3 }); k.drone(42.7, 52.2, { note: 'A1', gain: 0.38 });
  k.hiss(52.2, { color: 'brown', dur: 6.2, filter: 'lowpass', ff: 900, gain: 0.05, a: 0.8 }); for (let t = 52.5; t < 58; t += 0.23) k.hiss(t, { color: 'white', dur: 0.04, filter: 'highpass', ff: 2500, gain: 0.012 * (0.5 + 0.5 * Math.sin(t * 97)), soft: true }); k.drone(52.2, 58.4, { note: 'G1', gain: 0.35 });
  k.hiss(58.4, { color: 'pink', dur: 4.0, filter: 'bandpass', ff: 700, q: 0.5, gain: 0.012, a: 0.6, bus: 'amb' }); k.hiss(TL.bag + 0.6, { color: 'white', dur: 0.7, filter: 'bandpass', ff: 3000, q: 2, gain: 0.03, a: 0.05 });
  k.drone(62.4, TL.hit, { note: 'D2', gain: 0.38 }); clink(64.9); k.voice(TL.mere, { type: 'sine', f: [[0, 'C5'], [1.6, 'B4']], dur: 1.9, gain: 0.022, a: 0.2, verb: 0.7 }); clink(70.1, 1.2); k.hiss(70.3, { color: 'pink', dur: 2.0, filter: 'highpass', ff: 3000, gain: 0.006, a: 0.4 });
  heartSnd(k, 68.0, TL.hit - 0.1, 0.8, 0.45, 0.7); whisperSnd(k, TL.garam, 0.8, 0.6);
  hitSnd(k, TL.hit); k.drone(TL.hit + 0.4, TL.cta, { note: 'D2', gain: 0.45 }); rumble(TL.cta, TL.D, 0.5); ctaSnd(k);
}
// REAL-SOUND CUES: a swish into the fire flashback, the drum in the one scare.
SAMPLE_CUES.push([TL.aag + 0.05, 'horror_swish', { gain: 0.24, hitAt: 0.99, dur: 2.0, fadeOut: 0.6 }]);
SAMPLE_CUES.push([TL.hit, 'hit_drum', { gain: 0.6, hitAt: 0.03 }]);
