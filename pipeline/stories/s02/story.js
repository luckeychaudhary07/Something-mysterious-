// =====================================================================================================
// STORY: "Exam mein bagal wale ladke ne saare answer bataye... par wo seat toh 15 saal se khaali thi"  ·  Horror Toon 2.5D short  ·  s02 (75.2 s)
// Board maths exam, I know nothing. From seat 14 a thin boy in an old yellowed shirt whispers every answer for three hours.
// Outside, Sir goes pale: "Nobody sits on seat 14. Fifteen years ago a boy collapsed there mid-paper and never got up."
// Result: 100/100. On the last page of my copy, someone else's handwriting: "This time I wrote your paper... next year
// you'll write mine." (THE scare). Voice: Speko → Google Charon at 1.0x, pauses tightened.
// =====================================================================================================
const TL = { D: 75.23, cut: [0, 7.56, 11.27, 12.76, 18.44, 22.92, 27.05, 34.45, 40.15, 47.88, 52.01, 58.81, 63.34, 65.51],
  khaali: 4.11, mujhe: 9.62, q: 15.17, a: 16.77, shirt: 20.21, sir: 29.88, seat: 32.9, sirsay: 36.88, gir: 44.97, utha: 46.24, sau: 50.58, line: 54.8, gasp: 58.17,
  isbaar: 58.81, agle: 62.09, hit: 63.34, cta: 65.51, sub: 72.33 };
const TITLE = { t: [0.15, 7.2], l1: 'BAGAL WALE NE SAARE JAWAAB BATAYE', l2: 'PAR WO SEAT 15 SAAL SE KHAALI THI' };
const CAPS = [
  [0, 3.58, 'Exam mein bagal wale ladke ne *saare jawaab* bataye...'], [4.11, 7.03, 'par wo seat toh *pandrah saal* se khaali thi.'],
  [7.56, 8.96, 'Board ka *maths* ka paper.'], [9.62, 10.88, 'Mujhe *kuch nahi* aa raha tha.'], [11.27, 12.25, 'Haath *kaanp* rahe the.'],
  [12.76, 14.65, 'Tabhi bagal se *dheemi awaaz* —'], [15.17, 16.24, '"Sawaal *chaar*...'], [16.77, 17.88, 'jawaab *bahattar*."'],
  [18.44, 19.7, 'Ek *dubla* sa ladka.'], [20.21, 22.41, 'Purani, *peeli pad chuki* safed shirt.'], [22.92, 26.55, 'Wo poore *teen ghante* bina ruke jawaab batata raha.'],
  [27.05, 29.36, 'Bahar nikalkar maine *sir* se poocha —'], [29.88, 32.45, '"Sir, mere bagal wala ladka *kaun* tha?'], [32.9, 33.93, 'Seat number *chaudah*?"'],
  [34.45, 36.38, 'Sir ka *chehra utar* gaya.'], [36.88, 39.63, '"Chaudah number seat par hum *kisi ko nahi* bithaate.'],
  [40.4, 43.44, 'Pandrah saal pehle *isi seat* par'], [43.68, 45.74, 'ek ladka paper dete-dete *gir gaya* tha.'], [46.24, 47.28, 'Phir *utha hi nahi*."'],
  [47.88, 48.73, '*Result* aaya.'], [49.25, 51.84, 'Maths mein *sau mein se sau*.'], [52.01, 54.47, 'Par meri copy ke *aakhri panne* par'], [54.8, 57.62, 'kisi aur ki *likhawat* mein ek line thi —'],
  [58.81, 61.48, '"Is baar maine *tera paper* likha...'], [62.09, 65.0, '*agle saal* tu *mera* likhega."'],
  [65.51, 68.19, 'Tum hote toh uske bataye *jawaab likhte*?'], [68.69, 69.38, 'Comment karo.'], [69.88, 72.18, 'Aur aisi hi *rahasyamayi* kahaniyon ke liye'], [72.33, 75.23, '*Something Mysterious* ko *follow* kar lo.'],
];
const RULES = [];
const END = null;
`__SHARED__`

// ---- cast ----  (board exam: me in the school's light-blue shirt; the boy in an old, yellowed white shirt, too pale, too thin;
//                  Sir: grey hair, glasses, brown sweater — an old teacher who knows the story)
const ME02 = { jacket: '#9cc2e6', pants: '#26304a', skin: '#c98e6a', hair: '#151010', sleeves: 'short', bag: false };
const BOY02 = { jacket: '#e3d8a8', pants: '#3a3a40', skin: '#c2bfa8', hair: '#100c0a', sleeves: 'short', bag: false };
const SIR02 = { jacket: '#7a5a40', pants: '#3a3a44', skin: '#a8724c', hair: '#9a948c', glasses: true, mustache: true, sleeves: 'long', bag: false };
const KIDS = [{ jacket: '#9cc2e6', pants: '#26304a', skin: '#b07a52', hair: '#1a1010', hairStyle: 'long' }, { jacket: '#9cc2e6', pants: '#26304a', skin: '#d0a07a', hair: '#201410' }, { jacket: '#9cc2e6', pants: '#26304a', skin: '#8e5e3e', hair: '#120c0a', hairStyle: 'curly' }];

// ---- sets ----
const HALL = { d: 1.6, cache: ['hall02', -600, -400, 1320, 1700, (c) => { classWallArt(c, -600, 1320, { windows: [[-420, 160, 200, 320], [-140, 160, 200, 320], [580, 160, 200, 320], [860, 160, 200, 320]], tubes: [[-60, 40], [360, 40], [780, 40]], charts: [[110, 230, 120, 150, '#e8d890', 'SILENCE'], [470, 250, 90, 120, '#d8a0a0', '']] });
  c.beginPath(); c.rect(140, 100, 440, 74); inked(c, '#f2eee0', 4); txt(c, 'BOARD EXAM 2026 · MATHS', 360, 148, { f: TITLE_F(26), c: '#7a1a1a', a: 'center' }); }] };
const CORR02 = { d: 1.0, cache: ['corr02', -500, -400, 1220, 1700, (c) => { c.fillStyle = '#d4c9a6'; c.fillRect(-500, -400, 1720, 1300); c.fillStyle = '#5e7a5a'; c.fillRect(-500, 640, 1720, 300); c.fillStyle = INK; c.fillRect(-500, 636, 1720, 6);
  [-260, 760].forEach((x) => { c.beginPath(); c.rect(x, -400, 90, 1340); inked(c, '#c2b690', 4); }); c.beginPath(); c.rect(120, 220, 300, 220); inked(c, '#6a4a2a', 4); c.fillStyle = '#b89a6a'; c.fillRect(130, 230, 280, 200);
  [[150, 250, '#f0ead6'], [270, 262, '#e8d8a0'], [190, 340, '#f0ead6']].forEach(([x, y, col]) => { c.save(); c.translate(x, y); c.rotate(0.04); c.beginPath(); c.rect(0, 0, 100, 70); inked(c, col, 2.5); c.restore(); }); txt(c, 'NOTICE', 270, 212, { f: CAP_F(22), c: '#3a2a1a', a: 'center' });
  c.beginPath(); c.rect(500, 300, 170, 60); inked(c, '#2a3a5a', 3); txt(c, 'EXAM HALL 3', 585, 340, { f: CAP_F(20), c: '#f0e6c8', a: 'center' }); c.fillStyle = '#8a8478'; c.fillRect(-500, 940, 1720, 760); c.fillStyle = INK; c.fillRect(-500, 936, 1720, 5);
  c.fillStyle = 'rgba(0,0,0,0.08)'; for (let x = -500; x < 1220; x += 100) c.fillRect(x, 940, 4, 760); }] };
const MY = { x: 230, y: 905 }, HIS = { x: 500, y: 905 }, DESKY = 880;
function kidsRow(c, t, o = {}) { [[120, KIDS[0]], [380, KIDS[1]], [620, KIDS[2]]].forEach(([x, k], i) => { toon(c, Object.assign({ x, y: 870, s: 0.66, f: i % 2 ? -1 : 1, t, pose: 'chair', eyes: 'shut', blink: false, mouth: 'line', sleeves: 'short', bag: false }, k)); frontDesk(c, x - 95, 830, 190, { top: '#8a6040', col: '#6a4428' }); deskSheet(c, x, 828, 110, 0.6); }); }
// the exam row: me + the boy at seat 14 (o.boy = alpha, o.slump = 0..1 fall onto the desk)
function examRow(c, t, cam, o = {}) { const writing = o.writing ? Math.sin(t * 18) * 0.12 : 0;
  view(c, cam, [HALL, { d: 1.15, live: (c, t) => kidsRow(c, t) }, { d: 0.6, live: (c, t) => {
      if (o.me !== false) toon(c, Object.assign({ x: MY.x, y: MY.y, s: 1.0, f: 1, t, pose: 'chair', eyes: 'normal', look: [0.4, 0.4], mouth: 'line', arms: [0.8 + writing, -0.95, 0.6, -0.8] }, ME02, o.meO || {}));
      if (o.boy) { c.save(); c.globalAlpha = o.boy; const sl = o.slump || 0; c.translate(HIS.x, HIS.y - 70); c.rotate(-sl * 0.85); c.translate(-HIS.x, -(HIS.y - 70)); toon(c, Object.assign({ x: HIS.x, y: HIS.y, s: 0.96, f: -1, t, pose: 'chair', eyes: 'normal', blink: false, look: [-0.6, 0.3], mouth: 'line', arms: [0.8 + (o.boyWrite ? Math.sin(t * 16) * 0.12 : 0), -0.95, 0.6, -0.8] }, BOY02, o.boyO || {})); c.restore(); }
      else if (o.chairOut != null) chairArt(c, HIS.x + 40 + 60 * o.chairOut, HIS.y, 1.05, -1, '#6a4628');
      frontDesk(c, MY.x - 125, DESKY, 250); deskSheet(c, MY.x + 10, DESKY - 2, 170, o.myInk == null ? 0.5 : o.myInk);
      frontDesk(c, HIS.x - 120, DESKY, 240, { tag: '14', tagCol: o.tagRed ? '#c0182a' : '#2a2018' }); deskSheet(c, HIS.x - 10, DESKY - 2, 160, o.hisInk || 0); if (o.pencil != null) { c.save(); c.translate(HIS.x + 30 + 60 * o.pencil, DESKY - 6 + 90 * Math.max(0, o.pencil - 0.6)); c.rotate(o.pencil * 6); c.beginPath(); c.rect(-30, -4, 60, 8); inked(c, '#e8c040', 2); c.restore(); } } }], t);
  const fl = o.flicker ? (Math.sin(t * 37) > 0.7 ? 0.15 : 0) : 0; darkness(c, (o.dark == null ? 0.32 : o.dark) + fl, [{ x: toScreen(cam, 1.6, 360, 40)[0], y: toScreen(cam, 1.6, 360, 40)[1] + 300, r: 700, k: 0.55 }]); }
function flickerOn(t, a, b) { return t > a && t < b; }

// =============================== SHOTS ===============================
// 0  Hook: the boy at seat 14 whispering answers to me... then the seat is empty — 15 years empty.
function sHook(c, t) { const cam = camAt([[0, ...aim(0.6, 370, 740, 0.25)], [TL.khaali, ...aim(0.6, 400, 740, 0.45)], [TL.cut[1], ...aim(0.6, 440, 730, 0.6)]], t), gone = span(t, TL.khaali + 0.3, TL.khaali + 1.2);
  examRow(c, t, cam, { boy: 1 - gone, chairOut: 0, boyO: { mouth: t < TL.khaali && Math.sin(t * 13) > 0.3 ? 'o' : 'line' }, meO: { look: [0.8, 0], eyes: t > TL.khaali ? 'wide' : 'normal' }, tagRed: gone > 0.5, flicker: gone > 0 && gone < 1 });
  if (gone > 0.5) { const [x, y] = toScreen(cam, 0.6, HIS.x, 700), p = pop(t, TL.khaali + 0.9, 0.35, 2); if (p > 0) { c.save(); c.translate(x, y); c.scale(p, p); chip(c, 'SEAT 14 · 15 SAAL SE KHAALI', 0, 0, { f: TITLE_F(22), bg: '#c0182a', fg: '#fff', a: 'center', r: 8 }); c.restore(); } } }
// 1  Board maths paper. I know nothing. (wide → push in on my face)
function sHall(c, t) { const cam = camAt([[TL.cut[1], ...aim(0.6, 360, 640, 0.0)], [TL.mujhe, ...aim(0.6, 330, 700, 0.3)], [TL.cut[2], ...aim(0.6, 250, 740, 0.85)]], t), lost = t > TL.mujhe;
  examRow(c, t, cam, { boy: 0, chairOut: 0, meO: { eyes: lost ? 'scared' : 'normal', look: lost ? [0.1, 0.7] : [0.4, 0.4], sweat: lost, mouth: lost ? 'wobble' : 'line' }, myInk: 0.05 }); clockArt(c, toScreen(cam, 1.6, 640, 300)[0], toScreen(cam, 1.6, 640, 300)[1], 34 * toScreen(cam, 1.6, 0, 0)[2], 10, 5); }
// 2  My hands tremble over the paper.
function sHands(c, t) { c.fillStyle = '#6a4628'; c.fillRect(0, 0, W, H); const sh = Math.sin(t * 55) * 4; paperPage(c, W / 2, 620, 560, 760, { head: 'MATHEMATICS · Q.4', rot: -0.04, write: (c, w, h) => { txt(c, 'Solve:  (x + 8) × 6 = ?', -w / 2 + 90, -h / 2 + 150, { f: MONO(24), c: '#2a2a3a' }); txt(c, 'Ans:', -w / 2 + 90, -h / 2 + 250, { f: MONO(24), c: '#2a2a3a' }); } });
  handArt(c, 470 + sh, 820 + sh * 0.5, 1.3, { rot: -0.5, skin: ME02.skin, sleeve: ME02.jacket, wound: false }); c.save(); c.translate(440 + sh, 760); c.rotate(-0.6); c.beginPath(); c.rect(-6, -90, 12, 120); inked(c, '#2a4a9a', 2.5); c.restore();
  darkness(c, 0.25, [{ x: W / 2, y: 600, r: 600, k: 0.7 }]); popWord(c, 'KUCH NAHI AATA...', W / 2, 260, t, 11.4, { px: 40, col: '#fff', hold: 1.0, shake: true }); }
// 3  From beside me, a faint voice: "Question four... answer seventy-two."
function sWhisper(c, t) { const cam = camAt([[TL.cut[3], ...aim(0.6, 360, 780, 0.55)], [TL.cut[4], ...aim(0.6, 380, 760, 0.85)]], t), talking = (t > TL.q && t < 16.24) || (t > TL.a && t < 17.88);
  examRow(c, t, cam, { boy: 1, boyO: { look: [-1, 0.1], mouth: talking && Math.sin(t * 14) > 0 ? 'o' : 'line' }, meO: { eyes: t > 13.4 ? 'wide' : 'scared', look: [0.9, 0], sweat: true }, myInk: 0.1, flicker: t > 12.8 && t < 13.4 });
  const [bx, by] = toScreen(cam, 0.6, HIS.x - 40, 720); waves(c, bx, by, t, TL.q - 0.1, 17.9, -1);
  talkBubble(c, 'Sawaal 4...', W / 2 + 60, 280, t, TL.q, 16.5, { px: 30, bg: '#0e0c16', col: '#e8e2c0', ring: '#8a8670', tail: 1 }); talkBubble(c, 'Jawaab 72.', W / 2 + 60, 280, t, TL.a, 18.3, { px: 32, bg: '#0e0c16', col: '#ffd166', ring: '#8a8670', tail: 1 }); }
// 4  A thin boy. An old shirt gone yellow. (close on him; he never blinks)
function sBoy(c, t) { const cam = camAt([[TL.cut[4], ...aim(0.6, 480, 760, 0.85)], [TL.cut[5], ...aim(0.6, 490, 740, 1.1)]], t);
  examRow(c, t, cam, { boy: 1, boyO: { look: [-0.9, 0.2], mouth: 'line' }, meO: { eyes: 'wide' }, dark: 0.42 }); const [x, y] = toScreen(cam, 0.6, HIS.x, 620); glow(c, x, y, 220, 'rgba(220,210,160,0.12)');
  if (t > TL.shirt) { const p = pop(t, TL.shirt + 0.2, 0.35, 2); c.save(); c.translate(W / 2, 260); c.scale(p, p); chip(c, 'PURANI · PEELI · SHIRT', 0, 0, { f: TITLE_F(26), bg: '#e3d8a8', fg: '#2a2018', a: 'center', r: 8 }); c.restore(); } }
// 5  Three hours without a pause: the wall clock races, my sheet fills up, he keeps whispering.
function sHours(c, t) { const u = span(t, TL.cut[5], 26.6), cam = camAt([[TL.cut[5], ...aim(0.6, 360, 700, 0.35)], [TL.cut[6], ...aim(0.6, 360, 690, 0.5)]], t);
  examRow(c, t, cam, { boy: 1, boyO: { look: [-1, 0.1], mouth: Math.sin(t * 12) > 0.2 ? 'o' : 'line' }, meO: { eyes: 'normal', look: [0.2, 0.8] }, writing: true, myInk: lerp(0.1, 1, u) });
  const [cx, cy, cr] = toScreen(cam, 1.6, 640, 300); const mins = lerp(5, 185, u); clockArt(c, cx, cy, 34 * cr, 10 + Math.floor(mins / 60), mins % 60); timeChip(c, '3 GHANTE · BINA RUKE', t, 23.2, 26.6, 260, '#ffd166'); }
// 6  Outside, in the corridor, I ask Sir: "Who was the boy next to me? Seat 14?"
function corridor(c, t, cam, o = {}) { view(c, cam, [CORR02, { d: 0.6, live: (c, t) => { toon(c, Object.assign({ x: 210, y: 1120, s: 1.0, f: 1, t, eyes: 'normal', look: [0.8, -0.1], mouth: 'line' }, ME02, o.me || {})); toon(c, Object.assign({ x: 500, y: 1120, s: 1.05, f: -1, t, eyes: 'normal', look: [-0.8, 0], mouth: 'line' }, SIR02, o.sir || {})); } }], t); darkness(c, o.dark || 0.16, [{ x: W / 2, y: 500, r: 700, k: 0.6 }]); }
function sAsk(c, t) { const cam = camAt([[TL.cut[6], ...aim(0.6, 360, 820, 0.3)], [TL.cut[7], ...aim(0.6, 360, 800, 0.5)]], t), speak = (t > TL.sir && t < 32.45) || (t > TL.seat && t < 33.93);
  corridor(c, t, cam, { me: { mouth: speak ? talk(t, true) : 'line' } }); talkBubble(c, 'Sir, mere bagal wala ladka kaun tha?', W / 2, 300, t, TL.sir, 32.6, { px: 24, tail: -1 }); talkBubble(c, 'Seat number 14?', W / 2, 300, t, TL.seat, 34.3, { px: 30, tail: -1, col: '#c0182a' }); }
// 7  Sir's face drains: "Nobody ever sits on seat 14."
function sSir(c, t) { const cam = camAt([[TL.cut[7], ...aim(0.6, 470, 880, 0.75)], [TL.cut[8], ...aim(0.6, 485, 860, 1.05)]], t), pale = span(t, 35.0, 36.0), speak = t > TL.sirsay && t < 39.63;
  corridor(c, t, cam, { dark: 0.3, sir: Object.assign({ eyes: pale > 0.2 ? 'wide' : 'normal', sweat: pale > 0.5, mouth: speak ? talk(t, true) : (pale > 0.3 ? 'o' : 'line'), look: [-0.6, 0.2] }, pale > 0.5 ? { skin: '#b89a80' } : {}), me: { eyes: 'wide' } });
  if (pale > 0) { c.fillStyle = `rgba(160,190,255,${0.1 * pale})`; c.fillRect(0, 0, W, H); } talkBubble(c, '14 number seat par hum kisi ko nahi bithaate.', W / 2, 280, t, TL.sirsay, 39.9, { px: 22, bg: '#16101c', col: '#fff', ring: '#ffd166', tail: 1 }); }
// 8  Flashback, 15 years ago: a boy writing on seat 14... he falls onto the desk. He never got up.
function sepia02(c) { c.save(); c.globalCompositeOperation = 'color'; c.globalAlpha = 0.65; c.fillStyle = '#9a7a5a'; c.fillRect(0, 0, W, H); c.restore(); c.fillStyle = 'rgba(42,26,10,0.14)'; c.fillRect(0, 0, W, H); }
function sFlash(c, t) { const sl = ez.inout3(span(t, TL.gir - 0.1, TL.gir + 0.5)), cam = camAt([[TL.cut[8], ...aim(0.6, 470, 720, 0.6)], [TL.gir, ...aim(0.6, 480, 760, 0.75)], [TL.cut[9], ...aim(0.6, 490, 800, 1.0)]], t);
  examRow(c, t, cam, { me: false, boy: 1, boyWrite: sl === 0, slump: sl, boyO: { eyes: sl > 0.5 ? 'shut' : 'normal', look: [-0.2, 0.9], mouth: sl > 0.5 ? 'o' : 'line' }, hisInk: 0.7, pencil: span(t, TL.gir, TL.gir + 0.8), dark: 0.36 });
  sepia02(c); timeChip(c, '15 SAAL PEHLE', t, 40.4, 43.2, 260, '#e8dcc0'); if (t > TL.utha) popWord(c, 'PHIR UTHA HI NAHI', W / 2, 270, t, TL.utha + 0.05, { px: 38, col: '#e8dcc0', hold: 1.4 }); }
// 9  Result: Maths 100/100.
function sResult(c, t) { c.fillStyle = '#2a3446'; c.fillRect(0, 0, W, H); const z = lerp(1, 1.08, span(t, TL.cut[9], TL.cut[10])); c.save(); c.translate(W / 2, 600); c.scale(z, z); c.translate(-W / 2, -600);
  paperPage(c, W / 2, 600, 560, 780, { head: 'BOARD RESULT 2026', rot: 0.02, write: (c, w, h) => { txt(c, 'Roll No. 0013', -w / 2 + 90, -h / 2 + 130, { f: MONO(22), c: '#3a3a4a' }); [['Hindi', '78'], ['English', '81'], ['Science', '74'], ['MATHS', '100']].forEach(([s2, m], i) => { const y = -h / 2 + 230 + i * 88, hi = i === 3; txt(c, s2, -w / 2 + 90, y, { f: MONO(hi ? 28 : 24), c: hi ? '#7a1a1a' : '#2a2a3a' }); txt(c, (hi && t < TL.sau) ? '—' : m + ' / 100', w / 2 - 60, y, { f: MONO(hi ? 30 : 24), c: hi ? '#c0182a' : '#2a2a3a', a: 'right' }); });
    if (t > TL.sau) { const p = pop(t, TL.sau, 0.3, 2.6); c.save(); c.translate(120, 150); c.rotate(-0.3); c.scale(p, p); c.strokeStyle = 'rgba(200,20,40,0.85)'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 90, 0, TAU); c.stroke(); txt(c, '100', 0, 14, { f: TITLE_F(44), c: 'rgba(200,20,40,0.9)', a: 'center' }); c.restore(); } } }); c.restore();
  darkness(c, 0.2, [{ x: W / 2, y: 600, r: 600, k: 0.6 }]); }
// 10 The last page of my copy: an ink stain spreads... someone else's handwriting.
function sLast(c, t) { c.fillStyle = '#1a1822'; c.fillRect(0, 0, W, H); const flip = ez.inout3(span(t, TL.cut[10], TL.cut[10] + 0.6)), z = lerp(1.0, 1.12, span(t, TL.line, TL.cut[11])); c.save(); c.translate(W / 2, 600); c.scale(z * Math.max(0.05, Math.abs(Math.cos(PI * (1 - flip) / 2))), z); c.translate(-W / 2, -600);
  paperPage(c, W / 2, 600, 560, 800, { head: 'ANSWER COPY · LAST PAGE', write: (c) => { const ink = span(t, TL.line, TL.line + 2.5); if (ink > 0) { c.fillStyle = `rgba(20,20,60,${0.55 * ink})`; c.beginPath(); c.ellipse(60, 40, 30 + 70 * ink, 20 + 40 * ink, 0.3, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-40, 120, 10 + 30 * ink, 8 + 20 * ink, 0, 0, TAU); c.fill(); } } }); c.restore();
  darkness(c, 0.3 + 0.2 * span(t, TL.gasp, TL.gasp + 0.5), [{ x: W / 2, y: 600, r: 520, k: 0.7 }]); }
// 11 "This time I wrote your paper... next year, you'll write mine." — the words write themselves.
function sWrite(c, t) { c.fillStyle = '#121018'; c.fillRect(0, 0, W, H); const z = lerp(1.12, 1.3, span(t, TL.cut[11], TL.cut[12])); c.save(); c.translate(W / 2, 600); c.scale(z, z); c.translate(-W / 2, -600);
  paperPage(c, W / 2, 600, 560, 800, { head: 'ANSWER COPY · LAST PAGE', write: (c, w, h) => { c.fillStyle = 'rgba(20,20,60,0.5)'; c.beginPath(); c.ellipse(60, 40, 100, 60, 0.3, 0, TAU); c.fill();
    handWrite(c, 'Is baar maine', -w / 2 + 90, -h / 2 + 200, span(t, TL.isbaar, 59.9), { px: 34 }); handWrite(c, 'tera paper likha...', -w / 2 + 90, -h / 2 + 244, span(t, 59.9, 61.4), { px: 34 });
    handWrite(c, 'Agle saal', -w / 2 + 90, -h / 2 + 330, span(t, TL.agle, 62.7), { px: 40, col: 'rgba(150,10,20,0.92)' }); handWrite(c, 'tu MERA likhega.', -w / 2 + 90, -h / 2 + 380, span(t, 62.6, 63.3), { px: 40, col: 'rgba(150,10,20,0.92)' });
    if (t > 62.4) { c.fillStyle = 'rgba(150,10,20,0.8)'; [[-w / 2 + 120, -h / 2 + 340], [-w / 2 + 260, -h / 2 + 392]].forEach(([x, y], i) => { const dl = span(t, 62.4 + i * 0.3, 63.3) * 120; c.fillRect(x, y, 5, dl); c.beginPath(); c.arc(x + 2.5, y + dl, 5, 0, TAU); c.fill(); }); } } }); c.restore();
  darkness(c, 0.45, [{ x: W / 2, y: 600, r: 480, k: 0.75 }]); }
// 12 THE scare: his face, ink running from the eyes.
function sScare(c, t) { const k = span(t, TL.hit, TL.hit + 0.22), sh = (1 - span(t, TL.hit, TL.hit + 0.9)) * 16; c.fillStyle = '#05030a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 560, 600, 'rgba(200,30,40,0.4)');
  gauntFace(c, W / 2 + Math.sin(t * 80) * sh, 540, lerp(0.75, 1.15, ez.out3(k)), t, { ink: true, open: 0.6 + 0.4 * Math.sin(t * 6) ** 2, skin: BOY02.skin, shirt: BOY02.jacket }); scareFX(c, t, TL.hit); }
// 13 CTA: the empty exam hall; on seat 14 a sheet keeps filling with writing — no one is there.
function sCta(c, t) { const cam = camAt([[TL.cut[13], ...aim(0.6, 470, 760, 0.5)], [TL.D, ...aim(0.6, 490, 760, 0.7)]], t);
  examRow(c, t, cam, { me: false, boy: 0, chairOut: span(t, 66, 70), hisInk: span(t, 66, 74), dark: 0.55, tagRed: true }); }

const SCENES = [sHook, sHall, sHands, sWhisper, sBoy, sHours, sAsk, sSir, sFlash, sResult, sLast, sWrite, sScare, sCta];
const CUTS = [{ t: 7.56, d: 0.35, type: 'fade' }, { t: 11.27, d: 0.001 }, { t: 12.76, d: 0.001 }, { t: 18.44, d: 0.001 }, { t: 22.92, d: 0.001 }, { t: 27.05, d: 0.4, type: 'fade' }, { t: 34.45, d: 0.001 },
  { t: 40.15, d: 0.5, type: 'fade' }, { t: 47.88, d: 0.4, type: 'fade' }, { t: 52.01, d: 0.001 }, { t: 58.81, d: 0.001 }, { t: 63.34, d: 0.15, type: 'flash', color: '#000' }, { t: 65.51, d: 0.3, type: 'fade' }];
function explainer(ctx, t) { shortExplainer(ctx, t, { q: 'TUM USKE JAWAAB LIKHTE?', btn: '➕ FOLLOW KARO', chan: 'SOMETHING MYSTERIOUS' }); }

// =================================== SOUND SCORE ===================================
// Exam-hall room tone, a soft wall-clock tick, tube-light buzz and flicker clicks, pen scratches, the boy's whisper,
// heartbeat in the corridor, a bell, a swish into the flashback and a dull thud when he falls, the stamp on 100,
// a page flip, scratching ink — ONE hit on "tu mera likhega", and the low chord for the end.
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const scratch = (t, d, g = 1) => { for (let x = t; x < t + d; x += 0.11) k.hiss(x, { color: 'white', dur: 0.06, filter: 'bandpass', ff: 3800 + 600 * Math.sin(x * 9), q: 3, gain: 0.012 * g, soft: true }); };
  const buzz = (t0, t1, g = 1) => k.voice(t0, { type: 'sawtooth', f: 100, dur: t1 - t0, gain: 0.003 * g, a: 0.5, filter: 'bandpass', ff: 1200, q: 4, bus: 'amb' });
  const flick = (t) => { k.hiss(t, { color: 'white', dur: 0.04, filter: 'highpass', ff: 3000, gain: 0.03 }); k.hiss(t + 0.12, { color: 'white', dur: 0.03, filter: 'highpass', ff: 3000, gain: 0.02 }); };
  // hall: room tone + clock + tube buzz
  k.hiss(0, { color: 'pink', dur: 27.0, filter: 'bandpass', ff: 600, q: 0.6, gain: 0.012, a: 0.8, bus: 'amb' }); buzz(0, 27.0); for (let t = 0.4; t < 22.9; t += 1.0) SND.tick1(k, t, 0.3, 0.26);
  k.drone(0, 7.6, { note: 'D2', gain: 0.28 }); k.voice(TL.khaali + 0.3, { type: 'sine', f: [[0, 'E5'], [1.6, 'Eb5']], dur: 1.9, gain: 0.025, a: 0.05, verb: 0.6 }); flick(TL.khaali + 0.4); flick(TL.khaali + 0.9);
  scratch(1.0, 2.5, 0.8); k.drone(7.5, 12.8, { note: 'A1', gain: 0.25 }); heartSnd(k, 9.6, 12.7, 0.9, 0.6, 0.55); k.hiss(11.3, { color: 'pink', dur: 1.3, filter: 'bandpass', ff: 2600, q: 2, gain: 0.006, a: 0.2 });
  // whisper + the boy
  flick(12.9); flick(13.2); whisperSnd(k, TL.q - 0.1, 1.2, 0.8); whisperSnd(k, TL.a - 0.1, 1.2, 0.8); k.drone(12.8, 22.9, { note: 'D2', gain: 0.32 }); k.voice(TL.shirt, { type: 'sine', f: [[0, 'G5'], [1.6, 'F#5']], dur: 1.8, gain: 0.018, a: 0.2, verb: 0.6 });
  // three hours: racing ticks + writing
  for (let t = 23.0; t < 26.6; t += 0.12) SND.tick1(k, t, 0, 0.18); scratch(23.0, 3.6, 1.0);
  // corridor: a distant school bell, steps, heartbeat
  for (let i = 0; i < 10; i++) k.voice(27.1 + i * 0.09, { type: 'triangle', f: 'A5', dur: 0.08, gain: 0.012, verb: 0.5 }); [27.6, 28.1, 28.6].forEach((t) => stepSnd(k, t, 0.6)); k.hiss(27.05, { color: 'pink', dur: 13.0, filter: 'bandpass', ff: 800, q: 0.5, gain: 0.01, a: 0.6, bus: 'amb' });
  k.drone(34.4, 40.1, { note: 'A1', gain: 0.35 }); heartSnd(k, 35.0, 40.0, 0.9, 0.62, 0.6); k.voice(TL.sirsay - 0.2, { type: 'sine', f: [[0, 'E5'], [1.6, 'Eb5']], dur: 1.9, gain: 0.02, a: 0.05, verb: 0.6 });
  // flashback: writing, the fall, the pencil, silence
  k.drone(40.1, 47.9, { note: 'G1', gain: 0.32 }); for (let t = 40.4; t < TL.gir; t += 1.0) SND.tick1(k, t, 0.3, 0.24); scratch(40.6, TL.gir - 40.6, 0.7);
  k.voice(TL.gir + 0.25, { f: [[0, 110], [0.08, 50]], dur: 0.3, gain: 0.3, filter: 'lowpass', ff: 300 }); [0.5, 0.7, 0.85, 0.95].forEach((d, i) => k.voice(TL.gir + d, { type: 'triangle', f: 1400 - i * 120, dur: 0.05, gain: 0.02 })); k.voice(TL.utha, { type: 'sine', f: [[0, 'A4'], [1.2, 'G#4']], dur: 1.5, gain: 0.02, a: 0.2, verb: 0.7 });
  // result + the last page + writing
  k.play('pop', 48.0, { f: 500, gain: 0.25, soft: true }); k.play('pop', TL.sau, { f: 300, gain: 0.5 }); k.voice(TL.sau, { f: [[0, 90], [0.05, 50]], dur: 0.15, gain: 0.25 });
  k.hiss(52.05, { color: 'pink', dur: 0.4, filter: 'bandpass', ff: 2000, q: 1, gain: 0.04, a: 0.05 }); k.drone(52.0, 63.3, { note: 'D2', gain: 0.38 }); k.voice(TL.line, { type: 'sine', f: [[0, 'C5'], [2.0, 'B4']], dur: 2.4, gain: 0.02, a: 0.3, verb: 0.7 });
  heartSnd(k, 56.0, 63.2, 0.85, 0.45, 0.7); scratch(TL.isbaar, 2.6, 1.3); scratch(TL.agle, 1.2, 1.6); whisperSnd(k, TL.agle, 1.2, 0.7);
  // THE hit + end
  hitSnd(k, TL.hit); k.drone(TL.hit + 0.4, TL.cta, { note: 'D2', gain: 0.45 }); scratch(66, 8, 0.4); ctaSnd(k);
}
// REAL-SOUND CUES: a cinematic swish into the flashback, the drum in the one scare.
SAMPLE_CUES.push([TL.cut[8] + 0.05, 'horror_swish', { gain: 0.24, hitAt: 0.99, dur: 2.0, fadeOut: 0.6 }]);
SAMPLE_CUES.push([TL.hit, 'hit_drum', { gain: 0.6, hitAt: 0.03 }]);
