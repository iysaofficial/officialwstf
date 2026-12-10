import { useEffect } from "react";
import { Link } from "react-router-dom";
import { usePendaftaran, pasangFormulir, formatTanggal, SERI } from "../lib/pendaftaran.js";

/**
 * Formulir pendaftaran = embed/daftar.js dasbor. Dipasang hanya saat togel
 * Pendaftaran Terbuka di dasbor menyala.
 */
export default function Registration() {
  const { memuat, keadaan, identitas } = usePendaftaran();
  const buka = keadaan === "buka";
  useEffect(() => { if (buka) pasangFormulir(); }, [buka]);
  const tahun = identitas?.tahun ?? "2027";

  return (
    <main className="seksi halaman">
      <div className="wadah wadah--sempit">
        <header className="kepala">
          <span className="label">Registration</span>
          <h1>{SERI} {tahun} Registration</h1>
        </header>
        {memuat ? (
          <p className="tengah">Loading…</p>
        ) : buka ? (
          <div data-iysa-daftar={SERI.toLowerCase()} data-iysa-bahasa="en" />
        ) : (
          <div className="kartu kartu--tengah">
            <h3>{keadaan === "tutup" ? "Registration is closed." : "Registration is not open yet."}</h3>
            <p>
              {keadaan === "belum" && identitas?.pendaftaran_buka
                ? `Registration opens on ${formatTanggal(identitas.pendaftaran_buka)}.`
                : "Leave your email and we’ll notify you when registration opens."}
            </p>
            <a href="/#notify" className="tombol tombol--utama">Get Notified</a>
          </div>
        )}
      </div>
    </main>
  );
}
