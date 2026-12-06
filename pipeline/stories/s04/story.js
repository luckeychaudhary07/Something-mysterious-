// =====================================================================================================
// STORY: "Raat 2 baje khana deliver hua... par maine koi order kiya hi nahi tha"  ·  Horror Toon 2.5D short  ·  s04 (81.3 s)
// I live alone. 2 AM, the doorbell: "Sir, your order — two plates of biryani." My name, my number, my address, placed 1:58 AM...
// from MY phone, with a note: "One plate for me. I'm already inside." The delivery boy, quietly: "The one peeping from the
// window just now... your brother?" The curtain sways — but the window is shut. He runs. A new notification: "Your next
// order: 3 AM." This time... only one plate. (THE scare: my own grinning face behind me.)  Voice: Speko → Google Charon 1.0x.
// =====================================================================================================
const TL = { D: 81.29, cut: [0, 7.23, 11.79, 18.57, 21.69, 30.97, 36.47, 42.87, 50.09, 56.62, 61.18, 68.62, 70.99, 72.32],
  khaali: 3.71, bell: 11.95, open: 13.94, order: 15.33, plates: 17.01, naam: 23.45, number: 24.76, pata: 26.04, time: 27.41, t158: 28.86, mera: 34.85, note1: 39.06, note2: 41.1,
  sir: 45.35, jhaank: 46.22, bhai: 48.63, turn: 50.09, parda: 51.79, band: 55.27, run: 56.62, door: 59.29, notif: 61.18, agla: 64.29, teen: 66.52, isbaar: 68.62, hit: 70.99, cta: 72.32, sub: 78.25 };
const TITLE = { t: [0.15, 6.9], l1: 'RAAT 2 BAJE KHANA DELIVER HUA', l2: 'PAR MAINE ORDER KIYA HI NAHI' };
const CAPS = [
  [0, 3.23, 'Raat *do baje* khana deliver hua...'], [3.71, 6.73, 'par maine *koi order* kiya hi nahi tha.'],
  [7.23, 9.02, 'Main flat mein *akela* rehta hoon.'], [9.52, 11.29, 'Us raat jaldi so gaya tha.'],
  [11.79, 13.43, '*Do baje* doorbell baji.'], [13.94, 14.82, 'Delivery wala —'], [15.33, 16.67, '"Sir, aapka *order*.'], [17.01, 18.07, '*Do plate* biryani."'],
  [18.57, 19.1, '"Bhai,'], [19.58, 21.19, 'maine kuch *order nahi* kiya."'],
  [21.69, 22.95, 'Usne *phone* dikhaya.'], [23.45, 24.31, 'Mera *naam*,'], [24.76, 25.61, 'mera *number*,'], [26.04, 26.91, 'mera *pata*.'], [27.41, 28.36, 'Order ka time —'], [28.86, 30.47, 'ek bajkar *atthaavan* minute.'],
  [30.97, 32.4, 'Maine apna phone khola.'], [32.78, 34.37, 'App mein wo *order* tha.'], [34.85, 36.24, '*Mere hi phone* se.'], [36.47, 38.56, 'Aur neeche ek *note* likha tha —'], [39.06, 40.6, '"*Ek plate* mere liye.'], [41.1, 42.26, '*Main andar hi hoon*."'],
  [42.87, 45.0, 'Delivery wale ne dheere se poocha —'], [45.35, 45.72, '"Sir,'], [46.22, 48.13, 'abhi jo *khidki se jhaank* rahe the...'], [48.63, 49.59, 'wo aapke *bhai* hain?"'],
  [50.09, 51.29, 'Maine mudkar dekha.'], [51.79, 53.62, 'Khidki ka *parda hil* raha tha.'], [54.12, 54.77, 'Par khidki...'], [55.27, 56.12, '*band* thi.'],
  [56.62, 58.79, 'Wo ladka bina paise liye *bhaag* gaya.'], [59.29, 60.84, 'Maine darwaza band kiya.'], [61.18, 63.85, 'Tabhi phone par *notification* aaya —'], [64.29, 66.03, '"Aapka *agla order*:'], [66.52, 68.13, 'raat *teen baje*."'],
  [68.62, 69.47, 'Is baar...'], [69.88, 71.89, 'sirf *ek plate*.'],
  [72.32, 74.01, 'Tum us raat flat mein *rukte*?'], [74.51, 75.24, 'Comment karo.'], [75.73, 77.99, 'Aur aisi hi *rahasyamayi* kahaniyon ke liye'], [78.25, 81.29, '*Something Mysterious* ko *follow* kar lo.'],
];
const RULES = [];
const END = null;
`__SHARED__`

// ---- cast ----  (2 AM at home: white vest and blue checked pyjama, messy curly hair; the delivery boy in an orange jacket,
//                  orange helmet and bag — no brand; the double: me, but pale and grinning)
const ME04 = { jacket: '#ecebe2', pants: '#43567a', skin: '#c98e6a', hair: '#161010', hairStyle: 'curly', sleeves: 'short', bag: false };
const RIDER = { jacket: '#d8501e', pants: '#2a2a32', skin: '#8a5a3a', hair: '#161010', helmet: '#e86a28', sleeves: 'long', bag: false };
const DOUBLE = Object.assign({}, ME04, { skin: '#c8b8b0' });

// ---- sets ----
const DR = { x: 110, y: 470, w: 220, h: 530 }, WN = { x: 420, y: 520, w: 170, h: 210 };
const CORRW = { d: 1.0, cache: ['corrw04', -500, -400, 1220, 1600, (c) => flatCorridorArt(c, -500, 1220, DR, WN, { num: '9B' })] };
const FLATIN = { d: 1.6, cache: ['flatin04', -300, 200, 1000, 1300, (c) => { c.fillStyle = '#1c1a26'; c.fillRect(-300, 200, 1300, 1100); c.fillStyle = '#26222e'; c.fillRect(-300, 980, 1300, 320); c.beginPath(); c.rect(80, 700, 200, 120); inked(c, '#2c2836', 3); }] };
const WIN04 = { x: 240, y: 330, w: 240, h: 260 };
const OUTCORR = { d: 4, cache: ['outcorr04', -500, -400, 1300, 1500, (c) => { c.fillStyle = '#b4a486'; c.fillRect(-500, -400, 1800, 1900); glow(c, 360, 300, 320, 'rgba(255,240,190,0.6)'); c.fillStyle = '#8a7a60'; c.fillRect(-500, 760, 1800, 200); }] };
const WALLIN = { d: 1, cache: ['wallin04', -500, -400, 1300, 1500, (c) => roomWallArt(c, -500, 1300, WIN04, { wall: '#3a3448', wainscot: '#2c2738', floor: '#3a3440', frames: [[600, 380, 90, 110, '#6a8a9a']], door: [-160, 170] })] };
const BEDW = { d: 1, cache: ['bedw04', -500, -400, 1300, 1500, (c) => { roomWallArt(c, -500, 1300, { x: 520, y: 300, w: 170, h: 220 }, { wall: '#34405a', wainscot: '#26304a', floor: '#3a3440', frames: [[140, 380, 100, 120, '#9a7a5a']] }); clockArt(c, 330, 270, 38, 2, 0); }] };
const BED04 = { d: 0.8, cache: ['bed04', 300, 800, 800, 1100, (c) => { c.beginPath(); c.roundRect(400, 940, 320, 90, 10); inked(c, '#5a3a2a', 4); mattressArt(c, 410, 900, 300, '#d0c8e0'); }] };
const NIGHTOUT = { d: 4, cache: ['nout04', -500, -400, 1300, 1500, (c) => { skyArt(c, -500, -400, 1300, 1500, { moon: [600, 360, 30], horizon: 900, stars: 80, seed: 'n4' }); skylineArt(c, -500, 1300, 900, 'n04'); }] };
// outside my door, the corridor: me in the doorway, the rider facing me; o.face = the double peeping in the side window
function doorway(c, t, cam, o = {}) { view(c, cam, [FLATIN, { d: 1.05, live: (c, t) => { c.save(); c.beginPath(); c.rect(WN.x, WN.y, WN.w, WN.h); c.clip(); c.fillStyle = '#16141e'; c.fillRect(WN.x, WN.y, WN.w, WN.h); if (o.face) { c.save(); c.globalAlpha = o.face; toon(c, Object.assign({ x: WN.x + WN.w / 2 + 22, y: WN.y + 395, s: 1.0, f: -1, t, eyes: 'void', blink: false, mouth: 'smile', look: [-0.6, 0] }, DOUBLE)); c.restore(); }
        const sw = o.sway || 0; c.fillStyle = '#7a3a4a'; c.beginPath(); c.moveTo(WN.x, WN.y); c.lineTo(WN.x + WN.w * (0.55 - 0.25 * sw), WN.y); c.quadraticCurveTo(WN.x + WN.w * (0.45 - 0.2 * sw) + Math.sin(t * 5) * 14 * sw, WN.y + WN.h / 2, WN.x + WN.w * (0.5 - 0.25 * sw), WN.y + WN.h); c.lineTo(WN.x, WN.y + WN.h); c.closePath(); c.fill(); c.restore();
        if (o.me !== false) toon(c, Object.assign({ x: DR.x + DR.w / 2, y: DR.y + DR.h + 4, s: 1.0, f: 1, t, eyes: 'normal', look: [0.8, 0], mouth: 'line' }, ME04, o.meO || {})); } },
    CORRW, { d: 0.6, live: (c, t) => { if (o.rider !== false) { const rd = Object.assign({ x: o.riderX || 560, y: 1130, s: 1.08, f: -1, t, eyes: 'normal', look: [-0.8, 0], mouth: 'line', arms: [0.9, -0.6, 0.4, -0.3] }, RIDER, o.rO || {}); toon(c, rd); if (o.bag !== false) { const [hx, hy] = handPos(rd, rd.arms); foodBagArt(c, hx, hy + 40, 0.8); } } if (o.dropped) foodBagArt(c, 420, 1110, 0.8); } }], t);
  const [lx, ly] = toScreen(cam, 1.0, 360, -110); darkness(c, o.dark == null ? 0.3 : o.dark, [{ x: lx, y: ly + 200, r: 700, k: 0.6 }]); }
function phoneShot(c, t, fn, o = {}) { c.fillStyle = o.bg || '#141220'; c.fillRect(0, 0, W, H); const z = lerp(1.0, 1.08, o.k || 0); c.save(); c.translate(W / 2, 600); c.scale(z, z); bigPhone(c, 0, 0, 1.45, fn, {}); c.restore(); glow(c, W / 2, 600, 420, 'rgba(120,170,255,0.12)'); darkness(c, 0.25, [{ x: W / 2, y: 600, r: 560, k: 0.7 }]); }
function appHead(c, s2) { c.fillStyle = '#f4f4f6'; c.fillRect(0, 0, 300, 560); c.fillStyle = '#d8501e'; c.fillRect(0, 0, 300, 70); txt(c, s2, 16, 46, { f: CAP_F(20), c: '#fff' }); }

// =============================== SHOTS ===============================
// 0  Hook: 2 AM, at my door, a delivery boy with two plates of biryani — I never ordered.
function sHook(c, t) { const cam = camAt([[0, ...aim(1.0, 360, 800, 0.15)], [TL.cut[1], ...aim(1.0, 300, 800, 0.4)]], t);
  doorway(c, t, cam, { meO: { eyes: t > TL.khaali ? 'wide' : 'shut', blink: false, look: [0.8, 0], mouth: t > TL.khaali ? 'o' : 'line' } }); timeChip(c, 'RAAT 2:00', t, 0.3, 3.4, 330, '#ff4b5c');
  if (t > TL.khaali) { const p = pop(t, TL.khaali + 0.2, 0.35, 2); c.save(); c.translate(W / 2, 330); c.scale(p, p); chip(c, 'MAINE ORDER KIYA HI NAHI', 0, 0, { f: TITLE_F(26), bg: '#c0182a', fg: '#fff', a: 'center', r: 8 }); c.restore(); } }
// 1  I live alone. That night I slept early.
function sAlone(c, t) { const cam = camAt([[TL.cut[1], ...aim(0.6, 420, 800, 0.2)], [TL.cut[2], ...aim(0.6, 520, 840, 0.6)]], t);
  view(c, cam, [NIGHTOUT, { d: 1.0, live: (c) => windowGlass(c, { x: 520, y: 300, w: 170, h: 220 }, 0.1) }, BEDW, BED04, { d: 0.79, live: (c, t) => { lying(c, 640, 905, Object.assign({ s: 0.62, t, f: 1, eyes: 'shut', blink: false, mouth: 'line', breathe: true }, ME04)); blanketArt(c, 548, 908, 160, '#4a6a5a'); } }], t);
  nightLight(c, cam, { x: 520, y: 300, w: 170, h: 220 }, 1); const p = pop(t, 7.5, 0.35, 2); if (p > 0 && t < 9.4) { c.save(); c.translate(W / 2, 300); c.scale(p, p); chip(c, 'AKELA', 0, 0, { f: TITLE_F(34), bg: '#ffd166', fg: '#16141c', a: 'center', r: 10 }); c.restore(); }
  if (t > 9.6) { for (let i = 0; i < 3; i++) { const u = ((t - 9.6) * 0.5 + i / 3) % 1; const [x, y] = toScreen(cam, 0.79, 500, 820); c.save(); c.globalAlpha = 0.7 * (1 - u); txt(c, 'z', x + 30 + u * 60, y - 40 - u * 120, { f: TITLE_F(26 + i * 6), c: '#cfd8ff' }); c.restore(); } } }
// 2  2 AM: the doorbell. I open the door: "Sir, your order. Two plates biryani."
function sBell(c, t) { if (t < TL.open) { const cam = camAt([[TL.cut[2], ...aim(1.0, 220, 760, 0.6)], [TL.open, ...aim(1.0, 220, 760, 0.8)]], t); view(c, cam, [WALLIN, { d: 0.6, live: (c, t) => { const k = span(t, 12.5, 13.8); toon(c, Object.assign({ x: lerp(560, 260, k), y: 1150, s: 1.0, f: -1, t, pose: k > 0 && k < 1 ? 'walk' : 'idle', ph: t * 7, eyes: 'normal', look: [-0.8, -0.1], mouth: 'line' }, ME04)); } }], t);
    const [dx, dy] = toScreen(cam, 1, -75, 940); darkness(c, 0.62, [{ x: dx, y: dy, r: 160, k: 0.7 }]); c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(255,220,150,0.5)'; c.fillRect(dx - 85, dy - 6, 170, 6); c.restore(); if (t > TL.bell) popWord(c, 'DING DONG', W / 2, 330, t, TL.bell, { px: 46, col: '#ffd166', hold: 1.0, shake: true }); timeChip(c, 'RAAT 2:00', t, 11.9, 13.6, 250, '#ff4b5c'); return; }
  const cam = camAt([[TL.open, ...aim(1.0, 400, 800, 0.3)], [TL.cut[3], ...aim(1.0, 420, 800, 0.45)]], t), speak = (t > TL.order && t < 16.67) || (t > TL.plates && t < 18.07);
  doorway(c, t, cam, { rO: { mouth: speak ? talk(t, true) : 'line' }, meO: { eyes: 'normal', look: [0.8, 0.1] } }); talkBubble(c, 'Sir, aapka order. Do plate biryani.', W / 2 + 40, 300, t, TL.order, 18.4, { px: 24, tail: 1 }); }
// 3  "Bhai, I didn't order anything."
function sNo(c, t) { const cam = camAt([[TL.cut[3], ...aim(1.0, 260, 780, 0.6)], [TL.cut[4], ...aim(1.0, 260, 780, 0.75)]], t), speak = t > 18.57 && t < 21.19;
  doorway(c, t, cam, { meO: { mouth: speak ? talk(t, true) : 'line', look: [0.8, 0], eyes: 'normal' } }); talkBubble(c, 'Bhai, maine kuch order nahi kiya.', W / 2, 300, t, 18.57, 21.5, { px: 24, tail: -1 }); }
// 4  His phone: my name, my number, my address. Placed at 1:58.
function sHisPhone(c, t) { phoneShot(c, t, (c) => { appHead(c, 'Delivery · Order #4401'); const rows = [['Naam', 'RAHUL MEHRA', TL.naam], ['Number', '98•••••421', TL.number], ['Pata', 'Flat 9B, Shanti Apts', TL.pata], ['Time', '1:58 AM', TL.t158]];
    rows.forEach(([k2, v, ts], i) => { const y = 120 + i * 96, a = inn(t, ts, 0.25); if (a <= 0) return; c.save(); c.globalAlpha = a; txt(c, k2, 20, y, { f: CAP_F(16), c: '#8a8a96' }); txt(c, v, 20, y + 30, { f: CAP_F(i === 3 ? 30 : 22), c: i === 3 ? '#c0182a' : '#16161e' }); c.fillStyle = '#e4e4ea'; c.fillRect(16, y + 48, 268, 2); c.restore(); });
    txt(c, '2 x Chicken Biryani', 20, 520, { f: CAP_F(18), c: '#16161e' }); }, { k: span(t, TL.cut[4], TL.cut[5]), thumb: RIDER.skin }); }
// 5  My phone: the order is there. From MY phone.
function sMyPhone(c, t) { phoneShot(c, t, (c) => { appHead(c, 'My Orders'); [['2 x Chicken Biryani', '1:58 AM · Placed', true], ['Paneer Roll', 'Kal · Delivered', false], ['Chai + Samosa', '3 din pehle', false]].forEach(([a2, b, hi], i) => { const y = 110 + i * 120; c.beginPath(); c.roundRect(12, y, 276, 100, 12); inked(c, hi ? '#fff2e8' : '#ffffff', 2); txt(c, a2, 26, y + 40, { f: CAP_F(18), c: '#16161e' }); txt(c, b, 26, y + 72, { f: CAP_F(15), c: hi ? '#c0182a' : '#8a8a96' }); }); }, { k: span(t, TL.cut[5], TL.cut[6]), thumb: ME04.skin, bg: '#1a1626' });
  if (t > TL.mera) bigWord(c, 'MERE HI PHONE SE', W / 2, 1000, t, TL.mera + 0.05, 46, '#ff4b5c', 1.3); }
// 6  And a note under it: "One plate for me. I'm already inside." (it types itself)
function sNote(c, t) { phoneShot(c, t, (c) => { appHead(c, 'Order #4401'); txt(c, 'Delivery note:', 20, 120, { f: CAP_F(18), c: '#8a8a96' }); c.beginPath(); c.roundRect(12, 140, 276, 220, 12); inked(c, '#fff8e8', 2);
    const l1 = 'Ek plate mere liye.', l2 = 'Main andar hi hoon.', k1 = span(t, TL.note1, 40.5), k2 = span(t, TL.note2, 42.2); txt(c, l1.slice(0, Math.ceil(l1.length * k1)), 26, 200, { f: CAP_F(22), c: '#16161e' }); txt(c, l2.slice(0, Math.ceil(l2.length * k2)), 26, 250, { f: CAP_F(24), c: '#c0182a' });
    if (t > TL.note1 && t < 42.6 && Math.sin(t * 10) > 0) { c.fillStyle = '#16161e'; c.fillRect(30 + (t > TL.note2 ? 220 * k2 : 200 * k1), t > TL.note2 ? 228 : 180, 3, 26); } }, { k: span(t, TL.cut[6], TL.cut[7]), bg: '#120e1a' });
  if (t > TL.note2) { c.fillStyle = `rgba(80,0,10,${0.25 * span(t, TL.note2, 42.8)})`; c.fillRect(0, 0, W, H); } }
// 7  The rider, quietly: "Sir... the one peeping from the window just now... your brother?" — a face (mine) in the window.
function sPeep(c, t) { const cam = camAt([[TL.cut[7], ...aim(1.0, 420, 780, 0.35)], [TL.jhaank, ...aim(1.0, 480, 700, 0.6)], [TL.cut[8], ...aim(1.0, 500, 680, 0.75)]], t), speak = (t > TL.sir && t < 45.72) || (t > TL.jhaank && t < 48.13) || (t > TL.bhai && t < 49.59), face = span(t, 43.4, 44.4) * (1 - span(t, 49.2, 49.8));
  doorway(c, t, cam, { face, sway: face, rO: { mouth: speak ? talk(t, true) : 'line', eyes: 'wide', look: [-0.6, -0.4], sweat: true }, meO: { look: [0.8, 0], eyes: 'normal' } });
  talkBubble(c, 'Sir... khidki se jo jhaank rahe the...', W / 2 + 30, 300, t, TL.sir, 48.4, { px: 22, tail: 1, bg: '#16101c', col: '#fff', ring: '#ffd166' }); talkBubble(c, 'wo aapke bhai hain?', W / 2 + 30, 300, t, TL.bhai, 50.0, { px: 28, tail: 1, bg: '#16101c', col: '#ff4b5c', ring: '#ff4b5c' }); }
// 8  I turn round: the curtain is swaying... but the window is shut, the bolt is on.
function sWindow(c, t) { const cam = camAt([[TL.cut[8], ...aim(1, 360, 600, 0.3)], [TL.band, ...aim(1, 380, 520, 0.7)], [TL.cut[9], ...aim(1, 390, 500, 0.8)]], t), sway = 1 - span(t, 55.5, 56.6) * 0.7;
  view(c, cam, [OUTCORR, { d: 1.0, live: (c) => windowGlass(c, WIN04, 0.12) }, WALLIN, { d: 0.97, live: (c, t) => { curtainsArt(c, WIN04, 0.55 + 0.12 * Math.sin(t * 3.2) * sway, t, '#7a3a4a'); const lx = WIN04.x + WIN04.w / 2 - 20, ly = WIN04.y + WIN04.h / 2; c.beginPath(); c.rect(lx, ly - 10, 60, 20); inked(c, '#b0b0ba', 2.5); c.beginPath(); c.rect(lx + 10, ly - 5, 44, 10); inked(c, '#d0d0d8', 2); if (t > TL.band) { c.save(); c.globalAlpha = inn(t, TL.band, 0.2) * (0.6 + 0.4 * Math.sin(t * 8)); c.strokeStyle = '#ff4b5c'; c.lineWidth = 5; c.beginPath(); c.arc(lx + 30, ly, 60, 0, TAU); c.stroke(); c.restore(); } } }], t);
  darkness(c, 0.5, [{ x: toScreen(cam, 1, 360, 460)[0], y: toScreen(cam, 1, 360, 460)[1], r: 360, k: 0.6 }]); bigWord(c, 'BAND THI!', W / 2, 1010, t, TL.band + 0.05, 54, '#ff4b5c', 1.0); }
// 9  The boy runs without taking his money. I shut the door.
function sRun(c, t) { const cam = camAt([[TL.cut[9], ...aim(1.0, 420, 800, 0.25)], [58.4, ...aim(1.0, 460, 800, 0.3)], [TL.cut[10], ...aim(1.0, 260, 800, 0.5)]], t), r = span(t, 56.7, 59.0);
  doorway(c, t, cam, { bag: false, dropped: true, riderX: 540 + r * 520, rider: r < 1, rO: { f: 1, pose: 'run', ph: t * 12, eyes: 'scared', mouth: 'o', look: [0.8, 0] }, meO: { eyes: 'wide', look: [0.8, 0], mouth: 'o' }, me: t < 60.2 });
  if (t > TL.door) { const k = ez.inout3(span(t, TL.door, 60.3)); const [x0, y0, rr] = toScreen(cam, 1.0, DR.x, DR.y); c.save(); c.globalAlpha = 1; c.fillStyle = '#6a4a30'; c.fillRect(x0, y0, DR.w * rr * k, DR.h * rr); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x0, y0, DR.w * rr * k, DR.h * rr); c.restore(); if (k >= 1) popWord(c, 'DHADAAK', W / 2, 330, t, 60.3, { px: 44, col: '#fff', hold: 0.6, shake: true }); } }
// 10 A notification: "Your next order: 3 AM."
function sNotif(c, t) { phoneShot(c, t, (c) => { c.fillStyle = '#0c0c14'; c.fillRect(0, 0, 300, 560); txt(c, '2:07', 150, 150, { f: TITLE_F(64), c: '#e8ecf4', a: 'center' }); const p = ez.out3(span(t, TL.notif + 0.3, TL.notif + 0.8)); c.save(); c.translate(0, lerp(-120, 0, p)); c.beginPath(); c.roundRect(10, 200, 280, 120, 16); inked(c, '#f4f4f6', 2); c.fillStyle = '#d8501e'; c.fillRect(22, 214, 30, 30);
    txt(c, 'Delivery App', 62, 236, { f: CAP_F(14), c: '#8a8a96' }); txt(c, 'Aapka agla order:', 22, 276, { f: CAP_F(20), c: '#16161e' }); if (t > TL.teen) txt(c, 'Raat 3:00 baje', 22, 306, { f: CAP_F(22), c: '#c0182a' }); c.restore(); }, { k: span(t, TL.cut[10], TL.cut[11]), bg: '#0c0a12', thumb: ME04.skin }); }
// 11 This time... only ONE plate. (the black screen shows a reflection: me — and someone behind me)
function sOne(c, t) { phoneShot(c, t, (c) => { c.fillStyle = '#0c0c14'; c.fillRect(0, 0, 300, 560); c.beginPath(); c.roundRect(10, 160, 280, 150, 16); inked(c, '#f4f4f6', 2); txt(c, '1 x Chicken Biryani', 22, 220, { f: CAP_F(20), c: '#16161e' }); txt(c, '3:00 AM', 22, 260, { f: CAP_F(26), c: '#c0182a' });
    const p = pop(t, 69.9, 0.35, 2); if (p > 0) { c.save(); c.translate(150, 380); c.scale(p, p); chip(c, 'SIRF 1 PLATE', 0, 0, { f: TITLE_F(26), bg: '#c0182a', fg: '#fff', a: 'center', r: 10 }); c.restore(); }
    const rf = span(t, 69.6, 70.9); if (rf > 0) { c.save(); c.globalAlpha = 0.35 * rf; toon(c, Object.assign({ x: 120, y: 1020, s: 1.6, f: 1, t, eyes: 'wide', look: [0, 0], mouth: 'o' }, ME04)); toon(c, Object.assign({ x: 230, y: 980, s: 1.5, f: -1, t, eyes: 'void', blink: false, mouth: 'grin' }, DOUBLE)); c.restore(); } }, { k: span(t, TL.cut[11], TL.cut[12]), bg: '#08060c', thumb: ME04.skin }); }
// 12 THE scare: my own face, grinning, right behind me.
function sScare(c, t) { const k = span(t, TL.hit, TL.hit + 0.22), sh = (1 - span(t, TL.hit, TL.hit + 0.9)) * 16; c.fillStyle = '#05030a'; c.fillRect(0, 0, W, H); glow(c, W / 2, 560, 600, 'rgba(200,30,40,0.42)');
  dblFace(c, W / 2 + Math.sin(t * 80) * sh, 560, lerp(0.7, 1.05, ez.out3(k)), t, { skin: DOUBLE.skin, hair: ME04.hair, shirt: ME04.jacket }); scareFX(c, t, TL.hit); }
// 13 CTA: my dark flat at 3 AM: one plate of biryani steaming on the table, a chair pulled out.
function sCta(c, t) { const cam = camAt([[TL.cut[13], ...aim(0.6, 360, 860, 0.4)], [TL.D, ...aim(0.6, 360, 860, 0.6)]], t);
  view(c, cam, [OUTCORR, { d: 1.0, live: (c) => windowGlass(c, WIN04, 0.12) }, WALLIN, { d: 0.97, live: (c, t) => curtainsArt(c, WIN04, 0.6 + 0.08 * Math.sin(t * 2), t, '#7a3a4a') }, { d: 0.6, live: (c, t) => { c.beginPath(); c.rect(200, 960, 320, 22); inked(c, '#6a4628', 4); [[214], [490]].forEach(([x]) => { c.beginPath(); c.rect(x, 982, 16, 160); inked(c, '#4a3020', 3); }); biryaniArt(c, 360, 950, 0.7, t); chairArt(c, 560 + 30 * span(t, 73, 76), 1140, 1.05, -1, '#6a4628'); } }], t);
  darkness(c, 0.6, [{ x: toScreen(cam, 0.6, 360, 940)[0], y: toScreen(cam, 0.6, 360, 940)[1], r: 260, k: 0.6 }]); timeChip(c, 'RAAT 3:00', t, 72.5, 76, 250, '#ff4b5c'); }

const SCENES = [sHook, sAlone, sBell, sNo, sHisPhone, sMyPhone, sNote, sPeep, sWindow, sRun, sNotif, sOne, sScare, sCta];
const CUTS = [{ t: 7.23, d: 0.35, type: 'fade' }, { t: 11.79, d: 0.3, type: 'fade' }, { t: 18.57, d: 0.001 }, { t: 21.69, d: 0.001 }, { t: 30.97, d: 0.001 }, { t: 36.47, d: 0.001 }, { t: 42.87, d: 0.001 },
  { t: 50.09, d: 0.25, type: 'whip', dir: -1 }, { t: 56.62, d: 0.001 }, { t: 61.18, d: 0.3, type: 'fade' }, { t: 68.62, d: 0.001 }, { t: 70.99, d: 0.15, type: 'flash', color: '#000' }, { t: 72.32, d: 0.3, type: 'fade' }];
function explainer(ctx, t) { shortExplainer(ctx, t, { q: 'TUM US RAAT FLAT MEIN RUKTE?', btn: '➕ FOLLOW KARO', chan: 'SOMETHING MYSTERIOUS' }); }

// =================================== SOUND SCORE ===================================
// Night flat hum, a soft clock, the doorbell ding-dong, the corridor tube-light buzz, phone taps and typing, a whisper when the
// note types itself, the curtain swish, running feet and a door slam, a notification chime — ONE hit on "sirf ek plate".
function scoreSound(k) {
  k = gainKit(k, 1.7);
  const buzz = (t0, t1, g = 1) => k.voice(t0, { type: 'sawtooth', f: 100, dur: t1 - t0, gain: 0.003 * g, a: 0.5, filter: 'bandpass', ff: 1200, q: 4, bus: 'amb' });
  const tap = (t, g = 1) => k.voice(t, { f: [[0, 1800], [0.02, 900]], dur: 0.03, gain: 0.03 * g, soft: true });
  const chime = (t, g = 1) => { k.voice(t, { type: 'sine', f: 'E6', dur: 0.5, gain: 0.035 * g, a: 0.003, verb: 0.4 }); k.voice(t + 0.12, { type: 'sine', f: 'B6', dur: 0.6, gain: 0.03 * g, a: 0.003, verb: 0.4 }); };
  buzz(0, 7.2); k.drone(0, 7.2, { note: 'D2', gain: 0.26 }); k.voice(TL.khaali + 0.1, { type: 'sine', f: [[0, 'E5'], [1.6, 'Eb5']], dur: 1.8, gain: 0.02, a: 0.05, verb: 0.6 });
  ambNight(k, 7.2, 11.8, 1.0); for (let t = 7.5; t < 11.8; t += 1.0) SND.tick1(k, t, 0.3, 0.26);
  k.voice(TL.bell, { type: 'sine', f: 'E5', dur: 0.6, gain: 0.05, a: 0.003, verb: 0.4 }); k.voice(TL.bell + 0.45, { type: 'sine', f: 'C5', dur: 0.9, gain: 0.05, a: 0.003, verb: 0.4 }); [12.6, 13.0, 13.4].forEach((t) => stepSnd(k, t, 0.7)); k.hiss(13.8, { color: 'pink', dur: 0.4, filter: 'bandpass', ff: 900, q: 2, gain: 0.03 });
  buzz(13.9, 30.9, 1.2); k.drone(13.9, 30.9, { note: 'F2', gain: 0.2 }); [TL.naam, TL.number, TL.pata, TL.t158].forEach((t) => tap(t)); k.voice(TL.t158, { type: 'sine', f: [[0, 'G5'], [1.4, 'F#5']], dur: 1.6, gain: 0.02, a: 0.1, verb: 0.6 });
  k.drone(30.9, 42.8, { note: 'D2', gain: 0.32 }); tap(31.3); tap(31.7); k.voice(TL.mera, { type: 'sine', f: [[0, 'E5'], [1.5, 'Eb5']], dur: 1.8, gain: 0.025, a: 0.05, verb: 0.6 });
  for (let t = TL.note1; t < 42.2; t += 0.13) tap(t, 0.6); whisperSnd(k, TL.note2, 1.4, 0.8); heartSnd(k, 38.0, 42.8, 0.9, 0.6, 0.55);
  buzz(42.8, 50.0, 1.2); k.drone(42.8, 56.6, { note: 'A1', gain: 0.38 }); k.hiss(43.5, { color: 'pink', dur: 1.2, filter: 'bandpass', ff: 1500, q: 1, gain: 0.02, a: 0.3 }); heartSnd(k, 45.0, 56.5, 0.9, 0.5, 0.65);
  k.hiss(51.8, { color: 'pink', dur: 2.0, filter: 'bandpass', ff: 1200, q: 0.8, gain: 0.025, a: 0.5 }); k.voice(TL.band, { type: 'sine', f: [[0, 'E5'], [1.6, 'Eb5']], dur: 1.9, gain: 0.03, a: 0.05, verb: 0.6 });
  for (let t = 56.8; t < 58.7; t += 0.17) stepSnd(k, t, 1.0 - (t - 56.8) * 0.4, 0.5); k.voice(60.3, { f: [[0, 110], [0.08, 45]], dur: 0.35, gain: 0.35, filter: 'lowpass', ff: 300 }); k.hiss(60.3, { color: 'brown', dur: 0.3, filter: 'lowpass', ff: 600, gain: 0.08 });
  k.drone(61.1, TL.hit, { note: 'D2', gain: 0.4 }); chime(TL.notif + 0.3); chime(66.6, 0.8); heartSnd(k, 64.0, TL.hit - 0.1, 0.8, 0.45, 0.7); whisperSnd(k, 69.6, 1.2, 0.7);
  hitSnd(k, TL.hit); k.drone(TL.hit + 0.4, TL.cta, { note: 'D2', gain: 0.45 }); ambNight(k, TL.cta, TL.D, 0.8); for (let t = TL.cta + 0.3; t < TL.D; t += 1.0) SND.tick1(k, t, 0.3, 0.22); ctaSnd(k);
}
// REAL-SOUND CUES: a swish on the hook title, the drum in the one scare.
SAMPLE_CUES.push([0.95, 'horror_swish', { gain: 0.24, hitAt: 0.99, dur: 2.0, fadeOut: 0.6 }]);
SAMPLE_CUES.push([TL.hit, 'hit_drum', { gain: 0.6, hitAt: 0.03 }]);
