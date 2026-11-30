/* 32_idle_timeout.js — ออกจากระบบอัตโนมัติเมื่อไม่ได้ใช้งาน
   แอดมิน/เจ้าของกิจการ 15 นาที · ผู้เช่า 60 นาที (นับรวมตอนพับจอ สลับแอป ปิดแท็บ)
   · ใช้งานอยู่ (แตะ คลิก พิมพ์ เลื่อน) นับเวลาใหม่ทุกครั้ง · หลายแท็บใช้เวลาร่วมกัน
   · ก่อนหมดเวลา 1 นาที เตือนให้กด "ใช้งานต่อ"
   · เปิดเว็บใหม่หลังหมดเวลาแล้ว ต้องเข้าสู่ระบบใหม่
   ใช้เฉพาะฐานข้อมูลจริง (ไม่ใช้กับโหมดตัวอย่างระบบ) */
const IDLE_MIN = { admin: 15, owner: 15, tenant: 60 },
  IDK = 'ttm_act';
const idleOn = () => (SBON && !window.TTM_PV) || window.IDLE_TEST;
const idleLim = r => (IDLE_MIN[r] || 15) * 60000;
const idleGet = () => {
  try {
    const v = JSON.parse(localStorage.getItem(IDK) || 'null');
    return v && v.t ? v : null;
  } catch (x) {
    return null;
  }
};
let idleLast = 0,
  idleWarn = 0,
  idleU = null;
function idleMark(force) {
  if (!U || !idleOn()) return;
  const n = Date.now();
  if (!force && n - idleLast < 10000) return;
  idleLast = n;
  try {
    localStorage.setItem(IDK, JSON.stringify({ t: n, r: U.role }));
  } catch (x) {}
  if (idleWarn) {
    idleWarn = 0;
    const d = $('#dg');
    if (d && d.dataset.idle) {
      d.style.display = 'none';
      delete d.dataset.idle;
    }
  }
}
// เปิดเว็บใหม่ (ยังมีการเข้าสู่ระบบค้างอยู่): ถ้าไม่ได้ใช้งานเกินเวลา ให้ออกจากระบบก่อน
async function idleBoot() {
  if (!idleOn()) return false;
  const v = idleGet();
  if (!v || Date.now() - v.t < idleLim(v.r)) return false;
  // ไม่มีการเข้าสู่ระบบค้างอยู่ (ออกจากระบบเองไปแล้ว) ไม่ต้องแจ้ง
  let has = 0;
  try {
    has = !!(await SBX.cl.auth.getSession()).data.session;
  } catch (x) {}
  if (!has) {
    try {
      localStorage.removeItem(IDK);
    } catch (x) {}
    return false;
  }
  try {
    localStorage.removeItem(IDK);
    await SBX.cl.auth.signOut();
  } catch (x) {}
  try {
    Object.keys(localStorage)
      .filter(k => /^sb-.*-auth-token/.test(k))
      .forEach(k => localStorage.removeItem(k));
    localStorage.removeItem('ttm_s');
  } catch (x) {}
  setTimeout(() => alert(idleMsg(v.r)), 300);
  return true;
}
const idleMsg = r => 'ออกจากระบบอัตโนมัติ เพราะไม่ได้ใช้งานเกิน ' + IDLE_MIN[r] + ' นาที\nกรุณาเข้าสู่ระบบใหม่';
function idleCheck() {
  if (!idleOn()) return;
  if (!U) {
    idleU = null;
    return;
  }
  // เพิ่งเข้าสู่ระบบ: เริ่มนับเวลาจากตอนนี้
  if (idleU !== U.id) {
    idleU = U.id;
    idleMark(1);
    return;
  }
  const v = idleGet(),
    last = Math.max(idleLast, v ? v.t : 0),
    lim = idleLim(U.role),
    gone = Date.now() - last;
  if (gone >= lim) {
    const r = U.role;
    idleWarn = 0;
    try {
      localStorage.removeItem(IDK);
      $('#dg').style.display = 'none';
      $('#mo').style.display = 'none';
    } catch (x) {}
    idleU = null;
    out();
    setTimeout(() => {
      if (!U) go('login');
      alert(idleMsg(r));
    }, 500);
  } else if (gone >= lim - 60000 && !idleWarn && $('#dg').style.display != 'flex') {
    // ไม่ทับกล่องยืนยันที่เปิดค้างอยู่ (เช่น ยืนยันอนุมัติสลิป)
    idleWarn = 1;
    alert('ยังใช้งานอยู่ไหม?\nระบบจะออกจากระบบอัตโนมัติในอีก 1 นาที ถ้าไม่ได้ใช้งาน\nกด "ตกลง" เพื่อใช้งานต่อ');
    const d = $('#dg');
    if (d) d.dataset.idle = '1';
  }
}
['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev =>
  addEventListener(ev, () => idleMark(), { passive: true, capture: true })
);
document.addEventListener('visibilitychange', () => document.visibilityState == 'visible' && idleCheck());
addEventListener('pageshow', idleCheck);
setInterval(idleCheck, 15000);
// ออกจากระบบเอง: ล้างเวลาใช้งานล่าสุด (เปิดเว็บครั้งหน้าจะไม่ขึ้นข้อความหมดเวลา)
const idleOut0 = out;
// eslint-disable-next-line no-global-assign
out = function () {
  try {
    localStorage.removeItem(IDK);
  } catch (x) {}
  idleU = null;
  idleWarn = 0;
  return idleOut0.apply(this, arguments);
};
