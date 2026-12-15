import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { KepalaHalaman, Kosong } from "../components/Halaman.jsx";
import { ambilEdisi, ambilBerkasKurasi } from "../lib/pendaftaran.js";

/** Kurasi = berkas kurasi edisi di dasbor (hanya slot yang boleh disiarkan). */
export function Curation() {
  const [edisi, setEdisi] = useState(null);
  useEffect(() => { ambilEdisi().then(setEdisi); }, []);
  return (
    <main>
      <KepalaHalaman label="Curation" judul="Curation documents">
        Documents submitted for the national curation of talent competitions, per edition.
      </KepalaHalaman>
      <section className="seksi">
        <div className="wadah">
          {edisi === null ? null : !edisi.length ? (
            <Kosong judul="No curation documents yet">Documents for WSTF 2027 will be published here once the edition has been curated.</Kosong>
          ) : (
            <ul className="daftar-dok">
              {edisi.map((e, i) => (
                <li key={e.tahun} className="kaca" data-muncul="naik" style={{ "--urutan": i }}>
                  <div><h3>Curation {e.tahun}</h3><p>{e.nama}</p></div>
                  <Link to={`/curation/${e.tahun}`} className="tautan-panah">View documents <ArrowRight size={16} /></Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}

export function CurationYear() {
  const { year } = useParams();
  const [butir, setButir] = useState(null);
  useEffect(() => { ambilBerkasKurasi(year).then(setButir); }, [year]);
  return (
    <main>
      <KepalaHalaman label="Curation" judul={`Curation ${year}`} />
      <section className="seksi">
        <div className="wadah">
          {butir === null ? null : !butir.length ? (
            <Kosong judul="Nothing published for this year">The committee has not published curation documents for {year}.</Kosong>
          ) : (
            <ol className="kurasi">
              {butir.map((b, i) => (
                <li key={b.nomor ?? i} className="kurasi__butir kaca" data-muncul="naik" style={{ "--urutan": i }}>
                  <h3><span>{String(b.nomor ?? i + 1).padStart(2, "0")}</span>{b.butir}</h3>
                  <ul>
                    {(b.berkas ?? []).filter((f) => f.url).map((f) => (
                      <li key={f.url}><a href={f.url} target="_blank" rel="noreferrer">{f.nama}<ArrowUpRight size={14} /></a></li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </main>
  );
}
