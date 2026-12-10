/**
 * WSTF ← dasbor IYSA (API publik), standar situs resmi event invensi IYSA.
 *
 * - Buka/tutup pendaftaran = TOGEL di dasbor (detail edisi → Pendaftaran
 *   Terbuka), bukan kode situs ini.
 * - Guidebook tampil hanya bila panitia sudah MENERBITKANNYA dari dasbor;
 *   tombolnya membuka modal panduan IYSA (embed/panduan.js di index.html).
 * - Formulir pendaftaran = `daftar.js` dasbor (halaman /homeregist).
 * - Edisi yang dibaca = edisi yang di-pin di dasbor (IT → APIs). Selama seri
 *   WSTF belum ada / belum di-pin, situs tampil sebagai pra-peluncuran
 *   ("Coming Soon") dengan logo IYSA.
 */
import { useEffect, useState } from "react";

export const SERI = "WSTF";
export const API = "https://api-dashboard.iysa.or.id";
/** Logo cadangan selama edisi WSTF belum punya logo di dasbor. */
export const LOGO_IYSA = `${API}/media/coreapps/lembaga/iysa-horizontal-20261115.png`;
/** Logo tuan rumah = master mitra "Universitas Pancasila" di dasbor (Kemitraan › Master Data). */
export const LOGO_TUAN_RUMAH = `${API}/api/public/v1/logo/master-mitra/a5476d03-9dee-428d-9480-4bc7dc0d4ffb`;

/** `buka` | `belum` | `tutup` | `tak_diketahui` — togel yang memutuskan, tanggal hanya menjelaskan. */
export function keadaanPendaftaran(id) {
  if (!id) return "tak_diketahui";
  if (id.pendaftaran_dibuka) return "buka";
  const hariIni = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
  if (id.pendaftaran_tutup && hariIni > id.pendaftaran_tutup) return "tutup";
  if (id.pendaftaran_buka && hariIni < id.pendaftaran_buka) return "belum";
  return "tutup";
}

let simpanan = null;
function ambilData() {
  if (!simpanan) {
    simpanan = fetch(`${API}/api/public/v1/${SERI}?sections=identitas,guidebook,pendaftaran,jadwal_kegiatan`, {
      headers: { Accept: "application/json" },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        const seksi = {};
        for (const s of j?.data?.sections ?? []) seksi[s.key] = s.isi;
        const gb = seksi.guidebook;
        return {
          identitas: seksi.identitas ?? null,
          guidebook: gb?.url ? { url: gb.url, terbit: gb.terbit ?? null } : null,
          kategori: seksi.pendaftaran?.kategori ?? [],
          jadwal: seksi.jadwal_kegiatan ?? [],
        };
      })
      .catch(() => ({ identitas: null, guidebook: null, kategori: [], jadwal: [] }));
  }
  return simpanan;
}

/** { memuat, identitas, keadaan, guidebook, kategori, jadwal, logo } */
export function usePendaftaran() {
  const [hasil, setHasil] = useState({
    memuat: true, identitas: null, keadaan: "tak_diketahui", guidebook: null, kategori: [], jadwal: [], logo: LOGO_IYSA,
  });
  useEffect(() => {
    let hidup = true;
    ambilData().then((d) => {
      if (!hidup) return;
      const id = d.identitas;
      setHasil({
        memuat: false,
        ...d,
        keadaan: keadaanPendaftaran(id),
        // Logo edisi → logo lembaga edisi → logo IYSA.
        logo: id?.logo || id?.lembaga?.logo || LOGO_IYSA,
      });
    });
    return () => { hidup = false; };
  }, []);
  return hasil;
}

export function formatTanggal(iso) {
  if (!iso) return "";
  const d = new Date(`${iso.slice(0, 10)}T00:00:00+07:00`);
  return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });
}

/** Muat daftar.js sekali, lalu pasang formulir ke setiap `[data-iysa-daftar]`. */
export function pasangFormulir() {
  const pasang = () => window.IysaDaftar?.pasang?.();
  if (document.querySelector("script[data-iysa-daftar-loader]")) { pasang(); return; }
  const s = document.createElement("script");
  s.src = `${API}/embed/daftar.js`;
  s.defer = true;
  s.setAttribute("data-iysa-daftar-loader", "");
  s.onload = pasang;
  document.body.appendChild(s);
}
