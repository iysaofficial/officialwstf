import { useEffect } from "react";
import { KepalaHalaman, Kosong } from "../components/Halaman.jsx";
import { pasangGaleri, SERI } from "../lib/pendaftaran.js";

/** Galeri = embed/dokumentasi.js dasbor; isi di dalam wadah tampil bila belum ada foto. */
export default function Gallery() {
  useEffect(() => { pasangGaleri(); }, []);
  return (
    <main>
      <KepalaHalaman label="Gallery" judul="Photo Gallery">Photos from WSTF, uploaded by the IYSA publication team.</KepalaHalaman>
      <section className="seksi">
        <div className="wadah">
          <div data-iysa-dokumentasi={SERI.toLowerCase()} data-iysa-bahasa="en" data-iysa-warna="#3B6294">
            <Kosong judul="No photos yet">Photos will be published after the event.</Kosong>
          </div>
        </div>
      </section>
    </main>
  );
}
