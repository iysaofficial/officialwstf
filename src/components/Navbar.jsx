import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight, Sun, Moon } from "lucide-react";
import { usePendaftaran, itemPublikasi, SERI } from "../lib/pendaftaran.js";
import { useTema } from "../lib/tema.js";

/** Menu mengikuti situs WASISC: Home, About, List of Winners, Curation, Certificates, Media, Gallery. */
const MENU = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "List of Winners", to: "/winners" },
  { label: "Curation", to: "/curation" },
  { label: "Certificates", to: "/certificates" },
];

function Turun({ label, items, aktif, setAktif }) {
  const ref = useRef(null);
  const buka = aktif === label;
  useEffect(() => {
    if (!buka) return;
    const luar = (e) => { if (!ref.current?.contains(e.target)) setAktif(null); };
    const esc = (e) => { if (e.key === "Escape") setAktif(null); };
    document.addEventListener("mousedown", luar); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", luar); document.removeEventListener("keydown", esc); };
  }, [buka, setAktif]);
  return (
    <div className="turun" ref={ref} onMouseEnter={() => setAktif(label)} onMouseLeave={() => setAktif(null)}>
      <button type="button" className={`nav__tautan ${buka ? "is-aktif" : ""}`} aria-expanded={buka} onClick={() => setAktif(buka ? null : label)}>
        {label} <ChevronDown size={15} className={buka ? "putar" : ""} />
      </button>
      {buka && (
        <div className="turun__panel">
          {items.map((it) =>
            it.luar ? (
              <a key={it.label} href={it.href} target="_blank" rel="noreferrer" onClick={() => setAktif(null)}>{it.label} <ArrowUpRight size={14} /></a>
            ) : (
              <Link key={it.label} to={it.href} onClick={() => setAktif(null)}>{it.label}</Link>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [tema, gantiTema] = useTema();
  const { logo, keadaan, publikasi, identitas } = usePendaftaran();
  const [laci, setLaci] = useState(false);
  const [aktif, setAktif] = useState(null);
  const [gulir, setGulir] = useState(false);
  const [sembunyi, setSembunyi] = useState(false);
  const { pathname } = useLocation();
  const tahun = identitas?.tahun ?? "2027";

  // Turun: pil menyempit, lalu meluncur sembunyi setelah lewat hero. Naik: muncul lagi. Puncak: lebar semula.
  useEffect(() => {
    let lalu = window.scrollY, antre = false;
    const f = () => {
      antre = false;
      const y = window.scrollY, beda = y - lalu;
      setGulir(y > 24);
      if (y < 120) setSembunyi(false);
      else if (beda > 8) setSembunyi(true);
      else if (beda < -8) setSembunyi(false);
      if (Math.abs(beda) > 8 || y < 120) lalu = y;
    };
    const tiap = () => { if (!antre) { antre = true; requestAnimationFrame(f); } };
    f(); window.addEventListener("scroll", tiap, { passive: true });
    return () => window.removeEventListener("scroll", tiap);
  }, []);
  useEffect(() => { setLaci(false); setAktif(null); }, [pathname]);
  useEffect(() => { document.documentElement.classList.toggle("kunci-gulir", laci); }, [laci]);

  const rilis = itemPublikasi(publikasi, "pressRelease");
  const media = [
    { label: "News", href: "/news" },
    ...rilis.map((r) => ({ label: r.judul || `Press Release ${tahun}`, href: r.link, luar: true })),
  ];
  const galeri = [{ label: "Photo Gallery", href: "/gallery" }];

  const tombolDaftar =
    keadaan === "buka" ? (
      <Link to="/homeregist" className="tombol tombol--isi">Register Now</Link>
    ) : (
      <span className="tombol tombol--isi is-mati" aria-disabled="true">
        {keadaan === "tutup" ? "Registration Closed" : `Coming Soon ${tahun}`}
      </span>
    );

  return (
    <header className={`nav ${gulir ? "nav--gulir" : ""} ${sembunyi && !laci && !aktif ? "nav--sembunyi" : ""}`}>
      <div className="nav__pil kaca">
        <Link to="/" className="nav__merek" aria-label={`${SERI} ${tahun} — home`}>
          <img src={logo} alt={`${SERI} ${tahun}`} />
        </Link>

        <nav className="nav__menu" aria-label="Main">
          {MENU.map((m) => (
            <NavLink key={m.to} to={m.to} end={m.to === "/"} className={({ isActive }) => `nav__tautan ${isActive ? "is-kini" : ""}`}>{m.label}</NavLink>
          ))}
          <Turun label="Media" items={media} aktif={aktif} setAktif={setAktif} />
          <Turun label="Gallery" items={galeri} aktif={aktif} setAktif={setAktif} />
        </nav>

        <div className="nav__cta">{tombolDaftar}</div>

        <button type="button" className="nav__tema" onClick={gantiTema}
          aria-label={tema === "gelap" ? "Switch to light mode" : "Switch to dark mode"} title={tema === "gelap" ? "Light mode" : "Dark mode"}>
          {tema === "gelap" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button className="nav__burger" onClick={() => setLaci((v) => !v)} aria-expanded={laci} aria-label="Menu">
          {laci ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {laci && (
        <nav className="laci" aria-label="Mobile">
          {MENU.map((m) => <Link key={m.to} to={m.to}>{m.label}</Link>)}
          <span className="laci__judul">Media</span>
          {media.map((it) => it.luar
            ? <a key={it.label} href={it.href} target="_blank" rel="noreferrer" className="laci__anak">{it.label}</a>
            : <Link key={it.label} to={it.href} className="laci__anak">{it.label}</Link>)}
          <span className="laci__judul">Gallery</span>
          {galeri.map((it) => <Link key={it.label} to={it.href} className="laci__anak">{it.label}</Link>)}
          <div className="laci__cta">{tombolDaftar}</div>
        </nav>
      )}
    </header>
  );
}
