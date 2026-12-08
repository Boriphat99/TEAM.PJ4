/* 15_slip_qr_reader.js — อ่าน QR มุมสลิปโอนเงิน (รหัสธนาคาร + เลขอ้างอิงรายการ) เพื่อตรวจสลิปซ้ำ
   ใช้ในหน้าแจ้งชำระของผู้เช่า (16_tenant_pay_receipt.js) และหน้าดูสลิปของผู้ดูแล (27_slip_viewer.js) */
// ---------- ตรวจสลิปเบื้องต้นจาก QR มุมสลิป (mini QR ตามมาตรฐานธนาคารไทย) ----------
// ในQR มีรหัสธนาคารที่โอน + เลขอ้างอิงรายการ (ไม่มียอดเงิน) ใช้กันสลิปซ้ำ และให้ผู้ดูแลเห็นเลขอ้างอิง
// อ่านด้วย BarcodeDetector ของเบราว์เซอร์ถ้ามี ไม่มีจึงโหลด jsQR (ครั้งแรกที่ใช้)
let SLIPQ = null; // { ref, bank } | { none: 1 } | null (ยังอ่านไม่เสร็จ)
const BANKS = {
  '002': 'กรุงเทพ',
  '004': 'กสิกรไทย',
  '006': 'กรุงไทย',
  '011': 'ทหารไทยธนชาต',
  '014': 'ไทยพาณิชย์',
  '022': 'ซีไอเอ็มบี ไทย',
  '024': 'ยูโอบี',
  '025': 'กรุงศรีอยุธยา',
  '030': 'ออมสิน',
  '033': 'อาคารสงเคราะห์',
  '034': 'ธ.ก.ส.',
  '066': 'อิสลามแห่งประเทศไทย',
  '067': 'ทิสโก้',
  '069': 'เกียรตินาคินภัทร',
  '073': 'แลนด์ แอนด์ เฮ้าส์',
};
const bankName = c => (c ? 'ธนาคาร' + (BANKS[c] || ' รหัส ' + c) : '');
// อ่าน TLV (รหัส 2 หลัก + ความยาว 2 หลัก + ค่า)
function tlvRead(s) {
  const o = {};
  let i = 0;
  while (i + 4 <= s.length) {
    const t = s.slice(i, i + 2),
      n = +s.slice(i + 2, i + 4);
    if (!/^\d{2}$/.test(t) || isNaN(n) || i + 4 + n > s.length) return null;
    o[t] = s.slice(i + 4, i + 4 + n);
    i += 4 + n;
  }
  return i == s.length ? o : null;
}
function crc16(s) {
  let c = 0xffff;
  for (let i = 0; i < s.length; i++) {
    c ^= s.charCodeAt(i) << 8;
    for (let k = 0; k < 8; k++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
  }
  return c.toString(16).toUpperCase().padStart(4, '0');
}
// คืน { ref, bank } ถ้าเป็น QR สลิปที่ถูกต้อง (มีเลขอ้างอิง + ค่าตรวจสอบ CRC ตรง) ไม่ใช่คืน null
function miniQR(txt) {
  const s = String(txt || '').trim(),
    top = tlvRead(s);
  if (!top || !top['00']) return null;
  if (top['91'] && crc16(s.slice(0, -4)).toUpperCase() != top['91'].toUpperCase()) return null;
  const sub = tlvRead(top['00']);
  if (!sub || !sub['02'] || !/^\d{3}$/.test(sub['01'] || '')) return null;
  return { ref: sub['02'].replace(/[^A-Za-z0-9]/g, ''), bank: sub['01'] };
}
let JSQR = null;
const loadJsQR = () =>
  JSQR ||
  (JSQR = new Promise((ok, no) => {
    if (window.jsQR) return ok(window.jsQR);
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
    s.integrity = 'sha384-b5Ya4Bq3qCyz39m2ISh+4DxjAIljdeFwK/BsXLuj9gugaNwAcj/ia15fxNZL9Nlx';
    s.crossOrigin = 'anonymous';
    s.onload = () => (window.jsQR ? ok(window.jsQR) : no());
    s.onerror = no;
    document.head.appendChild(s);
  }));
// หา QR ทั้งภาพก่อน ไม่เจอจึงลองขยายครึ่งล่างของภาพ (QR สลิปส่วนใหญ่อยู่มุมล่าง)
async function readSlipQR(img) {
  const tries = [
    [0, 0, 1, 1],
    [0, 0.45, 1, 0.55],
    [0.4, 0.5, 0.6, 0.5],
  ];
  if ('BarcodeDetector' in window) {
    try {
      const d = new BarcodeDetector({ formats: ['qr_code'] }),
        r = await d.detect(img);
      for (const x of r) {
        const q = miniQR(x.rawValue);
        if (q) return q;
      }
    } catch (x) {}
  }
  let J;
  try {
    J = await loadJsQR();
  } catch (x) {
    return null;
  }
  for (const [fx, fy, fw, fh] of tries) {
    const sw = img.width * fw,
      sh = img.height * fh,
      k = Math.min(1, 1400 / Math.max(sw, sh)) * (fw < 1 ? 1.6 : 1),
      c = document.createElement('canvas');
    c.width = Math.round(sw * Math.min(k, 2));
    c.height = Math.round(sh * Math.min(k, 2));
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, img.width * fx, img.height * fy, sw, sh, 0, 0, c.width, c.height);
    const r = J(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height, {
      inversionAttempts: 'attemptBoth',
    });
    const q = r && miniQR(r.data);
    if (q) return q;
  }
  return null;
}
