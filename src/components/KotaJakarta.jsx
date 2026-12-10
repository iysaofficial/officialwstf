import { useMemo } from "react";

/**
 * Siluet kota Jakarta di dasar hero: Monas + deretan gedung tinggi, dua lapis
 * (jauh & dekat) supaya ada kedalaman. Digambar sendiri (SVG), bukan foto.
 * Beberapa jendela berkedip pelan; diam bila prefers-reduced-motion.
 */
const L = 1440, T = 300;

function acak(benih) {
  let s = benih;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function deretGedung(benih, dasar, tinggiMin, tinggiMax, lewati) {
  const r = acak(benih), hasil = [];
  for (let x = -10; x < L + 10; ) {
    const w = 26 + Math.round(r() * 46);
    if (lewati && x + w > lewati[0] && x < lewati[1]) { x = lewati[1]; continue; }
    const h = tinggiMin + Math.round(r() * (tinggiMax - tinggiMin));
    const atap = r();
    hasil.push({ x, w, h, atap, y: dasar - h });
    x += w + Math.round(r() * 6);
  }
  return hasil;
}

function Gedung({ g }) {
  const { x, w, h, y, atap } = g;
  // variasi atap: datar, bertingkat, menara antena, atap miring
  if (atap > 0.82) return <path d={`M${x} ${y + h}V${y}h${w * 0.5}l${w * 0.5} ${-14}V${y + h}Z`} />;
  if (atap > 0.62) return (
    <>
      <rect x={x} y={y} width={w} height={h} />
      <rect x={x + w * 0.2} y={y - 12} width={w * 0.6} height={12} />
      <rect x={x + w * 0.38} y={y - 22} width={w * 0.24} height={10} />
    </>
  );
  if (atap > 0.45) return (
    <>
      <rect x={x} y={y} width={w} height={h} />
      <rect x={x + w / 2 - 1} y={y - 26} width={2} height={26} />
    </>
  );
  return <rect x={x} y={y} width={w} height={h} />;
}

export default function KotaJakarta() {
  const { jauh, dekat, jendela } = useMemo(() => {
    const MONAS = [1100, 1262];
    const jauh = deretGedung(7, T, 60, 165);
    const dekat = deretGedung(29, T, 26, 112, MONAS);
    const r = acak(101), jendela = [];
    for (const g of dekat) {
      const n = Math.floor((g.w * g.h) / 900);
      for (let i = 0; i < n; i++) {
        if (r() > 0.32) continue;
        const kolom = Math.max(1, Math.floor((g.w - 8) / 8)), baris = Math.max(1, Math.floor((g.h - 10) / 12));
        jendela.push({
          x: g.x + 5 + Math.floor(r() * kolom) * 8,
          y: g.y + 8 + Math.floor(r() * baris) * 12,
          kedip: r() > 0.86, tunda: (r() * 6).toFixed(2),
        });
      }
    }
    return { jauh, dekat, jendela };
  }, []);

  return (
    <svg className="kota" viewBox={`0 0 ${L} ${T}`} preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="kota-jauh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2d57" />
          <stop offset="1" stopColor="#261d3a" />
        </linearGradient>
        <linearGradient id="kota-dekat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1426" />
          <stop offset="1" stopColor="#120d1c" />
        </linearGradient>
        <radialGradient id="kota-cahaya" cx="0.55" cy="1" r="0.75">
          <stop offset="0" stopColor="rgba(155,126,214,.45)" />
          <stop offset="1" stopColor="rgba(155,126,214,0)" />
        </radialGradient>
      </defs>

      {/* pendar cahaya kota di kaki langit */}
      <rect x="0" y="0" width={L} height={T} fill="url(#kota-cahaya)" />

      <g fill="url(#kota-jauh)" opacity=".75">{jauh.map((g, i) => <Gedung key={i} g={g} />)}</g>

      {/* Monas: pelataran, cawan lebar, tugu ramping, puncak, dan lidah api */}
      <g fill="url(#kota-dekat)">
        <rect x="1104" y="286" width="152" height="14" />
        <path d="M1112 286 L1134 266 H1226 L1248 286 Z" />
        <rect x="1138" y="260" width="84" height="7" rx="1" />
        <path d="M1173 260 L1177.5 44 H1182.5 L1187 260 Z" />
        <rect x="1170" y="37" width="20" height="7" rx="1" />
        <path d="M1180 8 C1187 17 1190 25 1187 31 C1185 36 1175 36 1173 31 C1170 25 1173 17 1180 8 Z" fill="#e4ff3b" opacity=".95" />
      </g>

      <g fill="url(#kota-dekat)">{dekat.map((g, i) => <Gedung key={i} g={g} />)}</g>

      <g className="kota__jendela">
        {jendela.map((j, i) => (
          <rect key={i} x={j.x} y={j.y} width="3" height="4" className={j.kedip ? "kedip" : ""} style={j.kedip ? { animationDelay: `${j.tunda}s` } : undefined} />
        ))}
      </g>
    </svg>
  );
}
