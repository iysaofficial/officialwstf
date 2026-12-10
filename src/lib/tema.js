import { useEffect, useState } from "react";

/** Mode terang/gelap. Pilihan pengunjung disimpan; tanpa pilihan mengikuti sistem. */
const KUNCI = "wstf-tema";
const sistem = () => (window.matchMedia("(prefers-color-scheme: dark)").matches ? "gelap" : "terang");
const tersimpan = () => { try { return localStorage.getItem(KUNCI); } catch { return null; } };

export function useTema() {
  const [tema, setTema] = useState(() => document.documentElement.dataset.tema || tersimpan() || sistem());
  useEffect(() => { document.documentElement.dataset.tema = tema; }, [tema]);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const ubah = () => { if (!tersimpan()) setTema(sistem()); };
    mq.addEventListener("change", ubah);
    return () => mq.removeEventListener("change", ubah);
  }, []);
  const ganti = () => setTema((t) => {
    const baru = t === "gelap" ? "terang" : "gelap";
    try { localStorage.setItem(KUNCI, baru); } catch { /* mode privat */ }
    return baru;
  });
  return [tema, ganti];
}
