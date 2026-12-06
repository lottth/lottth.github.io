(() => {
'use strict';
const RAW = window.LOTTO_DATA || {};

/* ---------- each lottery: where its numbers sit in a draw row, and how the page names them ---------- */
const LOTTOS = [
  {id: 'thai', title: 'สลากกินแบ่งรัฐบาล', h1: 'ผลสลากกินแบ่งรัฐบาล',
    sched: 'ออกรางวัลวันที่ 1 และ 16 ของทุกเดือน',
    main: {src: 'first', len: 6, label: 'รางวัลที่ 1', roll: '6 ตัว (รางวัลที่ 1)', real: '1 ใน 1,000,000 (0.0001%)'},
    cats: [
      {key: 'top2', len: 2, label: '2 ตัวบน', desc: '2 ตัวท้ายของรางวัลที่ 1', src: ['first:-2'], real: '1 ใน 100 (1%)'},
      {key: 'bottom2', len: 2, label: '2 ตัวล่าง', desc: 'รางวัลเลขท้าย 2 ตัว', src: ['last2'], real: '1 ใน 100 (1%)'},
      {key: 'top3', len: 3, label: '3 ตัวบน', desc: '3 ตัวท้ายของรางวัลที่ 1', src: ['first:-3'], real: '1 ใน 1,000 (0.1%)'},
      {key: 'front3', len: 3, label: 'เลขหน้า 3 ตัว', desc: 'งวดละ 2 รางวัล', src: ['front3_1', 'front3_2'], head: true, real: 'ราว 2 ใน 1,000 (0.2%) เพราะมี 2 รางวัล'},
      {key: 'back3', len: 3, label: 'เลขท้าย 3 ตัว', desc: 'งวดละ 2 รางวัล', src: ['back3_1', 'back3_2'], real: 'ราว 2 ใน 1,000 (0.2%) เพราะมี 2 รางวัล'}
    ],
    rolls: ['main', 'front3', 'back3', 'top3', 'top2', 'bottom2'],
    hero: {mainLabel: 'รางวัลที่ 1 · รางวัลละ 6,000,000 บาท', sub: [['3 ตัวบน', 'first:-3'], ['2 ตัวบน', 'first:-2']],
      boxes: [['เลขหน้า 3 ตัว · 4,000 บาท', ['front3_1', 'front3_2']], ['เลขท้าย 3 ตัว · 4,000 บาท', ['back3_1', 'back3_2']], ['เลขท้าย 2 ตัว · 2,000 บาท', ['last2']]],
      foot: 'หน้านี้แสดงเฉพาะรางวัลที่ใช้ในสถิติ ตรวจรางวัลอื่นได้ที่'},
    src: {label: 'glo.or.th', url: 'https://www.glo.or.th'},
    lead: ['top2', 'bottom2'],
    cols: [['date', 'งวดวันที่'], ['first', 'รางวัลที่ 1'], ['front3_1', 'หน้า 3 ตัว (1)'], ['front3_2', 'หน้า 3 ตัว (2)'], ['back3_1', 'ท้าย 3 ตัว (1)'], ['back3_2', 'ท้าย 3 ตัว (2)'], ['last2', 'ท้าย 2 ตัว']],
    note: 'ข้อมูลจากระบบตรวจผลสลากของสำนักงานสลากกินแบ่งรัฐบาล คำว่า 2 ตัวบนและ 3 ตัวบนหมายถึงเลขท้ายของรางวัลที่ 1 ตามที่คนทั่วไปเรียก'},
  {id: 'lao', title: 'หวยลาวพัฒนา', h1: 'ผลหวยลาวพัฒนา',
    sched: 'ออกรางวัลวันจันทร์ถึงศุกร์ เว้นวันหยุดของ สปป.ลาว',
    main: {src: 'six', len: 6, label: 'เลข 6 ตัว', roll: '6 ตัว', real: '1 ใน 1,000,000 (0.0001%)'},
    cats: [
      {key: 'last2', len: 2, label: 'เลขท้าย 2 ตัว', desc: '2 ตัวท้ายของเลข 6 ตัว', src: ['last2'], real: '1 ใน 100 (1%)'},
      {key: 'last3', len: 3, label: 'เลขท้าย 3 ตัว', desc: '3 ตัวท้ายของเลข 6 ตัว', src: ['last3'], real: '1 ใน 1,000 (0.1%)'},
      {key: 'last4', len: 4, label: 'เลขท้าย 4 ตัว', desc: '4 ตัวท้ายของเลข 6 ตัว', src: ['last4'], real: '1 ใน 10,000 (0.01%)'}
    ],
    rolls: ['main', 'last4', 'last3', 'last2'],
    hero: {mainLabel: 'เลข 6 ตัว', sub: [],
      boxes: [['เลขท้าย 4 ตัว', ['last4']], ['เลขท้าย 3 ตัว', ['last3']], ['เลขท้าย 2 ตัว', ['last2']]],
      foot: 'ผลอ้างอิงจาก'},
    src: {label: 'lotto.teenee.com', url: 'https://lotto.teenee.com/lao/'},
    lead: ['last2'],
    cols: [['date', 'งวดวันที่'], ['six', 'เลข 6 ตัว'], ['last4', 'ท้าย 4 ตัว'], ['last3', 'ท้าย 3 ตัว'], ['last2', 'ท้าย 2 ตัว']],
    note: 'ข้อมูลจาก lotto.teenee.com ซึ่งรวบรวมเฉพาะงวดที่ตรวจเทียบแล้ว และตรงกับผลที่ PPTV และ Kapook ประกาศในงวดที่สุ่มเทียบ',
    warn: 'หวยลาวไม่มีขายอย่างถูกกฎหมายในประเทศไทย การซื้อผ่านเจ้ามือหรือเว็บพนันในไทยผิดกฎหมาย หน้านี้แสดงผลและสถิติเพื่อดูเท่านั้น'},
  {id: 'hanoi', title: 'หวยฮานอย', h1: 'ผลหวยฮานอย (ฮานอยปกติ)',
    sched: 'สลากภาคเหนือของเวียดนาม (XSMB) ออกรางวัลทุกวัน ราว 18:30 น. เวลาไทย',
    main: {src: 'special', len: 5, label: 'รางวัลพิเศษ', roll: '5 ตัว (รางวัลพิเศษ)', real: '1 ใน 100,000 (0.001%)'},
    cats: [
      {key: 'top2', len: 2, label: '2 ตัวบน', desc: '2 ตัวท้ายของรางวัลพิเศษ', src: ['top2'], real: '1 ใน 100 (1%)'},
      {key: 'bottom2', len: 2, label: '2 ตัวล่าง', desc: '2 ตัวท้ายของรางวัลที่ 1', src: ['bottom2'], real: '1 ใน 100 (1%)'},
      {key: 'top3', len: 3, label: '3 ตัวบน', desc: '3 ตัวท้ายของรางวัลพิเศษ', src: ['top3'], real: '1 ใน 1,000 (0.1%)'},
      {key: 'top4', len: 4, label: '4 ตัวบน', desc: '4 ตัวท้ายของรางวัลพิเศษ', src: ['top4'], real: '1 ใน 10,000 (0.01%)'}
    ],
    rolls: ['main', 'top4', 'top3', 'top2', 'bottom2'],
    hero: {mainLabel: 'รางวัลพิเศษ (Giải Đặc biệt)', sub: [['4 ตัวบน', 'top4'], ['3 ตัวบน', 'top3'], ['2 ตัวบน', 'top2']],
      boxes: [['รางวัลที่ 1 (Giải Nhất)', ['prize1']], ['2 ตัวล่าง', ['bottom2']]],
      foot: 'ตรวจผลเต็มได้ที่'},
    src: {label: 'xoso.com.vn', url: 'https://xoso.com.vn'},
    lead: ['top2', 'bottom2'],
    cols: [['date', 'งวดวันที่'], ['special', 'รางวัลพิเศษ'], ['prize1', 'รางวัลที่ 1'], ['top3', '3 ตัวบน'], ['top2', '2 ตัวบน'], ['bottom2', '2 ตัวล่าง']],
    note: 'ข้อมูลจากชุดข้อมูลสาธารณะ vietnam-lottery-xsmb-analysis บน GitHub ซึ่งเก็บผลสลากภาคเหนือของเวียดนามทุกวัน และตรงกับ xoso.com.vn และ minhngoc.net.vn ในงวดที่สุ่มเทียบ 4 ตัวบน 3 ตัวบน และ 2 ตัวบนคือเลขท้ายของรางวัลพิเศษ ส่วน 2 ตัวล่างคือเลขท้ายของรางวัลที่ 1 ตามที่คนไทยเรียก หน้านี้เป็นฮานอยปกติเท่านั้น ไม่รวมฮานอยพิเศษหรือ VIP ซึ่งไม่ได้ออกโดยทางการเวียดนาม',
    warn: 'หวยฮานอยไม่มีขายอย่างถูกกฎหมายในประเทศไทย การซื้อผ่านเจ้ามือหรือเว็บพนันในไทยผิดกฎหมาย หน้านี้แสดงผลและสถิติเพื่อดูเท่านั้น'},
  {id: 'gsb', title: 'สลากออมสินพิเศษ 1 ปี', h1: 'ผลสลากออมสินพิเศษ 1 ปี',
    sched: 'ออกรางวัลทุกวันที่ 16 ของเดือน',
    main: {src: 'first', len: 7, label: 'รางวัลที่ 1', roll: '7 ตัว (รางวัลที่ 1)', real: 'ต่ำกว่า 1 ใน 10,000,000 มาก เพราะต้องตรงทั้งงวด หมวด และเลข 7 หลัก'},
    cats: [
      {key: 'f2', len: 2, label: '2 ตัวท้ายรางวัลที่ 1', desc: 'ไม่ใช่รางวัลแยก เป็นเลขที่คนนิยมดู', src: ['first:-2'], real: '1 ใน 100 (1%) ที่ 2 ตัวท้ายของรางวัลที่ 1 จะตรง ซึ่งไม่ใช่รางวัลของธนาคาร'},
      {key: 'f3', len: 3, label: '3 ตัวท้ายรางวัลที่ 1', desc: 'ไม่ใช่รางวัลแยก เป็นเลขที่คนนิยมดู', src: ['first:-3'], real: '1 ใน 1,000 (0.1%) ที่ 3 ตัวท้ายของรางวัลที่ 1 จะตรง ซึ่งไม่ใช่รางวัลของธนาคาร'},
      {key: 'l3', len: 3, label: 'เลขท้าย 3 ตัว', desc: 'มีเฉพาะสลากหน่วยละ 100 บาท', src: ['last3'], real: '1 ใน 1,000 (0.1%)'},
      {key: 'l4', len: 4, label: 'เลขท้าย 4 ตัว', desc: 'สลากหน่วยละ 20 บาทมีงวดละ 2 รางวัล', src: ['last4_1', 'last4_2'], real: '1 ใน 10,000 (0.01%) ต่อรางวัล'}
    ],
    rolls: ['main', 'l4', 'l3', 'f3', 'f2'],
    hero: {mainLabel: 'รางวัลที่ 1', sub: [['', 'round'], ['สลากหน่วยละ', 'unit', 'บาท']],
      boxes: [['เลขท้าย 4 ตัว', ['last4_1', 'last4_2']], ['เลขท้าย 3 ตัว', ['last3']], ['3 ตัวท้ายรางวัลที่ 1', ['first:-3']]],
      foot: 'ตรวจรางวัลอื่นได้ที่'},
    src: {label: 'psc.gsb.or.th', url: 'https://psc.gsb.or.th/'},
    lead: ['f2'],
    cols: [['date', 'งวดวันที่'], ['unit', 'หน่วยละ (บาท)'], ['round', 'งวด/หมวด'], ['first', 'รางวัลที่ 1'], ['last4_1', 'ท้าย 4 ตัว'], ['last4_2', 'ท้าย 4 ตัว (2)'], ['last3', 'ท้าย 3 ตัว']],
    note: 'ข้อมูลจากระบบตรวจผลสลากของธนาคารออมสิน ใช้สลากออมสินพิเศษ 1 ปีหน่วยละ 100 บาทตั้งแต่ เม.ย. 2567 และหน่วยละ 20 บาทก่อนหน้านั้น ธนาคารเปิดผลย้อนหลังถึง มิ.ย. 2562 จึงมีข้อมูลไม่ถึง 100 งวด และเลขท้าย 3 ตัวมีเฉพาะสลากหน่วยละ 100 บาท'},
  {id: 'baac', title: 'สลากออมทรัพย์ทวีสิน ธ.ก.ส.', h1: 'ผลสลากออมทรัพย์ทวีสิน ธ.ก.ส.',
    sched: 'ออกรางวัลเดือนละครั้ง ทุกวันที่ 16 (เลื่อนเมื่อตรงวันหยุด)',
    main: {src: 'first', len: 7, label: 'รางวัลที่ 1', roll: '7 ตัว (รางวัลที่ 1)', real: 'ต่ำกว่า 1 ใน 10,000,000 เพราะต้องตรงทั้งหมวดและเลข 7 หลัก'},
    cats: [
      {key: 'f2', len: 2, label: '2 ตัวท้ายรางวัลที่ 1', desc: 'ไม่ใช่รางวัลแยก เป็นเลขที่คนนิยมดู', src: ['first:-2'], real: '1 ใน 100 (1%) ที่ 2 ตัวท้ายของรางวัลที่ 1 จะตรง ซึ่งไม่ใช่รางวัลของ ธ.ก.ส.'},
      {key: 'f3', len: 3, label: '3 ตัวท้ายรางวัลที่ 1', desc: 'ไม่ใช่รางวัลแยก เป็นเลขที่คนนิยมดู', src: ['first:-3'], real: '1 ใน 1,000 (0.1%) ที่ 3 ตัวท้ายของรางวัลที่ 1 จะตรง ซึ่งไม่ใช่รางวัลของ ธ.ก.ส.'},
      {key: 'l3', len: 3, label: 'เลขท้าย 3 ตัว', desc: 'งวดละ 2 รางวัล', src: ['last3_1', 'last3_2'], real: 'ราว 2 ใน 1,000 (0.2%) เพราะมี 2 รางวัล'},
      {key: 'l4', len: 4, label: 'เลขท้าย 4 ตัว', desc: 'งวดละ 1 รางวัล', src: ['last4'], real: '1 ใน 10,000 (0.01%)'}
    ],
    rolls: ['main', 'l4', 'l3', 'f3', 'f2'],
    hero: {mainLabel: 'รางวัลที่ 1', sub: [],
      boxes: [['เลขท้าย 4 ตัว', ['last4']], ['เลขท้าย 3 ตัว', ['last3_1', 'last3_2']], ['3 ตัวท้ายรางวัลที่ 1', ['first:-3']]],
      foot: 'ตรวจรางวัลอื่นได้ที่'},
    src: {label: 'baac.or.th', url: 'https://www.baac.or.th/lottery-results'},
    lead: ['f2'],
    cols: [['date', 'งวดวันที่'], ['first', 'รางวัลที่ 1'], ['last4', 'ท้าย 4 ตัว'], ['last3_1', 'ท้าย 3 ตัว (1)'], ['last3_2', 'ท้าย 3 ตัว (2)']],
    note: 'ข้อมูลจากหน้าผลรางวัลของ ธ.ก.ส. ใช้รางวัลที่ 1 เลขท้าย 4 ตัว และเลขท้าย 3 ตัวของสลากออมทรัพย์ทวีสิน ไม่รวมรางวัลของชุดพิเศษอื่น เช่น ชุดหยกจักรพรรดิ'}
];

/* ---------- helpers ---------- */
const TM = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
const TML = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
const dparts = (s) => String(s).split('-').map(Number);
const td = (s) => { const p = dparts(s); return p.length === 3 && TM[p[1] - 1] ? p[2] + ' ' + TM[p[1] - 1] + ' ' + (p[0] + 543) : String(s); };
const tdl = (s) => { const p = dparts(s); return p.length === 3 && TML[p[1] - 1] ? p[2] + ' ' + TML[p[1] - 1] + ' ' + (p[0] + 543) : String(s); };
const fmt = (n) => Number(n).toLocaleString('en-US');
const pad = (i, L) => String(i).padStart(L, '0');
const h = (tag, attrs, ...kids) => {
  const e = document.createElement(tag);
  for (const k in (attrs || {})) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'on') for (const ev in v) e.addEventListener(ev, v[ev]);
    else if (k === 'style') e.setAttribute('style', v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(3)) if (c != null && c !== false) e.append(c instanceof Node ? c : String(c));
  return e;
};
const val = (d, spec) => {
  const i = spec.indexOf(':');
  const f = i < 0 ? spec : spec.slice(0, i);
  const s = d[f] == null ? '' : String(d[f]);
  return i < 0 ? s : s.slice(Number(spec.slice(i + 1)));
};
const isNum = (v, L) => v.length === L && /^[0-9]+$/.test(v);
const pctOf = (c, max) => Math.round(22 + 78 * c / Math.max(1, max));
const heat = (c, max) => c > 0 ? 'color-mix(in oklab, var(--acc) ' + pctOf(c, max) + '%, var(--bg))' : 'var(--panel)';
const ink = (c, max) => c <= 0 ? 'var(--muted)' : (pctOf(c, max) >= 62 ? 'var(--on-acc)' : 'var(--ink)');
const pctTxt = (v) => v >= 0.1 ? String(Number(v.toFixed(3))) : v.toFixed(Math.min(12, Math.max(3, 1 - Math.floor(Math.log10(v)))));
const motion = () => !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const seg = (label, items, current, onPick) => h('div', {class: 'seg', role: 'group', 'aria-label': label},
  items.map(([k, text]) => h('button', {type: 'button', 'aria-pressed': String(k === current), 'data-k': k, on: {click: (ev) => {
    for (const b of ev.currentTarget.parentNode.children) b.setAttribute('aria-pressed', String(b === ev.currentTarget));
    onPick(k);
  }}}, text)));

/* ---------- the numbers behind one lottery ---------- */
const model = (cfg) => {
  const draws = (Array.isArray(RAW[cfg.id]) ? RAW[cfg.id] : []).slice().sort((a, b) => (String(a.date) < String(b.date) ? 1 : -1));
  const CAT = {};
  for (const c of cfg.cats) CAT[c.key] = c;
  const ML = cfg.main.len;
  const part = (k, d) => {
    if (k === 'main') { const v = val(d, cfg.main.src); return isNum(v, ML) ? [v] : []; }
    const c = CAT[k];
    return c.src.map((sp) => val(d, sp)).filter((v) => isNum(v, c.len));
  };
  const lens = [2, 3, 4].filter((L) => cfg.cats.some((c) => c.len === L));
  const keysOf = (L) => cfg.cats.filter((c) => c.len === L).map((c) => c.key);
  const freq = {};
  for (const L of lens) {
    freq[L] = {};
    const size = 10 ** L;
    for (const k of keysOf(L)) {
      const a = new Array(size).fill(0);
      for (const d of draws) for (const v of part(k, d)) a[Number(v)] += 1;
      freq[L][k] = a;
    }
    if (keysOf(L).length > 1) {
      const all = new Array(size).fill(0);
      for (const k of keysOf(L)) freq[L][k].forEach((c, i) => { all[i] += c; });
      freq[L].all = all;
    }
  }
  const digits = Array.from({length: ML}, () => new Array(10).fill(0));
  for (const d of draws) { const s = part('main', d)[0]; if (s) for (let p = 0; p < ML; p++) digits[p][Number(s[p])] += 1; }
  const stats = {};
  for (const c of cfg.cats) {
    const a = freq[c.len][c.key];
    let max = 0, total = 0, never = 0;
    for (const x of a) { if (x > max) max = x; total += x; if (!x) never += 1; }
    const top = [];
    if (max > 0) a.forEach((x, i) => { if (x === max) top.push(pad(i, c.len)); });
    stats[c.key] = {max, top, total, never, size: a.length, draws: draws.filter((d) => part(c.key, d).length > 0).length};
  }
  const label = (k) => k === 'main' ? cfg.main.label : k === 'all' ? 'รวมทุกประเภท' : (CAT[k] ? CAT[k].label : k);
  const countOf = (k, n) => {
    if (k === 'main') return draws.filter((d) => part('main', d)[0] === n).length;
    const L = k === 'all' ? n.length : CAT[k].len;
    const a = freq[L] && freq[L][k];
    return a ? (a[Number(n)] || 0) : 0;
  };
  const hits = (n, keys) => {
    const out = [];
    for (const d of draws) for (const k of keys) for (const v of part(k, d)) if (v === n) out.push({date: d.date, k});
    return out;
  };
  return {cfg, draws, CAT, ML, part, lens, keysOf, freq, digits, stats, label, countOf, hits, wcache: {}, sim: null};
};

/* weights of the randomizer, in % */
const weights = (M, t, m) => {
  const key = t + '|' + m;
  if (M.wcache[key]) return M.wcache[key];
  const make = (counts, L) => {
    const max = counts.reduce((a, b) => Math.max(a, b), 0);
    const sh = counts.reduce((s, x) => s + x, 0);
    const sc = counts.reduce((s, x) => s + max + 1 - x, 0);
    return counts.map((x, i) => ({num: pad(i, L), count: x, w: m === 'hot' ? (sh ? 100 * x / sh : 0) : m === 'cold' ? 100 * (max + 1 - x) / sc : 100 / counts.length}));
  };
  const out = t === 'main' ? M.digits.map((col) => make(col, 1)) : make(M.freq[M.CAT[t].len][t], M.CAT[t].len);
  M.wcache[key] = out;
  return out;
};
const pickOne = (items) => {
  const tot = items.reduce((s, r) => s + r.w, 0);
  let x = Math.random() * tot;
  for (const r of items) { x -= r.w; if (x < 0) return r; }
  return items[items.length - 1];
};
const doRoll = (M, S) => {
  const t = S.rt, m = S.rm, n = S.rn;
  if (t === 'main') {
    const pos = weights(M, 'main', m).map((col) => col.filter((r) => r.w > 0));
    if (pos.some((p) => !p.length)) return [];
    return Array.from({length: n}, () => {
      const parts = pos.map(pickOne);
      return {t, num: parts.map((r) => r.num).join(''), parts, w: 100 * parts.reduce((s, r) => s * r.w / 100, 1)};
    });
  }
  let items = weights(M, t, m).filter((r) => r.w > 0);
  const out = [];
  for (let i = 0; i < n && items.length; i++) { const r = pickOne(items); out.push({t, num: r.num, row: r}); items = items.filter((y) => y !== r); }
  return out;
};

/* what pure chance gives for the same number of draws (seeded, so the page shows the same figures every time) */
const simulate = (M) => {
  if (M.sim) return M.sim;
  let seed = 20261206;
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const out = {};
  for (const c of M.cfg.cats) {
    const st = M.stats[c.key], size = 10 ** c.len, k = st.total;
    const runs = c.len === 2 ? 3000 : c.len === 3 ? 1200 : 300;
    const cnt = new Uint16Array(size);
    let nev = 0;
    const dist = {};
    for (let r = 0; r < runs; r++) {
      cnt.fill(0);
      let mx = 0;
      for (let i = 0; i < k; i++) { const j = Math.floor(rnd() * size); cnt[j] += 1; if (cnt[j] > mx) mx = cnt[j]; }
      let z = 0;
      for (let j = 0; j < size; j++) if (cnt[j] === 0) z += 1;
      nev += z;
      dist[mx] = (dist[mx] || 0) + 1;
    }
    const modes = Object.keys(dist).map((m) => ({m: Number(m), p: Math.round(100 * dist[m] / runs)})).sort((a, b) => b.p - a.p);
    out[c.key] = {expNever: Math.round(nev / runs), modes};
  }
  M.sim = out;
  return out;
};

const perms = (s) => {
  const src = String(s), out = new Set();
  const go = (pre, rest) => { if (!rest) { out.add(pre); return; } for (let i = 0; i < rest.length; i++) go(pre + rest[i], rest.slice(0, i) + rest.slice(i + 1)); };
  go('', src);
  out.delete(src);
  return [...out].sort();
};

const ladder = (counts, L, from, onPick) => {
  const max = counts.reduce((a, b) => Math.max(a, b), 0);
  const groups = new Map();
  counts.forEach((c, i) => { if (!groups.has(c)) groups.set(c, []); groups.get(c).push(pad(i, L)); });
  const rows = [];
  for (let k = max; k >= 0; k--) {
    const nums = groups.get(k);
    if (!nums) continue;
    const sw = h('span', {class: 'k', style: 'background:' + heat(k, max) + ';color:' + ink(k, max)}, String(k));
    let mid;
    if (k >= from && k > 0) mid = h('div', {class: 'chips'}, nums.map((n) => h('button', {type: 'button', class: 'chip', on: {click: () => onPick(n)}}, n)));
    else mid = h('div', {}, h('div', {class: 'bar', style: 'width:' + (100 * nums.length / counts.length).toFixed(1) + '%;background:' + (k > 0 ? heat(k, max) : 'var(--line)')}));
    rows.push(h('div', {class: 'lrow'}, sw, mid, h('span', {class: 'cnt'}, fmt(nums.length))));
  }
  return rows;
};

/* ---------- one tab ---------- */
const build = (M) => {
  const cfg = M.cfg;
  const pane = document.getElementById('p-' + cfg.id);
  if (!pane) return;
  if (!M.draws.length) { pane.replaceChildren(h('p', {class: 'loading'}, 'ยังไม่มีข้อมูลของ' + cfg.title)); return; }
  const S = {rt: cfg.rolls[0], rm: 'hot', rn: 3, roll: [], timers: [],
    m2: M.keysOf(2)[0], m3: M.keysOf(3)[0], m4: M.keysOf(4)[0], sel2: null, sel3: null, sel4: null, q: ''};
  const first = M.draws[M.draws.length - 1].date, last = M.draws[0].date, N = M.draws.length;
  const kids = [];

  /* latest result */
  const d0 = M.draws[0];
  kids.push(h('header', {class: 'hero', id: cfg.id + '-latest'},
    h('h1', {}, cfg.h1 + ' งวด ' + tdl(d0.date)),
    h('p', {class: 'muted'}, cfg.sched),
    h('div', {class: 'sheet'},
      h('div', {},
        h('p', {class: 'muted'}, cfg.hero.mainLabel),
        h('b', {class: 'p1'}, val(d0, cfg.main.src) || '—'),
        cfg.hero.sub.length ? h('p', {class: 'muted subline'}, cfg.hero.sub.map(([lab, sp, suf], i) => [i ? ' · ' : '', lab ? lab + ' ' : '', h('b', {}, val(d0, sp) || '—'), suf ? ' ' + suf : ''])) : null),
      h('div', {class: 'pgrid'}, cfg.hero.boxes.map(([lab, fs]) => h('div', {class: 'pbox'},
        h('p', {class: 'muted'}, lab),
        h('p', {class: 'pnums'}, fs.map((f) => val(d0, f)).filter(Boolean).join(' ') || '—'))))),
    h('p', {class: 'muted'}, cfg.hero.foot + ' ', h('a', {href: cfg.src.url, target: '_blank', rel: 'noopener'}, cfg.src.label))));

  /* randomizer */
  const tkts = h('div', {class: 'tkts', 'aria-live': 'polite'});
  const revBox = h('div', {class: 'rev'});
  const realLine = h('p', {class: 'real'});
  const topBox = h('div', {class: 'rtop'});
  const methodDesc = {
    hot: 'เลขยิ่งเคยออกบ่อยยิ่งมีโอกาสถูกหยิบ น้ำหนักเท่ากับสัดส่วนครั้งที่ออก เลขที่ไม่เคยออกจะไม่ถูกหยิบ',
    cold: 'เลขที่ออกน้อยหรือไม่เคยออกมีโอกาสถูกหยิบมากกว่า น้ำหนักเท่ากับ (ครั้งที่ออกสูงสุด + 1 − ครั้งที่ออก)',
    flat: 'ทุกเลขมีโอกาสถูกหยิบเท่ากัน เหมือนการออกรางวัลจริง'};
  const descP = h('p', {class: 'muted'}, methodDesc.hot);
  const nSel = h('select', {class: 'sel', id: cfg.id + '-rn'}, [1, 3, 5, 10].map((n) => h('option', {value: n, selected: n === 3}, n + ' ชุด')));
  const typeName = (k) => k === 'main' ? cfg.main.roll : M.CAT[k].label;
  const drawRoll = (animate) => {
    S.timers.forEach((id) => clearInterval(id));
    S.timers = [];
    const t = S.rt, m = S.rm;
    if (!S.roll.length) { tkts.replaceChildren(h('p', {class: 'muted'}, 'ไม่มีเลขให้สุ่มด้วยวิธีนี้')); }
    else tkts.replaceChildren(...S.roll.map((x) => {
      const numEl = h('b', {class: 'tkt-num'}, x.num);
      let body;
      if (x.t === 'main') body = [h('p', {}, 'น้ำหนักในการสุ่มทั้งชุด ', h('b', {}, pctTxt(x.w)), '%'), h('p', {class: 'muted'}, 'น้ำหนักแต่ละหลัก (%)'),
        h('p', {class: 'muted'}, x.parts.map((r) => h('span', {class: 'pd'}, h('b', {}, r.num), ' ' + pctTxt(r.w))))];
      else body = [h('p', {}, 'น้ำหนักในการสุ่ม ', h('b', {}, pctTxt(x.row.w)), '%'), h('p', {class: 'muted'}, 'เคยออก ' + x.row.count + ' ครั้งใน ' + N + ' งวด')];
      if (animate && motion()) {
        let ticks = 0;
        const id = setInterval(() => {
          ticks += 1;
          if (ticks >= 12) { clearInterval(id); numEl.textContent = x.num; return; }
          let s = '';
          for (let i = 0; i < x.num.length; i++) s += Math.floor(Math.random() * 10);
          numEl.textContent = s;
        }, 40);
        S.timers.push(id);
      }
      return h('div', {class: 'tkt'}, numEl, body);
    }));
    /* reversed numbers */
    if (t === 'main') revBox.replaceChildren(h('h3', {}, 'เลขกลับของชุดที่สุ่มได้'), h('p', {class: 'muted'}, 'การกลับเลขใช้กับเลข 2 ถึง 4 ตัว เลือกประเภทอื่นที่ไม่ใช่' + cfg.main.label + ' แล้วกดสุ่มเพื่อดูเลขกลับ'));
    else {
      const L = M.CAT[t].len;
      const ex = L === 2 ? 'สลับหลักของเลข 2 ตัว เช่น 64 กลับเป็น 46' : L === 3 ? 'เรียงหลักของเลข 3 ตัวใหม่ทุกแบบ เช่น 123 กลับได้ 132 213 231 312 321' : 'เรียงหลักของเลข 4 ตัวใหม่ทุกแบบ ได้สูงสุด 23 เลข';
      const all = [], seen = new Set();
      const rows = S.roll.map((x) => {
        const ps = perms(x.num);
        for (const p of ps) if (!seen.has(p)) { seen.add(p); all.push(p); }
        return h('div', {class: 'revrow'}, h('b', {class: 'revsrc'}, x.num),
          h('div', {class: 'chips'}, ps.length ? ps.map((p) => h('span', {class: 'revchip'}, h('b', {}, p), h('span', {title: 'จำนวนครั้งที่เคยออก'}, String(M.countOf(t, p))))) : h('span', {class: 'muted'}, 'ไม่มีเลขกลับ')));
      });
      const done = h('span', {class: 'muted', hidden: true}, 'คัดลอกแล้ว');
      const copy = h('button', {type: 'button', class: 'copy', on: {click: () => {
        if (!all.length || !navigator.clipboard) return;
        navigator.clipboard.writeText(all.join(' ')).then(() => { done.hidden = false; }).catch(() => {});
      }}}, 'คัดลอก');
      revBox.replaceChildren(h('h3', {}, 'เลขกลับของชุดที่สุ่มได้'),
        h('p', {class: 'muted'}, ex + ' ตัวเลขเล็กข้างเลขกลับคือจำนวนครั้งที่เลขนั้นเคยออกใน ' + N + ' งวด เลขที่กลับแล้วได้ค่าเดิม เช่น 33 จะไม่มีเลขกลับ'),
        h('div', {}, rows),
        h('div', {class: 'revall'}, h('span', {}, 'รวมเลขกลับทั้งหมด'), h('b', {class: 'revnums'}, all.length ? all.join(' ') : '—'), copy, done));
    }
    realLine.replaceChildren('โอกาสถูกรางวัลจริงในงวดหน้าต่อ 1 เลข: ', h('b', {}, t === 'main' ? cfg.main.real : M.CAT[t].real));
    /* top weights */
    const w = weights(M, t, m);
    if (t === 'main') {
      topBox.replaceChildren(h('h3', {}, 'เลขที่มีน้ำหนักสูงสุดในแต่ละหลักของ' + cfg.main.label),
        h('div', {class: 'tw'}, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'หลัก'), h('th', {}, 'เลข'), h('th', {}, 'เคยออก (ครั้ง)'), h('th', {}, 'น้ำหนัก (%)'))),
          h('tbody', {}, w.map((col, p) => { const b = col.slice().sort((a, c) => (c.w - a.w) || (a.num < c.num ? -1 : 1))[0]; return h('tr', {}, h('td', {}, String(p + 1)), h('td', {}, b.num), h('td', {}, String(b.count)), h('td', {}, pctTxt(b.w))); })))));
    } else {
      const sorted = w.slice().sort((a, c) => (c.w - a.w) || (a.num < c.num ? -1 : 1));
      const top = sorted.slice(0, 10);
      const ties = top.length === 10 ? sorted.slice(10).filter((x) => x.w === top[9].w).length : 0;
      topBox.replaceChildren(h('h3', {}, 'เลขที่ตัวสุ่มนี้มีโอกาสหยิบสูงสุด 10 อันดับ'),
        h('div', {class: 'tw'}, h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'เลข'), h('th', {}, 'เคยออก (ครั้ง)'), h('th', {}, 'น้ำหนัก (%)'))),
          h('tbody', {}, top.map((x) => h('tr', {}, h('td', {}, x.num), h('td', {}, String(x.count)), h('td', {}, pctTxt(x.w))))))),
        ties ? h('p', {class: 'muted'}, 'ยังมีเลขอื่นที่น้ำหนักเท่ากับอันดับ 10 อีก ' + fmt(ties) + ' เลข') : null);
    }
  };
  const roll = (animate) => { S.roll = doRoll(M, S); drawRoll(animate); };
  nSel.addEventListener('change', () => { S.rn = Number(nSel.value) || 3; roll(true); });
  kids.push(h('section', {class: 'sec', id: cfg.id + '-roll'},
    h('div', {}, h('h2', {class: 'h2big'}, 'สุ่มเลขงวดถัดไปจากสถิติ ' + N + ' งวด'),
      h('p', {class: 'muted note'}, 'เลือกประเภทเลขและวิธีสุ่มแล้วกดสุ่ม ทุกเลขจะแสดงน้ำหนักเป็น % ว่าตัวสุ่มนี้มีโอกาสหยิบเลขนั้นแค่ไหน คิดจากจำนวนครั้งที่ออกใน ' + N + ' งวดล่าสุด')),
    h('div', {class: 'rgrid'},
      h('div', {class: 'rctl'},
        h('p', {class: 'muted k'}, 'ประเภท'),
        seg('ประเภทเลขที่จะสุ่ม', cfg.rolls.map((k) => [k, typeName(k)]), S.rt, (k) => { S.rt = k; roll(true); }),
        h('p', {class: 'muted k'}, 'วิธีสุ่ม'),
        seg('วิธีสุ่ม', [['hot', 'เน้นเลขที่ออกบ่อย'], ['cold', 'เน้นเลขที่ออกน้อย'], ['flat', 'เท่ากันทุกเลข']], S.rm, (k) => { S.rm = k; descP.textContent = methodDesc[k]; roll(true); }),
        descP,
        h('label', {class: 'muted k', for: cfg.id + '-rn'}, 'จำนวนชุด'),
        nSel,
        h('button', {type: 'button', class: 'rollbtn', on: {click: () => roll(true)}}, 'สุ่มเลข')),
      h('div', {}, tkts, revBox, realLine,
        h('p', {class: 'muted note'}, 'น้ำหนักในการสุ่มเป็นแค่โอกาสที่ตัวสุ่มนี้จะหยิบเลขนั้น ไม่ใช่โอกาสถูกรางวัล การออกรางวัลจริงให้ทุกเลขมีโอกาสเท่ากันทุกงวด เลขที่สุ่มได้จึงมีโอกาสถูกเท่ากับเลขอื่น'),
        topBox))));

  /* statistics heading */
  const leadBits = cfg.lead.map((k, i) => { const st = M.stats[k]; return [i ? ' ส่วน ' : '', M.label(k) + 'ที่ออกบ่อยสุดคือ ', h('b', {class: 'num'}, st.top.length > 6 ? st.top.slice(0, 6).join(' ') + ' …' : st.top.join(' ')), ' (' + st.max + ' ครั้ง)']; });
  kids.push(h('div', {class: 'stathead', id: cfg.id + '-stats'},
    h('h2', {class: 'h2big'}, 'สถิติ ' + N + ' งวดล่าสุด'),
    h('p', {class: 'note'}, 'งวด ' + td(first) + ' ถึง ' + td(last) + ' · ', leadBits)));

  /* summary cards */
  kids.push(h('section', {class: 'cards', id: cfg.id + '-summary', 'aria-label': 'สรุปแต่ละประเภท'}, cfg.cats.map((c) => {
    const st = M.stats[c.key];
    const many = st.top.length > 3;
    return h('article', {class: 'card'},
      h('h3', {}, c.label),
      h('p', {class: 'muted'}, c.desc),
      h('p', {class: 'muted'}, fmt(st.total) + ' ครั้ง จาก ' + st.draws + ' งวด'),
      h('p', {class: 'big' + (many || st.max <= 1 ? ' many' : '')}, !st.top.length ? '—' : (st.max <= 1 && st.top.length > 12) ? 'ไม่มีเลขออกซ้ำ ทุกเลขที่ออกมาออกแค่ครั้งเดียว' : st.top.length > 12 ? st.top.slice(0, 12).join(' ') + ' และอีก ' + (st.top.length - 12) + ' เลข' : st.top.join(' ')),
      h('p', {}, 'ออกบ่อยสุด ', h('b', {}, String(st.max)), ' ครั้ง'),
      h('p', {class: 'muted'}, 'ไม่เคยออก ' + fmt(st.never) + ' จาก ' + fmt(st.size) + ' เลข'));
  })));

  /* 00-99 board */
  if (M.keysOf(2).length) {
    const modes = M.keysOf(2).concat(M.keysOf(2).length > 1 ? ['all'] : []);
    const board = h('div', {class: 'board', role: 'group', 'aria-label': 'กระดานความถี่เลข 00 ถึง 99'});
    const det = h('p', {class: 'detail'});
    const dates = h('p', {class: 'dates'});
    const lad = h('div', {});
    const top = (k) => { const a = M.freq[2][k]; let b = 0; a.forEach((c, i) => { if (c > a[b]) b = i; }); return pad(b, 2); };
    S.sel2 = top(S.m2);
    const showSel = () => {
      const k = S.m2, n = S.sel2;
      for (const c of board.children) c.classList.toggle('sel', c.dataset.num === n);
      det.replaceChildren('เลข ', h('b', {}, n), ' · ' + M.label(k) + ' · ออก ', h('b', {}, String(M.countOf(k, n))), ' ครั้ง');
      const hs = M.hits(n, k === 'all' ? M.keysOf(2) : [k]);
      dates.textContent = hs.length ? hs.map((x) => td(x.date) + (k === 'all' ? ' (' + M.label(x.k) + ')' : '')).join(' · ') : 'ไม่เคยออกในช่วงนี้';
    };
    const pick = (n) => { S.sel2 = n; showSel(); };
    const drawBoard = () => {
      const a = M.freq[2][S.m2];
      const max = a.reduce((x, y) => Math.max(x, y), 1);
      board.replaceChildren(...a.map((c, i) => {
        const n = pad(i, 2);
        return h('button', {type: 'button', class: 'cell', 'data-num': n, title: n + ' · ออก ' + c + ' ครั้ง', 'aria-label': n + ': ' + c + ' ครั้ง', style: 'background:' + heat(c, max) + ';color:' + ink(c, max), on: {click: () => pick(n)}},
          h('span', {class: 'n'}, n), h('span', {class: 'c'}, String(c)));
      }));
      lad.replaceChildren(...ladder(a, 2, 0, pick));
      showSel();
    };
    drawBoard();
    kids.push(h('section', {class: 'sec', id: cfg.id + '-two'},
      h('div', {class: 'sechead'},
        h('div', {}, h('h2', {}, 'กระดานเลข 2 ตัว 00–99'), h('p', {class: 'muted'}, 'ช่องยิ่งเข้มยิ่งออกบ่อย ช่องจางคือไม่เคยออก กดเลขเพื่อดูว่าออกงวดไหนบ้าง')),
        seg('เลือกประเภทเลข 2 ตัว', modes.map((k) => [k, M.label(k)]), S.m2, (k) => { S.m2 = k; S.sel2 = top(k); drawBoard(); })),
      h('div', {class: 'split'},
        h('div', {}, board, det, dates),
        h('div', {}, h('h3', {}, 'เรียงตามจำนวนครั้งที่ออก'), h('div', {class: 'ladhead muted'}, h('span', {}, 'ครั้ง'), h('span', {}, 'เลข'), h('span', {}, 'กี่เลข')), lad))));
  }

  /* 000-999 map */
  if (M.keysOf(3).length) {
    const modes = M.keysOf(3).concat(M.keysOf(3).length > 1 ? ['all'] : []);
    const map = h('div', {class: 'map', role: 'group', 'aria-label': 'แผนที่ความถี่เลข 000 ถึง 999'});
    const det = h('p', {class: 'detail'});
    const dates = h('p', {class: 'dates'});
    const lad = h('div', {});
    const top = (k) => { const a = M.freq[3][k]; let b = 0; a.forEach((c, i) => { if (c > a[b]) b = i; }); return pad(b, 3); };
    S.sel3 = top(S.m3);
    const showSel = () => {
      const k = S.m3, n = S.sel3;
      det.replaceChildren('เลข ', h('b', {}, n), ' · ' + M.label(k) + ' · ออก ', h('b', {}, String(M.countOf(k, n))), ' ครั้ง');
      const hs = M.hits(n, k === 'all' ? M.keysOf(3) : [k]);
      dates.textContent = hs.length ? hs.map((x) => td(x.date) + (k === 'all' ? ' (' + M.label(x.k) + ')' : '')).join(' · ') : 'ไม่เคยออกในช่วงนี้';
    };
    let lastW = 0;
    const drawMap = (force) => {
      const W = map.clientWidth;
      if (!W || (!force && Math.abs(W - lastW) < 2)) return;
      lastW = W;
      const a = M.freq[3][S.m3];
      const max = a.reduce((x, y) => Math.max(x, y), 1);
      const narrow = W < 560, gap = narrow ? 6 : 14, lab = 20, per = 5;
      const bw = (W - gap * (per - 1)) / per, cs = bw / 10, bh = lab + bw;
      const H = Math.ceil(2 * bh + gap);
      const pos = (i) => { const b = Math.floor(i / 100), j = i % 100; return {x: (b % per) * (bw + gap) + (j % 10) * cs, y: Math.floor(b / per) * (bh + gap) + lab + Math.floor(j / 10) * cs}; };
      let s = '';
      for (let b = 0; b < 10; b++) {
        const bx = (b % per) * (bw + gap), by = Math.floor(b / per) * (bh + gap);
        s += '<text x="' + bx.toFixed(1) + '" y="' + (by + 14) + '">' + (narrow ? b + '00' : b + '00–' + b + '99') + '</text>';
      }
      const sz = Math.max(1, cs - 1).toFixed(1);
      for (let i = 0; i < 1000; i++) { const p = pos(i); s += '<rect x="' + p.x.toFixed(1) + '" y="' + p.y.toFixed(1) + '" width="' + sz + '" height="' + sz + '" rx="1" style="fill:' + heat(a[i], max) + '"></rect>'; }
      const p = pos(Number(S.sel3));
      s += '<rect x="' + (p.x - 1.5).toFixed(1) + '" y="' + (p.y - 1.5).toFixed(1) + '" width="' + (cs + 2).toFixed(1) + '" height="' + (cs + 2).toFixed(1) + '" fill="none" stroke-width="2" style="stroke:var(--ink)"></rect>';
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('height', H);
      svg.innerHTML = s;
      const tip = h('div', {class: 'tip', hidden: true});
      const hit = (ev) => {
        const rc = svg.getBoundingClientRect();
        const k = W / (rc.width || W);
        const x = (ev.clientX - rc.left) * k, y = (ev.clientY - rc.top) * k;
        const bc = Math.floor(x / (bw + gap)), br = Math.floor(y / (bh + gap));
        const lx = x - bc * (bw + gap), ly = y - br * (bh + gap) - lab;
        if (bc < 0 || bc >= per || br < 0 || br > 1 || lx < 0 || lx >= bw || ly < 0 || ly >= bw) return null;
        const i = (br * per + bc) * 100 + Math.floor(ly / cs) * 10 + Math.floor(lx / cs);
        return i >= 0 && i < 1000 ? {i, x: x / k, y: y / k} : null;
      };
      svg.addEventListener('pointermove', (ev) => {
        const t = hit(ev);
        if (!t) { tip.hidden = true; return; }
        tip.hidden = false;
        tip.textContent = pad(t.i, 3) + ' · ออก ' + a[t.i] + ' ครั้ง';
        const left = t.x + 150 > map.clientWidth ? t.x - 150 : t.x + 12;
        tip.style.left = Math.max(0, left) + 'px';
        tip.style.top = Math.max(0, t.y - 34) + 'px';
      });
      svg.addEventListener('pointerleave', () => { tip.hidden = true; });
      svg.addEventListener('click', (ev) => { const t = hit(ev); if (t) pick(pad(t.i, 3)); });
      map.replaceChildren(svg, tip);
    };
    const pick = (n) => { S.sel3 = n; showSel(); drawMap(true); };
    const drawAll = () => { lad.replaceChildren(...ladder(M.freq[3][S.m3], 3, 2, pick)); showSel(); drawMap(true); };
    const ro = new ResizeObserver(() => drawMap(false));
    ro.observe(map);
    M.redraw = () => drawMap(true);
    kids.push(h('section', {class: 'sec', id: cfg.id + '-three'},
      h('div', {class: 'sechead'},
        h('div', {}, h('h2', {}, 'แผนที่เลข 3 ตัว 000–999'), h('p', {class: 'muted'}, 'แต่ละกล่องคือหลักร้อยเดียวกัน แถวคือหลักสิบ คอลัมน์คือหลักหน่วย ช่องสีคือเลขที่เคยออก ชี้หรือกดเพื่อดูรายละเอียด')),
        seg('เลือกประเภทเลข 3 ตัว', modes.map((k) => [k, M.label(k)]), S.m3, (k) => { S.m3 = k; S.sel3 = top(k); drawAll(); })),
      map,
      h('div', {}, det, dates),
      h('div', {}, h('div', {class: 'ladhead muted'}, h('span', {}, 'ครั้ง'), h('span', {}, 'เลข (แสดงรายตัวเฉพาะที่ออกตั้งแต่ 2 ครั้ง)'), h('span', {}, 'กี่เลข')), lad)));
    lad.replaceChildren(...ladder(M.freq[3][S.m3], 3, 2, pick));
    showSel();
  }

  /* 4-digit numbers */
  if (M.keysOf(4).length) {
    const modes = M.keysOf(4).concat(M.keysOf(4).length > 1 ? ['all'] : []);
    const det = h('p', {class: 'detail'});
    const dates = h('p', {class: 'dates'});
    const lad = h('div', {});
    const top = (k) => { const a = M.freq[4][k]; let b = 0; a.forEach((c, i) => { if (c > a[b]) b = i; }); return pad(b, 4); };
    S.sel4 = top(S.m4);
    const showSel = () => {
      const k = S.m4, n = S.sel4;
      det.replaceChildren('เลข ', h('b', {}, n), ' · ' + M.label(k) + ' · ออก ', h('b', {}, String(M.countOf(k, n))), ' ครั้ง');
      const hs = M.hits(n, k === 'all' ? M.keysOf(4) : [k]);
      dates.textContent = hs.length ? hs.map((x) => td(x.date)).join(' · ') : 'ไม่เคยออกในช่วงนี้';
    };
    const pick = (n) => { S.sel4 = n; showSel(); };
    const drawAll = () => { lad.replaceChildren(...ladder(M.freq[4][S.m4], 4, 2, pick)); showSel(); };
    kids.push(h('section', {class: 'sec', id: cfg.id + '-four'},
      h('div', {class: 'sechead'},
        h('div', {}, h('h2', {}, 'เลข 4 ตัว 0000–9999'), h('p', {class: 'muted'}, 'เลข 4 ตัวมี 10,000 เลข ใน ' + N + ' งวดจึงแทบไม่มีเลขไหนออกซ้ำ เลขที่ออกตั้งแต่ 2 ครั้งแสดงเป็นรายตัว กดเพื่อดูงวดที่ออก')),
        modes.length > 1 ? seg('เลือกประเภทเลข 4 ตัว', modes.map((k) => [k, M.label(k)]), S.m4, (k) => { S.m4 = k; S.sel4 = top(k); drawAll(); }) : null),
      h('div', {}, det, dates),
      h('div', {}, h('div', {class: 'ladhead muted'}, h('span', {}, 'ครั้ง'), h('span', {}, 'เลข'), h('span', {}, 'กี่เลข')), lad)));
    drawAll();
  }

  /* look up a number */
  {
    const qi = h('input', {class: 'q', id: cfg.id + '-q', inputmode: 'numeric', maxlength: String(M.ML), autocomplete: 'off', value: ''});
    const out = h('div', {});
    const lens = M.lens.map(String);
    const keysFor = (L) => L === M.ML ? ['main'].concat(cfg.cats.map((c) => c.key)) : cfg.cats.filter((c) => c.len === L).map((c) => c.key);
    const partOf = (q, k) => k === 'main' ? q : (q.length === M.ML ? (M.CAT[k].head ? q.slice(0, M.CAT[k].len) : q.slice(-M.CAT[k].len)) : q);
    const look = () => {
      const q = qi.value.replace(/[^0-9]/g, '');
      const ks = keysFor(q.length);
      if (!q) { out.replaceChildren(h('p', {class: 'muted'}, 'พิมพ์เลขเพื่อดูว่าเคยออกกี่ครั้งและงวดไหน')); return; }
      if (!ks.length) { out.replaceChildren(h('p', {class: 'muted'}, 'พิมพ์ให้ครบ ' + lens.join(', ') + ' หรือ ' + M.ML + ' หลัก')); return; }
      out.replaceChildren(h('div', {class: 'tw'}, h('table', {},
        h('thead', {}, h('tr', {}, h('th', {}, 'ประเภท'), h('th', {}, 'เลขที่เทียบ'), h('th', {}, 'ครั้ง'), h('th', {}, 'งวดที่ออก'))),
        h('tbody', {}, ks.map((k) => {
          const p = partOf(q, k);
          const hs = M.hits(p, [k]);
          return h('tr', {}, h('td', {}, M.label(k)), h('td', {}, p), h('td', {}, String(hs.length)), h('td', {class: 'wrap'}, hs.length ? hs.map((x) => td(x.date)).join(' · ') : '—'));
        })))));
    };
    qi.addEventListener('input', look);
    const leadTop = M.stats[cfg.lead[0]] ? M.stats[cfg.lead[0]].top : [];
    qi.value = leadTop.length ? leadTop[0] : '';
    look();
    kids.push(h('section', {class: 'sec', id: cfg.id + '-lookup'},
      h('div', {}, h('h2', {}, 'ค้นเลขที่สนใจ'),
        h('p', {class: 'muted note'}, 'พิมพ์เลข ' + lens.join(', ') + ' ตัว หรือเลข ' + M.ML + ' หลัก เลข ' + M.ML + ' หลักจะเทียบทั้งชุดกับ' + cfg.main.label + ' และเทียบหลักท้ายกับแต่ละประเภท' + (cfg.cats.some((c) => c.head) ? ' ส่วนเลขหน้า 3 ตัวเทียบกับ 3 หลักแรก' : ''))),
      h('div', {}, h('label', {class: 'muted', for: cfg.id + '-q'}, 'เลขที่ต้องการค้น'), h('br'), qi),
      out));
  }

  /* compared with pure chance */
  {
    const sim = simulate(M);
    const modeTxt = (ms) => ms.slice(0, 2).map((x) => x.m + ' ครั้ง (' + x.p + '%)').join(' หรือ ');
    kids.push(h('section', {class: 'sec', id: cfg.id + '-random'},
      h('div', {}, h('h2', {}, 'ตัวเลขที่เห็นใกล้เคียงกับการสุ่มล้วน ๆ'),
        h('p', {class: 'muted note'}, 'เทียบกับการจำลองสุ่มหลายพันรอบด้วยจำนวนงวดเท่ากัน ถ้าตัวเลขจริงอยู่ใกล้ค่าที่การสุ่มให้ แปลว่าเลข “ออกบ่อย” เป็นความแปรปรวนปกติ')),
      h('div', {class: 'two'},
        h('div', {},
          h('div', {class: 'tw'}, h('table', {},
            h('thead', {}, h('tr', {}, h('th', {}, 'ประเภท'), h('th', {}, 'ไม่เคยออก (จริง)'), h('th', {}, 'ถ้าสุ่มล้วน ๆ'), h('th', {}, 'ออกบ่อยสุด (จริง)'), h('th', {}, 'ถ้าสุ่มล้วน ๆ มักได้'))),
            h('tbody', {}, cfg.cats.map((c) => h('tr', {}, h('td', {}, c.label), h('td', {}, fmt(M.stats[c.key].never)), h('td', {}, 'ราว ' + fmt(sim[c.key].expNever)), h('td', {}, M.stats[c.key].max + ' ครั้ง'), h('td', {}, modeTxt(sim[c.key].modes))))))),
          h('p', {class: 'note', style: 'margin-top:12px'}, 'เลขที่ออกบ่อยในอดีตไม่ได้มีโอกาสออกงวดหน้ามากขึ้น ทุกงวดแต่ละเลขยังมีโอกาสเท่ากัน คือเลข 2 ตัว 1 ใน 100 เลข 3 ตัว 1 ใน 1,000 และเลข 4 ตัว 1 ใน 10,000 ต่อรางวัล')),
        h('div', {},
          h('h3', {}, 'ตัวเลขแต่ละหลักของ' + cfg.main.label),
          h('p', {class: 'muted'}, 'ถ้าสุ่มเท่ากัน แต่ละช่องควรได้ราว ' + fmt(Math.round(N / 10)) + ' ครั้ง'),
          (() => {
            const max = M.digits.reduce((a, col) => Math.max(a, ...col), 1);
            return h('div', {class: 'tw', style: 'margin-top:12px'}, h('table', {class: 'heat'},
              h('thead', {}, h('tr', {}, h('th', {}, 'เลข'), M.digits.map((_, p) => h('th', {}, 'หลัก ' + (p + 1))))),
              h('tbody', {}, Array.from({length: 10}, (_, dg) => h('tr', {}, h('td', {}, String(dg)),
                M.digits.map((col) => h('td', {style: 'background:' + heat(col[dg], max) + ';color:' + ink(col[dg], max)}, String(col[dg]))))))));
          })()))));
  }

  /* all draws */
  kids.push(h('section', {class: 'sec', id: cfg.id + '-results'},
    h('div', {}, h('h2', {}, 'ผลรางวัลทั้ง ' + N + ' งวด'), h('p', {class: 'muted'}, 'เรียงจากงวดล่าสุด')),
    h('div', {class: 'scroll'}, h('table', {},
      h('thead', {}, h('tr', {}, cfg.cols.map(([, lab]) => h('th', {}, lab)))),
      h('tbody', {}, M.draws.map((d) => h('tr', {}, cfg.cols.map(([f]) => h('td', {}, f === 'date' ? td(d.date) : (d[f] == null ? '' : String(d[f])))))))))));

  /* notes */
  kids.push(h('div', {class: 'notes'},
    cfg.warn ? h('p', {class: 'warn'}, cfg.warn) : null,
    h('p', {class: 'muted note'}, cfg.note),
    RAW.meta && RAW.meta[cfg.id] && RAW.meta[cfg.id].updated ? h('p', {class: 'muted'}, 'ดึงข้อมูลล่าสุดเมื่อ ' + String(RAW.meta[cfg.id].updated)) : null));

  pane.replaceChildren(...kids);
  roll(false);
};

/* ---------- tabs ---------- */
const models = {};
const ids = LOTTOS.map((c) => c.id);
/* Tabs switch on click without relying on the address bar: some viewers (such as an
   embedded preview) intercept #links, so the hash is only kept in sync when allowed. */
const show = (pick) => {
  const want = typeof pick === 'string' ? pick : (location.hash || '').replace('#', '');
  const id = ids.includes(want) ? want : ids[0];
  for (const c of LOTTOS) {
    const pane = document.getElementById('p-' + c.id);
    if (pane) pane.hidden = c.id !== id;
  }
  for (const a of document.querySelectorAll('[data-tab]')) {
    if (a.dataset.tab === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  const cfg = LOTTOS.find((c) => c.id === id);
  if (!models[id]) {
    models[id] = model(cfg);
    try { build(models[id]); } catch (err) {
      const pane = document.getElementById('p-' + id);
      if (pane) pane.replaceChildren(h('p', {class: 'warn'}, 'แสดงผลหน้านี้ไม่สำเร็จ: ' + (err && err.message ? err.message : String(err))));
      if (window.console) console.error(err);
    }
  } else if (models[id].redraw) models[id].redraw();
  const t = document.querySelector('[data-tab="' + id + '"]');
  if (t && t.scrollIntoView) t.scrollIntoView({block: 'nearest', inline: 'nearest'});
};
for (const b of document.querySelectorAll('button[data-tab]')) {
  b.addEventListener('click', () => {
    const id = b.dataset.tab;
    show(id);
    try { if (location.hash !== '#' + id) history.pushState(null, '', '#' + id); } catch (err) { /* address bar stays as is */ }
    const top = document.querySelector('main');
    if (top && top.getBoundingClientRect().top < 0) window.scrollTo(0, 0);
  });
}
window.addEventListener('hashchange', () => show());
window.addEventListener('popstate', () => show());
show();
const ul = document.getElementById('updated-line');
if (ul && RAW.meta && RAW.meta.built) ul.textContent = 'รวมข้อมูลล่าสุดเมื่อ ' + String(RAW.meta.built);
})();
