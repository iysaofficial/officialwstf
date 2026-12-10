import { useEffect } from "react";
import { KepalaHalaman, Kosong } from "../components/Halaman.jsx";
import { usePendaftaran, pasangFormulir, formatTanggal, SERI } from "../lib/pendaftaran.js";

/** Formulir = embed/daftar.js dasbor; dipasang hanya saat togel Pendaftaran Terbuka menyala. */
export default function Registration() {
  const { memuat, keadaan, identitas } = usePendaftaran();
  const buka = keadaan === "buka";
  useEffect(() => { if (buka) pasangFormulir(); }, [buka]);
  const tahun = identitas?.tahun ?? "2027";
  return (
    <main>
      <KepalaHalaman label="Registration" judul={`Register for ${SERI} ${tahun}`} />
      <section className="seksi">
        <div className="wadah wadah--sempit">
          {memuat ? null : buka ? (
            <div data-iysa-daftar={SERI.toLowerCase()} data-iysa-bahasa="en" />
          ) : (
            <Kosong judul={keadaan === "tutup" ? "Registration is closed" : "Registration is not open yet"}>
              {keadaan === "belum" && identitas?.pendaftaran_buka
                ? `Registration opens on ${formatTanggal(identitas.pendaftaran_buka)}.`
                : "Follow IYSA on Instagram to hear when registration opens."}
            </Kosong>
          )}
        </div>
      </section>
    </main>
  );
}
