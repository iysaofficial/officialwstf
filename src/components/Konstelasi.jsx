import { useEffect, useRef } from "react";

/** Pola konstelasi/molekul tipis di latar hero. Diam bila prefers-reduced-motion. */
export default function Konstelasi() {
  const ref = useRef(null);
  useEffect(() => {
    const kanvas = ref.current;
    const ctx = kanvas.getContext("2d");
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let titik = [], lebar = 0, tinggi = 0, bingkai = 0, terlihat = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const ukur = () => {
      const r = kanvas.getBoundingClientRect();
      lebar = r.width; tinggi = r.height;
      kanvas.width = lebar * dpr; kanvas.height = tinggi * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (lebar * tinggi) / 16000));
      titik = Array.from({ length: n }, () => ({
        x: Math.random() * lebar, y: Math.random() * tinggi,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.8,
      }));
    };
    // warna dari CSS (--konst-garis "r,g,b", --konst-titik), jadi ikut mode terang/gelap
    let garis = "214,200,240", warnaTitik = "rgba(228,255,59,0.75)";
    const bacaWarna = () => {
      const cs = getComputedStyle(kanvas);
      garis = cs.getPropertyValue("--konst-garis").trim() || garis;
      warnaTitik = cs.getPropertyValue("--konst-titik").trim() || warnaTitik;
    };
    const gambar = () => {
      ctx.clearRect(0, 0, lebar, tinggi);
      for (let i = 0; i < titik.length; i++) {
        const a = titik[i];
        for (let j = i + 1; j < titik.length; j++) {
          const b = titik[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            ctx.strokeStyle = `rgba(${garis},${0.22 * (1 - d / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of titik) {
        ctx.fillStyle = warnaTitik;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
    };
    const langkah = () => {
      if (terlihat) {
        for (const p of titik) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > lebar) p.vx *= -1;
          if (p.y < 0 || p.y > tinggi) p.vy *= -1;
        }
        gambar();
      }
      bingkai = requestAnimationFrame(langkah);
    };

    bacaWarna(); ukur(); gambar();
    const mo = new MutationObserver(() => { bacaWarna(); gambar(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
    if (!diam) bingkai = requestAnimationFrame(langkah);
    const io = new IntersectionObserver(([e]) => { terlihat = e.isIntersecting; });
    io.observe(kanvas);
    const ro = new ResizeObserver(() => { ukur(); gambar(); });
    ro.observe(kanvas);
    return () => { cancelAnimationFrame(bingkai); io.disconnect(); ro.disconnect(); mo.disconnect(); };
  }, []);
  return <canvas ref={ref} className="konstelasi" aria-hidden="true" />;
}
