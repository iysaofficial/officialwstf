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
    const MONAS = [1070, 1290];
    // gedung jauh di belakang Monas dibuat rendah supaya tugunya bersih di langit
    const jauh = deretGedung(7, T, 60, 165).map((g) => (g.x + g.w > 1120 && g.x < 1240 ? { ...g, h: Math.min(g.h, 70), y: T - Math.min(g.h, 70) } : g));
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
          <stop offset="0" style={{ stopColor: "var(--kota-jauh-1, #4d2324)" }} />
          <stop offset="1" style={{ stopColor: "var(--kota-jauh-2, #311516)" }} />
        </linearGradient>
        <linearGradient id="kota-dekat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--kota-dekat-1, #240f10)" }} />
          <stop offset="1" style={{ stopColor: "var(--kota-dekat-2, #150809)" }} />
        </linearGradient>
        <radialGradient id="kota-cahaya" cx="0.55" cy="1" r="0.75">
          <stop offset="0" style={{ stopColor: "var(--kota-pendar, rgba(196,81,75,.42))" }} />
          <stop offset="1" style={{ stopColor: "var(--kota-pendar-nol, rgba(196,81,75,0))" }} />
        </radialGradient>
        <linearGradient id="monas-badan" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--monas-1, #f7ebe6)" }} />
          <stop offset=".55" style={{ stopColor: "var(--monas-2, #e5aba7)" }} />
          <stop offset="1" style={{ stopColor: "var(--monas-3, #b85652)" }} />
        </linearGradient>
        <linearGradient id="monas-sorot" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgba(247,235,230,.22)" />
          <stop offset="1" stopColor="rgba(247,235,230,0)" />
        </linearGradient>
        <linearGradient id="monas-api" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7cc" />
          <stop offset=".5" stopColor="#f4be37" />
          <stop offset="1" stopColor="#d18f10" />
        </linearGradient>
        <radialGradient id="monas-pendar">
          <stop offset="0" stopColor="rgba(244,190,55,.55)" />
          <stop offset="1" stopColor="rgba(244,190,55,0)" />
        </radialGradient>
      </defs>

      {/* pendar cahaya kota di kaki langit */}
      <rect x="0" y="0" width={L} height={T} fill="url(#kota-cahaya)" />

      <g fill="url(#kota-jauh)" opacity=".75">{jauh.map((g, i) => <Gedung key={i} g={g} />)}</g>

      {/* Monas (Tugu Monumen Nasional), diterangi lampu sorot seperti di malam hari:
          pelataran bertangga, cawan yang melebar ke atas, tugu meruncing,
          pelataran puncak, dan lidah api emas. */}
      <g className="monas">
        <path className="monas__sorot" d="M1150 300 L1168 60 L1192 60 L1210 300 Z" fill="url(#monas-sorot)" />
        <circle cx="1180" cy="22" r="19" fill="url(#monas-pendar)" className="monas__pendar" />
        <g fill="url(#monas-badan)">
          <rect x="1086" y="292" width="188" height="8" />
          <rect x="1098" y="285" width="164" height="8" />
          <path d="M1120 285 L1104 258 H1256 L1240 285 Z" />
          <rect x="1098" y="253" width="164" height="6" rx="1" />
          <path d="M1168 253 L1174.5 56 H1185.5 L1192 253 Z" />
          <path d="M1174 56 L1164 47 H1196 L1186 56 Z" />
          <rect x="1162" y="43" width="36" height="5" rx="1" />
          <path d="M1175 43 L1176.5 36 H1183.5 L1185 43 Z" />
        </g>
        {/* garis bayangan di sisi kanan tugu dan cawan: kesan bersudut */}
        <path d="M1180 253 L1180 56 L1185.5 56 L1192 253 Z" fill="#1a0d0e" opacity=".28" />
        <path d="M1180 285 L1180 258 H1256 L1240 285 Z" fill="#1a0d0e" opacity=".22" />
        <path className="monas__api" d="M1180 4 C1186 11 1192 18 1190 26 C1189 31 1186 35 1180 36 C1174 35 1171 31 1170 26 C1168 18 1174 11 1180 4 Z" fill="url(#monas-api)" />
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
