import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Plus } from "lucide-react";
import { usePendaftaran, formatTanggal, SERI, LOGO_IYSA, LOGO_TUAN_RUMAH } from "../lib/pendaftaran.js";
import Konstelasi from "./Konstelasi.jsx";
import KotaJakarta from "./KotaJakarta.jsx";

export function Hero() {
  const { identitas, keadaan, guidebook } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  const tanggal = identitas?.mulai
    ? `${formatTanggal(identitas.mulai)}${identitas.selesai && identitas.selesai !== identitas.mulai ? ` – ${formatTanggal(identitas.selesai)}` : ""}`
    : "To be announced";
  const status = {
    buka: identitas?.pendaftaran_tutup ? `Open until ${formatTanggal(identitas.pendaftaran_tutup)}` : "Open",
    belum: identitas?.pendaftaran_buka ? `Opens ${formatTanggal(identitas.pendaftaran_buka)}` : "Not open yet",
    tutup: "Closed",
    tak_diketahui: "Not open yet",
  }[keadaan];

  return (
    <section className="hero" id="home">
      <div className="hero__aurora" aria-hidden="true">
        <span className="hero__kisi" />
      </div>
      <Konstelasi />
      <KotaJakarta />
      <div className="wadah hero__isi">
        <p className="hero__lokasi">Jakarta, Indonesia · {tahun}</p>
        <h1>World Science &amp; Technology Fair</h1>
        <p className="hero__lead">
          An international fair where students present research and inventions in science and technology to a
          panel of judges, hosted at Universitas Pancasila.
        </p>

        <div className="hero__aksi">
          {keadaan === "buka" ? (
            <Link to="/homeregist" className="tombol tombol--terang">Register Now <ArrowRight size={18} /></Link>
          ) : (
            <span className="tombol tombol--terang is-mati" aria-disabled="true">
              {keadaan === "tutup" ? "Registration Closed" : `Coming Soon ${tahun}`}
            </span>
          )}
          {guidebook && (
            <a href={guidebook.url} data-iysa-panduan={SERI} target="_blank" rel="noreferrer" className="tombol tombol--kaca kaca">
              <BookOpen size={18} /> Guidebook &amp; T&amp;C
            </a>
          )}
        </div>

        <dl className="fakta kaca">
          <div><dt>Venue</dt><dd>Universitas Pancasila, South Jakarta</dd></div>
          <div><dt>Dates</dt><dd>{tanggal}</dd></div>
          <div><dt>Registration</dt><dd>{status}</dd></div>
        </dl>
      </div>
    </section>
  );
}

export function Tentang() {
  return (
    <section className="seksi" id="about">
      <div className="wadah dua">
        <div data-muncul="kiri">
          <p className="label">About</p>
          <h2>A fair for young scientists, judged by researchers</h2>
        </div>
        <div className="prosa" data-muncul="kanan">
          <p>
            The World Science &amp; Technology Fair (WSTF) gives students a place to show what they have built and
            tested — a research question, a working prototype, a field study — and to defend it in front of
            academics and practitioners.
          </p>
          <p>
            The first edition is held at Universitas Pancasila in Jakarta. Categories, fees, eligibility and the
            schedule are published in the official guidebook; this page updates as soon as they are released.
          </p>
          <Link to="/about" className="tautan-panah">More about WSTF <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

/** Plat kaca yang miring ke arah kursor; pantulan cahaya mengikuti posisi kursor. Hanya untuk mouse/trackpad. */
function PlatSentuh({ nama, logo, urutan = 0 }) {
  const gerak = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
  };
  const lepas = (e) => { for (const v of ["--rx", "--ry"]) e.currentTarget.style.setProperty(v, "0deg"); };
  return (
    <figure
      className="penyelenggara__plat kaca"
      data-muncul="skala"
      style={{ "--urutan": urutan }}
      onPointerMove={gerak}
      onPointerLeave={lepas}
    >
      <span className="penyelenggara__bingkai">
        <img src={logo} alt={nama} loading="lazy" />
      </span>
      <figcaption>{nama}</figcaption>
    </figure>
  );
}

export function Penyelenggara() {
  const daftar = [
    { nama: "Indonesian Young Scientist Association", logo: LOGO_IYSA },
    { nama: "Universitas Pancasila", logo: LOGO_TUAN_RUMAH },
  ];
  return (
    <section className="seksi seksi--latar" id="organized-by">
      <div className="wadah">
        <p className="label" data-muncul="naik">Organized by</p>
        <div className="penyelenggara">
          {daftar.map((o, i) => <PlatSentuh key={o.nama} {...o} urutan={i} />)}
        </div>
      </div>
    </section>
  );
}

/** Ikon kategori = event_categories.icon (nama Lucide); set ikon lengkap dimuat terpisah, hanya bila dipakai. */
function IkonKategori({ nama }) {
  const [K, setK] = useState(null);
  useEffect(() => {
    if (!nama) return;
    let hidup = true;
    import("lucide-react").then((m) => { const c = m.icons?.[nama] ?? m[nama]; if (hidup && c) setK(() => c); });
    return () => { hidup = false; };
  }, [nama]);
  return K ? <K size={20} strokeWidth={1.75} /> : null;
}

export function Kategori() {
  const { kategori } = usePendaftaran();
  return (
    <section className="seksi" id="categories">
      <div className="wadah">
        <div className="kepala-seksi" data-muncul="naik">
          <p className="label">Categories</p>
          <h2>Competition categories</h2>
        </div>
        {kategori.length ? (
          <ol className="kategori">
            {kategori.map((k, i) => (
              <li key={k.id ?? k.nama} className="kaca" data-muncul="naik" style={{ "--urutan": i }}>
                <span className="kategori__no">{String(i + 1).padStart(2, "0")}</span>
                <span className="kategori__ikon"><IkonKategori nama={k.ikon} /></span>
                <div>
                  <h3>{k.nama}</h3>
                  {k.deskripsi && <p>{k.deskripsi}</p>}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="catatan catatan--panel kaca" data-muncul="naik">
            The official categories will be announced together with the guidebook.
          </p>
        )}
      </div>
    </section>
  );
}

export function Jadwal() {
  const { jadwal, identitas } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  return (
    <section className="seksi seksi--latar" id="schedule">
      <div className="wadah">
        <div className="kepala-seksi" data-muncul="naik">
          <p className="label">Schedule</p>
          <h2>Timeline {tahun}</h2>
        </div>
        {jadwal.length ? (
          <div className="tabel kaca" data-muncul="naik">
            <table>
              <thead><tr><th>Date</th><th>Activity</th><th>Location</th></tr></thead>
              <tbody>
                {jadwal.map((j, i) => (
                  <tr key={`${j.milestone}-${i}`}>
                    <td>{j.tanggal ? formatTanggal(j.tanggal, { day: "numeric", month: "short", year: "numeric" }) : "TBA"}</td>
                    <td>{j.milestone}</td>
                    <td>{j.lokasi || <span className="sr-hp">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="catatan catatan--panel kaca" data-muncul="naik">
            Dates will be published once the schedule is confirmed.
          </p>
        )}
      </div>
    </section>
  );
}

const FAQ = [
  ["What is WSTF?", "The World Science & Technology Fair is an international science and technology competition where students present research projects and inventions to a panel of judges."],
  ["Who organises it?", "WSTF is organised by the Indonesian Young Scientist Association (IYSA) together with Universitas Pancasila, Jakarta."],
  ["Where and when does it take place?", "At Universitas Pancasila, South Jakarta, Indonesia, in 2027. Exact dates are listed in the schedule once confirmed."],
  ["How do I register?", "Registration is done on this website. The Register button becomes active when registration opens; the form records your team, members, supervisor and invoice directly."],
  ["Where can I read the rules?", "The guidebook and the terms & conditions are published on this site. Until then, follow IYSA on Instagram for announcements."],
];

export function Tanya() {
  return (
    <section className="seksi" id="faq">
      <div className="wadah dua">
        <div className="faq__kepala" data-muncul="kiri">
          <p className="label">FAQ</p>
          <h2>Frequently asked questions</h2>
          <p className="catatan">Something else? Email <a href="mailto:wstfofficial@gmail.com">wstfofficial@gmail.com</a>.</p>
        </div>
        <div className="faq">
          {FAQ.map(([q, a], i) => (
            <details key={q} className="kaca" data-muncul="naik" style={{ "--urutan": i }}>
              <summary>
                <span>{q}</span>
                <span className="faq__ikon" aria-hidden="true"><Plus size={17} /></span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
