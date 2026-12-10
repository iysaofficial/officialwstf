import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Bell, MapPin, CalendarDays, Globe2, Lightbulb, Users, Award, FlaskConical, Cpu, Cog, Rocket,
  Megaphone, ClipboardCheck, Trophy, Building2, Map, BookOpen, Mail,
} from "lucide-react";
import { usePendaftaran, formatTanggal, SERI } from "../lib/pendaftaran.js";
import Konstelasi from "../components/Konstelasi.jsx";

const TENTANG = [
  { ikon: Globe2, judul: "A Global Stage", isi: "Young scientists from across the world present their research to an international audience and jury." },
  { ikon: Lightbulb, judul: "Science Meets Innovation", isi: "From fundamental science to applied technology, WSTF celebrates ideas that solve real problems." },
  { ikon: Users, judul: "Collaboration Across Borders", isi: "Meet peers, mentors and academics, and build networks that outlast the fair." },
  { ikon: Award, judul: "Recognition That Matters", isi: "Projects are judged by academics and practitioners, with medals and special awards for outstanding work." },
];

const KATEGORI_SEMENTARA = [
  { ikon: FlaskConical, nama: "Science" },
  { ikon: Cpu, nama: "Technology" },
  { ikon: Cog, nama: "Engineering" },
  { ikon: Rocket, nama: "Innovation" },
];

const LINIMASA_SEMENTARA = [
  { ikon: Megaphone, judul: "Official Announcement", isi: "Dates, categories and guidelines released." },
  { ikon: ClipboardCheck, judul: "Registration Open", isi: "Teams register and submit their project details." },
  { ikon: BookOpen, judul: "Submission & Judging", isi: "Projects are reviewed and judged by the expert panel." },
  { ikon: Trophy, judul: "Awarding Ceremony", isi: "Winners are celebrated at Universitas Pancasila, Jakarta." },
];

/** Ikon kategori = event_categories.icon (nama Lucide); set ikon lengkap dimuat terpisah, hanya bila dipakai. */
function IkonKategori({ nama, ...p }) {
  const [K, setK] = useState(() => FlaskConical);
  useEffect(() => {
    if (!nama) return;
    let hidup = true;
    import("lucide-react").then((m) => { const c = m.icons?.[nama] ?? m[nama]; if (hidup && c) setK(() => c); });
    return () => { hidup = false; };
  }, [nama]);
  return <K {...p} />;
}

export default function Home() {
  const { identitas, keadaan, guidebook, kategori, jadwal } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  const tanggal =
    identitas?.mulai && identitas?.selesai
      ? `${formatTanggal(identitas.mulai)} – ${formatTanggal(identitas.selesai)}`
      : `${tahun} (Dates TBA)`;
  const lencana =
    keadaan === "buka" ? `REGISTRATION OPEN • ${tahun}` : keadaan === "tutup" ? `REGISTRATION CLOSED • ${tahun}` : `COMING SOON • ${tahun}`;
  const adaKategori = kategori.length > 0;
  const adaJadwal = jadwal.length > 0;

  return (
    <main>
      {/* HERO */}
      <section className="hero" id="home">
        <Konstelasi />
        <div className="wadah hero__isi">
          <span className="lencana"><span className="lencana__denyut" aria-hidden="true" />{lencana}</span>
          <h1 className="hero__judul">
            <span className="gradien">{SERI}:</span> World Science &amp; Technology Fair
          </h1>
          <p className="hero__sub">
            An international stage for young scientists and innovators to present research, exchange ideas and
            shape the future of science and technology — hosted at Universitas Pancasila, Jakarta.
          </p>
          <div className="pil">
            <span><MapPin size={16} /> Universitas Pancasila, Jakarta, Indonesia</span>
            <span className="pil__pemisah" aria-hidden="true" />
            <span><CalendarDays size={16} /> {tanggal}</span>
          </div>
          {keadaan === "belum" && identitas?.pendaftaran_buka && (
            <p className="hero__catatan">Registration opens on {formatTanggal(identitas.pendaftaran_buka)}.</p>
          )}
          <div className="hero__aksi">
            {keadaan === "buka" ? (
              <Link to="/homeregist" className="tombol tombol--utama">Register Now <ArrowRight size={18} /></Link>
            ) : (
              <a href="#notify" className="tombol tombol--utama"><Bell size={18} /> Notify Me When Open</a>
            )}
            {guidebook ? (
              <a href={guidebook.url} data-iysa-panduan={SERI} target="_blank" rel="noreferrer" className="tombol tombol--kaca">
                <BookOpen size={18} /> Guidebook
              </a>
            ) : (
              <a href="#about" className="tombol tombol--kaca">Explore WSTF</a>
            )}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="seksi" id="about">
        <div className="wadah">
          <header className="kepala">
            <span className="label">About</span>
            <h2>Where curious minds meet the world</h2>
            <p>WSTF brings together students, educators and researchers to showcase science and technology projects on an international stage.</p>
          </header>
          <div className="kisi kisi--4">
            {TENTANG.map(({ ikon: I, judul, isi }) => (
              <article key={judul} className="kartu">
                <span className="kartu__ikon"><I size={22} /></span>
                <h3>{judul}</h3>
                <p>{isi}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VENUE */}
      <section className="seksi seksi--abu" id="venue">
        <div className="wadah venue">
          <div className="venue__media">
            <iframe
              title="Universitas Pancasila map"
              src="https://www.google.com/maps?q=Universitas+Pancasila+Jakarta&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="venue__teks">
            <span className="label">Venue</span>
            <h2>Universitas Pancasila</h2>
            <p>
              WSTF {tahun} will take place on the campus of Universitas Pancasila in South Jakarta — one of
              Indonesia’s established private universities, with facilities ready to host exhibitions, judging
              sessions and the awarding ceremony.
            </p>
            <ul className="venue__daftar">
              <li><Building2 size={18} /> Exhibition, judging and awarding on campus</li>
              <li><Map size={18} /> Jl. Lenteng Agung Raya No. 56, Jagakarsa, South Jakarta</li>
            </ul>
            <a className="tombol tombol--garis" href="https://maps.google.com/?q=Universitas+Pancasila+Jakarta" target="_blank" rel="noreferrer">
              Open in Google Maps <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="seksi" id="categories">
        <div className="wadah">
          <header className="kepala">
            <span className="label">Categories</span>
            <h2>Fields of competition</h2>
            {!adaKategori && <span className="lencana lencana--kecil">Official Categories Will Be Announced Soon</span>}
          </header>
          <div className="kisi kisi--4">
            {adaKategori
              ? kategori.map((k) => (
                  <article key={k.id ?? k.nama} className="kartu kartu--tengah">
                    <span className="kartu__ikon"><IkonKategori nama={k.ikon} size={24} /></span>
                    <h3>{k.nama}</h3>
                    {k.deskripsi && <p>{k.deskripsi}</p>}
                  </article>
                ))
              : KATEGORI_SEMENTARA.map(({ ikon: I, nama }) => (
                  <article key={nama} className="kartu kartu--tengah kartu--redup">
                    <span className="kartu__ikon"><I size={24} /></span>
                    <h3>{nama}</h3>
                    <p>Details coming soon</p>
                  </article>
                ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="seksi seksi--abu" id="timeline">
        <div className="wadah">
          <header className="kepala">
            <span className="label">Timeline {tahun}</span>
            <h2>Key milestones</h2>
            {!adaJadwal && <p>Exact dates will be announced soon.</p>}
          </header>
          <ol className="linimasa">
            {adaJadwal
              ? jadwal.map((j, i) => (
                  <li key={`${j.milestone}-${i}`}>
                    <span className="linimasa__titik"><CalendarDays size={18} /></span>
                    <div>
                      <time>{j.tanggal ? formatTanggal(j.tanggal) : "TBA"}</time>
                      <h3>{j.milestone}</h3>
                      {j.lokasi && <p>{j.lokasi}</p>}
                    </div>
                  </li>
                ))
              : LINIMASA_SEMENTARA.map(({ ikon: I, judul, isi }) => (
                  <li key={judul}>
                    <span className="linimasa__titik"><I size={18} /></span>
                    <div>
                      <time>TBA</time>
                      <h3>{judul}</h3>
                      <p>{isi}</p>
                    </div>
                  </li>
                ))}
          </ol>
        </div>
      </section>

      <Beritahu tahun={tahun} />
    </main>
  );
}

function Beritahu({ tahun }) {
  const [surel, setSurel] = useState("");
  const kirim = (e) => {
    e.preventDefault();
    const subjek = encodeURIComponent(`Notify me — WSTF ${tahun}`);
    const isi = encodeURIComponent(`Please notify me when WSTF ${tahun} registration opens.\n\nEmail: ${surel}`);
    window.location.href = `mailto:info@iysa.or.id?subject=${subjek}&body=${isi}`;
  };
  return (
    <section className="beritahu" id="notify">
      <div className="wadah beritahu__isi">
        <div>
          <h2>Be the first to know</h2>
          <p>Leave your email and we’ll let you know when categories, dates and registration for WSTF {tahun} are announced.</p>
        </div>
        <form className="beritahu__form" onSubmit={kirim}>
          <label className="sr" htmlFor="surel">Email address</label>
          <Mail size={18} className="beritahu__ikon" aria-hidden="true" />
          <input id="surel" type="email" required placeholder="you@example.com" value={surel} onChange={(e) => setSurel(e.target.value)} />
          <button className="tombol tombol--putih" type="submit">Notify Me</button>
        </form>
      </div>
    </section>
  );
}
