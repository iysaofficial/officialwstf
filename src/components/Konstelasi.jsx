import { useEffect, useRef } from "react";

/**
 * Latar animasi sains & teknologi WSTF di hero (dioptimalkan ringan & 60/120fps):
 * - Cetak biru roda gigi 8-gigi & aperture heksagonal WSTF
 * - Konstelasi molekul dengan batch draw calls & jeda otomatis saat halaman digulir
 */
export default function Konstelasi() {
  const ref = useRef(null);

  useEffect(() => {
    const kanvas = ref.current;
    if (!kanvas) return;
    const ctx = kanvas.getContext("2d", { alpha: true });
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let titik = [];
    let lebar = 0;
    let tinggi = 0;
    let rectKiri = 0;
    let rectAtas = 0;
    let bingkai = 0;
    let terlihat = true;
    let sedangGulir = false;
    let timerGulir = 0;
    let waktu = 0;

    const kursor = { x: -9999, y: -9999, tx: 0, ty: 0, px: 0, py: 0, aktif: false };

    let rgbUtama = "149, 49, 46";
    let rgbEmas = "212, 148, 64";
    let rgbCincin = "149, 49, 46";

    const bacaWarna = () => {
      const cs = getComputedStyle(kanvas);
      rgbUtama = cs.getPropertyValue("--konst-garis").trim() || rgbUtama;
      rgbEmas = cs.getPropertyValue("--konst-emas").trim() || rgbEmas;
      rgbCincin = cs.getPropertyValue("--konst-cincin").trim() || rgbUtama;
    };

    const segarkanBatas = () => {
      const r = kanvas.getBoundingClientRect();
      rectKiri = r.left + window.scrollX;
      rectAtas = r.top + window.scrollY;
      return r;
    };

    const ukur = () => {
      const r = segarkanBatas();
      lebar = r.width;
      tinggi = r.height;
      kanvas.width = Math.max(1, Math.floor(lebar * dpr));
      kanvas.height = Math.max(1, Math.floor(tinggi * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const n = Math.round(Math.min(40, Math.max(20, (lebar * tinggi) / 28000)));
      titik = Array.from({ length: n }, (_, idx) => ({
        x: Math.random() * lebar,
        y: Math.random() * tinggi,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 1,
        emas: idx % 4 === 0,
      }));
    };

    const gambarBlueprintWstf = (t) => {
      const kecil = lebar < 760;
      const cx = (kecil ? lebar * 0.78 : lebar * 0.77) + kursor.px * 14;
      const cy = (kecil ? tinggi * 0.25 : tinggi * 0.41) + kursor.py * 10;
      const R = Math.min(lebar, tinggi) * (kecil ? 0.33 : 0.37);
      if (R < 40) return;

      ctx.save();
      ctx.translate(cx, cy);

      // 1. Cincin orbit luar
      ctx.save();
      ctx.rotate(t * 0.07);
      ctx.strokeStyle = `rgba(${rgbCincin}, 0.14)`;
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI * 2) / 12;
        const c = Math.cos(a);
        const s = Math.sin(a);
        ctx.moveTo(c * (R * 1.26), s * (R * 1.26));
        ctx.lineTo(c * (R * 1.26 + 8), s * (R * 1.26 + 8));
      }
      ctx.strokeStyle = `rgba(${rgbEmas}, 0.2)`;
      ctx.stroke();
      ctx.restore();

      // 2. Roda gigi 8-gigi khas WSTF
      ctx.save();
      ctx.rotate(-t * 0.11);
      const gigi = 8;
      const rDalam = R * 0.76;
      const rLuar = R * 0.98;
      const langkahSudut = (Math.PI * 2) / gigi;
      ctx.beginPath();
      for (let i = 0; i < gigi; i++) {
        const a0 = i * langkahSudut;
        const a1 = a0 + langkahSudut * 0.18;
        const a2 = a0 + langkahSudut * 0.24;
        const a3 = a0 + langkahSudut * 0.56;
        const a4 = a0 + langkahSudut * 0.62;
        const a5 = a0 + langkahSudut;
        if (i === 0) ctx.moveTo(Math.cos(a0) * rDalam, Math.sin(a0) * rDalam);
        ctx.lineTo(Math.cos(a1) * rDalam, Math.sin(a1) * rDalam);
        ctx.lineTo(Math.cos(a2) * rLuar, Math.sin(a2) * rLuar);
        ctx.lineTo(Math.cos(a3) * rLuar, Math.sin(a3) * rLuar);
        ctx.lineTo(Math.cos(a4) * rDalam, Math.sin(a4) * rDalam);
        ctx.lineTo(Math.cos(a5) * rDalam, Math.sin(a5) * rDalam);
      }
      ctx.closePath();
      for (let i = 0; i <= 8; i++) {
        const a = (i * Math.PI * 2) / 8 + Math.PI / 8;
        const px = Math.cos(a) * (R * 0.66);
        const py = Math.sin(a) * (R * 0.66);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = `rgba(${rgbCincin}, 0.2)`;
      ctx.lineWidth = 1.35;
      ctx.stroke();
      ctx.restore();

      // 3. Aperture heksagonal di pusat
      ctx.save();
      ctx.rotate(t * 0.16);
      const rHex = R * 0.36;
      const rBilah = R * 0.63;
      ctx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const a = (i * Math.PI * 2) / 6;
        const px = Math.cos(a) * rHex;
        const py = Math.sin(a) * rHex;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = 0; i < 6; i++) {
        const a1 = (i * Math.PI * 2) / 6;
        const a2 = a1 + Math.PI / 3 + 0.38;
        ctx.moveTo(Math.cos(a1) * rHex, Math.sin(a1) * rHex);
        ctx.lineTo(Math.cos(a2) * rBilah, Math.sin(a2) * rBilah);
      }
      ctx.strokeStyle = `rgba(${rgbEmas}, 0.22)`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    };

    const gambar = (t) => {
      ctx.clearRect(0, 0, lebar, tinggi);
      gambarBlueprintWstf(t);

      const batas = 135;
      const batas2 = batas * batas;

      // Batch garis konstelasi ke dalam satu stroke call agar sangat ringan di GPU/CPU
      ctx.beginPath();
      for (let i = 0; i < titik.length; i++) {
        const a = titik[i];
        for (let j = i + 1; j < titik.length; j++) {
          const b = titik[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (dx * dx + dy * dy < batas2) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
      }
      ctx.strokeStyle = `rgba(${rgbUtama}, 0.13)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (kursor.aktif) {
        ctx.beginPath();
        for (let i = 0; i < titik.length; i++) {
          const a = titik[i];
          const dx = a.x - kursor.x;
          const dy = a.y - kursor.y;
          if (dx * dx + dy * dy < 22500) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(kursor.x, kursor.y);
          }
        }
        ctx.strokeStyle = `rgba(${rgbEmas}, 0.2)`;
        ctx.stroke();
      }

      // Batch titik berdasarkan warna (hanya 2 fill call per frame)
      ctx.beginPath();
      for (const p of titik) {
        if (!p.emas) {
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = `rgba(${rgbUtama}, 0.62)`;
      ctx.fill();

      ctx.beginPath();
      for (const p of titik) {
        if (p.emas) {
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = `rgba(${rgbEmas}, 0.75)`;
      ctx.fill();
    };

    const langkah = () => {
      if (terlihat && !sedangGulir) {
        waktu += 0.016;
        kursor.px += (kursor.tx - kursor.px) * 0.06;
        kursor.py += (kursor.ty - kursor.py) * 0.06;

        for (const p of titik) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) { p.x = 0; p.vx *= -1; }
          else if (p.x > lebar) { p.x = lebar; p.vx *= -1; }
          if (p.y < 0) { p.y = 0; p.vy *= -1; }
          else if (p.y > tinggi) { p.y = tinggi; p.vy *= -1; }
        }
        gambar(waktu);
      }
      bingkai = requestAnimationFrame(langkah);
    };

    const induk = kanvas.parentElement;
    const gerakKursor = (e) => {
      if (sedangGulir) return;
      const x = e.pageX - rectKiri;
      const y = e.pageY - rectAtas;
      if (x >= 0 && x <= lebar && y >= 0 && y <= tinggi) {
        kursor.x = x;
        kursor.y = y;
        kursor.tx = (x / Math.max(1, lebar) - 0.5) * 2;
        kursor.ty = (y / Math.max(1, tinggi) - 0.5) * 2;
        kursor.aktif = true;
      }
    };
    const keluarKursor = () => {
      kursor.aktif = false;
      kursor.tx = 0;
      kursor.ty = 0;
    };
    const saatGulir = () => {
      sedangGulir = true;
      clearTimeout(timerGulir);
      timerGulir = window.setTimeout(() => { sedangGulir = false; }, 90);
    };

    bacaWarna();
    ukur();
    gambar(0);

    if (!diam && induk) {
      induk.addEventListener("pointermove", gerakKursor, { passive: true });
      induk.addEventListener("pointerleave", keluarKursor, { passive: true });
      window.addEventListener("scroll", saatGulir, { passive: true });
    }

    const mo = new MutationObserver(() => { bacaWarna(); gambar(waktu); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });

    if (!diam) bingkai = requestAnimationFrame(langkah);

    const io = new IntersectionObserver(([e]) => { terlihat = e.isIntersecting; });
    io.observe(kanvas);

    const ro = new ResizeObserver(() => { ukur(); gambar(waktu); });
    ro.observe(kanvas);

    return () => {
      cancelAnimationFrame(bingkai);
      clearTimeout(timerGulir);
      induk?.removeEventListener("pointermove", gerakKursor);
      induk?.removeEventListener("pointerleave", keluarKursor);
      window.removeEventListener("scroll", saatGulir);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="konstelasi" aria-hidden="true" />;
}
