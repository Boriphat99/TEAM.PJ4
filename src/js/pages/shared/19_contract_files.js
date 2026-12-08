/* 19_contract_files.js — ไฟล์สัญญาเช่า PDF: แสดงปุ่ม อัปโหลด ดู และลบ (เก็บแยกต่อสัญญาของผู้เช่าแต่ละคน) */
// ไฟล์สัญญาเช่า PDF: เก็บแยกต่อสัญญา (ผู้เช่าแต่ละคน) ไม่เขียนทับสัญญาของผู้เช่าคนก่อน
let CPU = 0;
const pdfc = (u, ad) => {
  const f = u && u.cpdf,
    id = u && u.id;
  return f
    ? `<button class="b b2 sm" style="border:1px solid var(--ac);color:var(--ac);max-width:100%;text-align:left" title="${e(f.name)}" onclick="cpv(${id})">${NI('doc')}${e(f.name.length > 24 ? f.name.slice(0, 22) + '…' : f.name)}</button><br><small class="mu">${Math.round(f.size / 1024)} KB</small>${ad ? ` <button class="b b2 sm" onclick="CPU=${id};$('#cpi').click()">เปลี่ยน</button> <button class="b b2 sm" onclick="cpd(${id})">ลบ</button>` : ''}`
    : ad
      ? `<button class="b b2 sm" onclick="CPU=${id};$('#cpi').click()">อัปโหลด PDF</button>`
      : '<small class="mu">ยังไม่มีไฟล์</small>';
};
function cpf(el) {
  const f = el.files[0];
  el.value = '';
  if (!f) return;
  if (f.type != 'application/pdf' && !/\.pdf$/i.test(f.name)) return alert('รองรับเฉพาะไฟล์ PDF');
  if (f.size > 2 * 1024 * 1024)
    return alert('ไฟล์ใหญ่เกิน 2MB (พื้นที่จัดเก็บของเบราว์เซอร์จำกัด)');
  const rd = new FileReader();
  rd.onload = () => {
    const u = D.users.find(x => x.id == CPU);
    if (!u) return;
    const old = u.cpdf;
    u.cpdf = { name: f.name, size: f.size, data: rd.result, t: Date.now() };
    try {
      localStorage.setItem(K, JSON.stringify(D));
    } catch (x) {
      if (old) u.cpdf = old;
      else delete u.cpdf;
      return alert('พื้นที่จัดเก็บเต็ม ไม่สามารถเก็บไฟล์นี้ได้');
    }
    lg('อัปโหลดไฟล์สัญญา ห้อง ' + u.room + ' (' + u.name + ')');
    R();
    tt('✓ อัปโหลดไฟล์สัญญา ห้อง ' + u.room + ' แล้ว');
  };
  rd.readAsDataURL(f);
}
function cpd(id) {
  const u = D.users.find(x => x.id == id);
  if (!u) return;
  cf('ลบไฟล์สัญญาของ ' + u.name + ' (ห้อง ' + u.room + ')?', () => {
    delete u.cpdf;
    lg('ลบไฟล์สัญญา ห้อง ' + u.room + ' (' + u.name + ')');
    save();
    R();
  });
}
function cpv(id) {
  const u = D.users.find(x => x.id == id);
  if (!u || !u.cpdf) return;
  const b = atob(u.cpdf.data.split(',')[1]),
    a = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([a], { type: 'application/pdf' }));
  mo(
    `<h3>สัญญาเช่า ห้อง ${u.room}</h3><small class="mu">${e(u.name)} · ${e(u.cpdf.name)}</small><iframe src="${url}" style="width:100%;height:62vh;border:1px solid var(--ln);border-radius:12px;margin:10px 0"></iframe><a class="b b2" target="_blank" rel="noopener" href="${url}">เปิดในแท็บใหม่</a> <button class="b b2" onclick="cm()">ปิด</button>`
  );
  $('#mc').style.maxWidth = '860px';
}
