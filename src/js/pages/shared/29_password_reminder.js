/* 29_password_reminder.js — แจ้งเตือนผู้เช่าที่ยังใช้รหัสผ่านเริ่มต้นจากผู้ดูแล ให้เปลี่ยนรหัสผ่าน
   (ตรวจทุกครั้งที่เข้าสู่ระบบ · แสดงแถบแจ้งเตือนบนทุกหน้าจนกว่าจะเปลี่ยน) */
// ---------- แจ้งเตือนให้เปลี่ยนรหัสผ่าน (ผู้เช่าที่ใช้รหัสผ่านเริ่มต้นจากแอดมิน) ----------
var PWN = false,
  PWN_SHOWN = false,
  PWN_PATCHED = false;
function pwnPatch() {
  // เมื่อเปลี่ยนรหัสผ่านสำเร็จ (หน้าโปรไฟล์ หรือ ลิงก์รีเซ็ต) ให้ล้างธงแจ้งเตือนในบัญชีด้วย
  if (PWN_PATCHED || !SBON || !SBX.cl) return;
  PWN_PATCHED = true;
  const a = SBX.cl.auth,
    uu = a.updateUser.bind(a);
  a.updateUser = async (attrs, opt) => {
    if (attrs && attrs.password)
      attrs = Object.assign({}, attrs, {
        data: Object.assign({}, attrs.data || {}, { must_change_pw: false }),
      });
    const r = await uu(attrs, opt);
    if (!r.error && attrs && attrs.password) {
      PWN = false;
      document.querySelectorAll('.pwn').forEach(x => x.remove());
    }
    return r;
  };
}
async function pwnCheck() {
  if (!U || U.role != 'tenant') {
    PWN = false;
    return;
  }
  if (SBON) {
    try {
      pwnPatch();
      const { data } = await SBX.cl.auth.getUser();
      PWN = !!(
        data &&
        data.user &&
        data.user.user_metadata &&
        data.user.user_metadata.must_change_pw
      );
    } catch (x) {
      PWN = false;
    }
  } else PWN = !!U.mcp;
  if (PWN) {
    pwnBanner();
    if (!PWN_SHOWN) {
      PWN_SHOWN = true;
      setTimeout(pwnModal, 500);
    }
  }
}
function pwnModal() {
  if (!PWN || !U) return;
  if (getComputedStyle($('#mo')).display != 'none') return;
  mo(`<div class="pwn-ico">${IC.lock}</div><h3 style="text-align:center">อย่าลืมเปลี่ยนรหัสผ่าน</h3>
    <p class="mu" style="text-align:center;margin:8px 0 0">คุณกำลังใช้รหัสผ่านเริ่มต้นที่ผู้ดูแลตั้งให้<br>เพื่อความปลอดภัยของบัญชี กรุณาเปลี่ยนเป็นรหัสผ่านของคุณเองที่หน้า <b>โปรไฟล์</b></p>
    <div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:16px">
      <button class="b b2" onclick="cm()">ไว้ทีหลัง</button>
      <button class="b" onclick="cm();pwnGo()">เปลี่ยนรหัสผ่านตอนนี้</button>
    </div>`);
}
function pwnGo() {
  go('prof');
  setTimeout(() => {
    const el = $('#p_o');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    }
  }, 150);
}
function pwnBanner() {
  if (!PWN || !U || U.role != 'tenant' || P == 'prof') return;
  const mn = document.querySelector('.mn');
  if (!mn || mn.querySelector('.pwn')) return;
  const h = mn.querySelector(':scope > h2');
  if (!h) return;
  const d = document.createElement('div');
  d.className = 'note pwn';
  d.innerHTML =
    NI('lock') + 'คุณยังใช้รหัสผ่านเริ่มต้นจากผู้ดูแล อย่าลืมเปลี่ยนรหัสผ่านเป็นของคุณเอง <button class="b sm" onclick="pwnGo()">เปลี่ยนรหัสผ่าน</button>';
  const sub =
    h.nextElementSibling && h.nextElementSibling.matches('p,small,.mu') ? h.nextElementSibling : h;
  sub.after(d);
}
// ตรวจทุกครั้งที่เข้าสู่ระบบ
const _enter0 = enter;
enter = function (u, pg2, how) {
  const r = _enter0(u, pg2, how);
  PWN_SHOWN = false;
  pwnCheck();
  return r;
};
// เติมแถบแจ้งเตือนทุกครั้งที่วาดหน้าใหม่
new MutationObserver(() => {
  if (PWN) pwnBanner();
}).observe(document.getElementById('app'), { childList: true, subtree: true });
// โหมดทดลอง: เปลี่ยนรหัสผ่านสำเร็จ → ล้างธง
if (!SBON && typeof pc == 'function') {
  const _pc0 = pc;
  pc = function () {
    const before = U && U.pw;
    _pc0();
    if (U && U.pw != before) {
      U.mcp = 0;
      save();
      PWN = false;
      document.querySelectorAll('.pwn').forEach(x => x.remove());
    }
  };
}
