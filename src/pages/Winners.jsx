import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { KepalaHalaman, Kosong } from "../components/Halaman.jsx";
import { usePendaftaran } from "../lib/pendaftaran.js";

const MODA = { online: "Online", offline: "Offline" };

/** Daftar pemenang = tab List of Winners di detail edisi dasbor. */
export default function Winners() {
  const { pemenang, memuat } = usePendaftaran();
  const tahunList = pemenang.map((e) => e.year).filter(Boolean);
  const [pilih, setPilih] = useState(null);
  const tahun = pilih ?? tahunList[0];
  const edisi = pemenang.find((e) => e.year === tahun);
  const dok = (edisi?.documents ?? []).filter((d) => d.published !== false);

  return (
    <main>
      <KepalaHalaman label="Results" judul="List of Winners">
        Official winner lists and award decrees, published by the committee after each awarding ceremony.
      </KepalaHalaman>
      <section className="seksi">
        <div className="wadah">
          {memuat ? null : !tahunList.length ? (
            <Kosong judul="No results yet">Winners of WSTF 2027 will be listed here after the awarding ceremony.</Kosong>
          ) : (
            <>
              {tahunList.length > 1 && (
                <div className="pilih-tahun" role="tablist">
                  {tahunList.map((t) => (
                    <button key={t} role="tab" aria-selected={t === tahun} className={t === tahun ? "is-kini" : ""} onClick={() => setPilih(t)}>{t}</button>
                  ))}
                </div>
              )}
              <ul className="daftar-dok">
                {dok.map((d, i) => (
                  <li key={d.id} className="kaca" data-muncul="naik" style={{ "--urutan": i }}>
                    <div>
                      <h3>{d.title}</h3>
                      <p>{[MODA[d.mode], d.level, d.category].filter(Boolean).join(" · ")}</p>
                    </div>
                    <a href={d.url} target="_blank" rel="noreferrer" className="tautan-panah">Open <ArrowUpRight size={16} /></a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
