import { ArrowUpRight } from "lucide-react";
import { KepalaHalaman, Kosong } from "../components/Halaman.jsx";
import { usePendaftaran, itemPublikasi } from "../lib/pendaftaran.js";

const SUMBER = { pressRelease: "Press release", mediaLinks: "Media coverage", webOfficial: "Official website", newsletter: "Newsletter", youtube: "YouTube", instagram: "Instagram" };

/** Berita = Publikasi edisi di dasbor. */
export default function News() {
  const { publikasi, memuat } = usePendaftaran();
  const item = itemPublikasi(publikasi, "pressRelease", "mediaLinks", "webOfficial", "newsletter", "youtube", "instagram");
  return (
    <main>
      <KepalaHalaman label="Media" judul="News">Press releases and media coverage of WSTF.</KepalaHalaman>
      <section className="seksi">
        <div className="wadah">
          {memuat ? null : !item.length ? (
            <Kosong judul="No news yet">Announcements and press coverage will appear here.</Kosong>
          ) : (
            <div className="berita">
              {item.map((n, i) => (
                <a key={n.id ?? n.link} href={n.link} target="_blank" rel="noreferrer" className="berita__kartu kaca" data-muncul="skala" style={{ "--urutan": i }}>
                  {n.gambar && <img src={n.gambar} alt="" loading="lazy" />}
                  <span className="berita__sumber">{SUMBER[n.jenis] ?? n.jenis}</span>
                  <h3>{n.judul}</h3>
                  <span className="tautan-panah">Read <ArrowUpRight size={14} /></span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
