/**
 * WSTF ← dasbor IYSA (API publik), standar situs resmi event invensi IYSA.
 *
 * - Buka/tutup pendaftaran = TOGEL di dasbor (detail edisi → Pendaftaran
 *   Terbuka), bukan kode situs ini.
 * - Guidebook tampil hanya bila panitia sudah MENERBITKANNYA dari dasbor;
 *   tombolnya membuka modal panduan IYSA (embed/panduan.js di index.html).
 * - Formulir pendaftaran = `daftar.js` dasbor (halaman /homeregist).
 * - Pemenang, publikasi, kurasi, dan galeri juga dari dasbor.
 * - Edisi yang dibaca = edisi yang di-pin di dasbor (IT → APIs). Selama seri
 *   WSTF belum ada / belum di-pin, situs tampil "Coming Soon" dengan logo resmi WSTF.
 */
import { useEffect, useState } from "react";

export const SERI = "WSTF";
export const API = "https://api-dashboard.iysa.or.id";
const V1 = `${API}/api/public/v1`;
/** Logo resmi WSTF. */
export const LOGO_WSTF = "/logo-wstf.png";
/** Penyelenggara = Indonesian Young Scientist Association. */
export const LOGO_IYSA = `${API}/media/coreapps/lembaga/iysa-horizontal-20261115.png`;
/** Tuan rumah = master mitra "Universitas Pancasila" di dasbor (Kemitraan › Master Data). */
export const LOGO_TUAN_RUMAH = `${V1}/logo/master-mitra/a5476d03-9dee-428d-9480-4bc7dc0d4ffb`;

/** `buka` | `belum` | `tutup` | `tak_diketahui` — togel yang memutuskan, tanggal hanya menjelaskan. */
export function keadaanPendaftaran(id) {
  if (!id) return "tak_diketahui";
  if (id.pendaftaran_dibuka) return "buka";
  const hariIni = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
  if (id.pendaftaran_tutup && hariIni > id.pendaftaran_tutup) return "tutup";
  if (id.pendaftaran_buka && hariIni < id.pendaftaran_buka) return "belum";
  return "tutup";
}

async function ambilJson(url) {
  try {
    const r = await fetch(url, { headers: { Accept: "application/json" } });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

let simpanan = null;
function ambilData() {
  if (!simpanan) {
    simpanan = ambilJson(`${V1}/${SERI}?sections=identitas,guidebook,pendaftaran,jadwal_kegiatan,publikasi,list_of_winners`).then((j) => {
      const seksi = {};
      for (const s of j?.data?.sections ?? []) seksi[s.key] = s.isi;
      const gb = seksi.guidebook;
      return {
        identitas: seksi.identitas ?? null,
        guidebook: gb?.url ? { url: gb.url, terbit: gb.terbit ?? null } : null,
        kategori: seksi.pendaftaran?.kategori ?? [],
        jadwal: seksi.jadwal_kegiatan ?? [],
        publikasi: Array.isArray(seksi.publikasi) ? seksi.publikasi : [],
        pemenang: Array.isArray(seksi.list_of_winners) ? seksi.list_of_winners : [],
      };
    });
  }
  return simpanan;
}

const AWAL = { memuat: true, identitas: null, keadaan: "tak_diketahui", guidebook: null, kategori: [], jadwal: [], publikasi: [], pemenang: [], logo: LOGO_WSTF };

/** { memuat, identitas, keadaan, guidebook, kategori, jadwal, publikasi, pemenang, logo } */
export function usePendaftaran() {
  const [hasil, setHasil] = useState(AWAL);
  useEffect(() => {
    let hidup = true;
    ambilData().then((d) => {
      if (!hidup) return;
      const id = d.identitas;
      // Logo edisi di dasbor → logo resmi WSTF lokal.
      setHasil({ memuat: false, ...d, keadaan: keadaanPendaftaran(id), logo: id?.logo || LOGO_WSTF });
    });
    return () => { hidup = false; };
  }, []);
  return hasil;
}

/** Item publikasi satu jenis (pressRelease, mediaLinks, webOfficial, youtube, instagram, newsletter). */
export function itemPublikasi(publikasi, ...jenis) {
  return publikasi.filter((p) => jenis.includes(p.jenis)).flatMap((p) => (p.isi ?? []).map((x) => ({ ...x, jenis: p.jenis })));
}

/** Edisi seri di dasbor, terbaru dulu. */
export async function ambilEdisi() {
  const j = await ambilJson(`${V1}/${SERI}/edisi`);
  return j?.data?.edisi ?? [];
}

/** Berkas kurasi satu edisi, per butir (hanya slot yang boleh disiarkan). */
export async function ambilBerkasKurasi(tahun) {
  const j = await ambilJson(`${V1}/${SERI}?tahun=${encodeURIComponent(tahun)}&sections=berkas_kurasi`);
  return (j?.data?.sections ?? []).find((s) => s.key === "berkas_kurasi")?.isi ?? [];
}

export function formatTanggal(iso, opsi = { day: "numeric", month: "long", year: "numeric" }) {
  if (!iso) return "";
  const d = new Date(`${iso.slice(0, 10)}T00:00:00+07:00`);
  return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { ...opsi, timeZone: "Asia/Jakarta" });
}

/** Muat skrip embed dasbor sekali, lalu jalankan `pasang`. */
function muatEmbed(nama, pasang) {
  const tanda = `data-iysa-${nama}-loader`;
  if (document.querySelector(`script[${tanda}]`)) { pasang(); return; }
  const s = document.createElement("script");
  s.src = `${API}/embed/${nama}.js`;
  s.defer = true;
  s.setAttribute(tanda, "");
  s.onload = pasang;
  document.body.appendChild(s);
}
export const pasangFormulir = () => muatEmbed("daftar", () => window.IysaDaftar?.pasang?.());
export const pasangGaleri = () => muatEmbed("dokumentasi", () => window.IysaDokumentasi?.pasang?.());
