/* 34_overlay_scrollbar.js — แถบเลื่อนหน้าแบบลอย (คอม/โน้ตบุ๊ก)
   ซ่อนแถบเลื่อนของเบราว์เซอร์ที่กินพื้นที่ขอบขวา แล้วใช้ตัวจับเรียวมนลอยทับรูปพื้นหลังแทน (พื้นโปร่งใส)
   ลากได้ · คลิกที่ร่องเพื่อเลื่อนไปตำแหน่งนั้น · ซ่อนเองเมื่อไม่ได้เลื่อน
   มือถือ/แท็บเล็ต (จอสัมผัส) ใช้แถบเลื่อนของเครื่องตามเดิม */
(() => {
  try {
    if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const de = document.documentElement;
    de.classList.add('osb');
    const rail = document.createElement('div'),
      th = document.createElement('i');
    rail.className = 'osb-r np';
    rail.setAttribute('aria-hidden', 'true');
    rail.appendChild(th);
    document.body.appendChild(rail);
    let hideT = 0,
      drag = null,
      raf = 0;
    const geo = () => {
      const H = de.scrollHeight,
        V = innerHeight,
        pad = 6,
        track = V - pad * 2,
        h = Math.max(36, (track * V) / H),
        max = Math.max(1, H - V);
      return { H, V, pad, track, h, max };
    };
    const draw = () => {
      raf = 0;
      const g = geo();
      if (g.H <= g.V + 2) {
        rail.classList.add('off');
        return;
      }
      rail.classList.remove('off');
      const y = g.pad + ((g.track - g.h) * Math.min(1, scrollY / g.max));
      th.style.height = g.h + 'px';
      th.style.transform = 'translateY(' + y + 'px)';
    };
    const show = () => {
      rail.classList.add('on');
      clearTimeout(hideT);
      hideT = setTimeout(() => !drag && !rail.matches(':hover') && rail.classList.remove('on'), 1100);
    };
    const req = () => raf || (raf = requestAnimationFrame(draw));
    addEventListener('scroll', () => (req(), show()), { passive: true });
    addEventListener('resize', req, { passive: true });
    new ResizeObserver(req).observe(document.body);
    rail.addEventListener('mouseenter', () => rail.classList.add('on'));
    rail.addEventListener('mouseleave', show);
    th.addEventListener('pointerdown', e => {
      e.preventDefault();
      th.setPointerCapture(e.pointerId);
      drag = { y: e.clientY, s: scrollY };
      rail.classList.add('drag', 'on');
    });
    th.addEventListener('pointermove', e => {
      if (!drag) return;
      const g = geo();
      scrollTo(0, drag.s + ((e.clientY - drag.y) * g.max) / Math.max(1, g.track - g.h));
    });
    const end = () => {
      drag = null;
      rail.classList.remove('drag');
      show();
    };
    th.addEventListener('pointerup', end);
    th.addEventListener('pointercancel', end);
    rail.addEventListener('pointerdown', e => {
      if (e.target !== rail) return;
      const g = geo();
      scrollTo({ top: ((e.clientY - g.pad - g.h / 2) / Math.max(1, g.track - g.h)) * g.max, behavior: 'smooth' });
    });
    draw();
  } catch (x) {}
})();
