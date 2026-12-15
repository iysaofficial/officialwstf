import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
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

function Turun({ label, items, aktif, setAktif, arahkanSorot }) {
  const ref = useRef(null);
  const tombolRef = useRef(null);
  const buka = aktif === label;

  useEffect(() => {
    if (!buka) return;
    const luar = (e) => { if (!ref.current?.contains(e.target)) setAktif(null); };
    const esc = (e) => { if (e.key === "Escape") setAktif(null); };
    document.addEventListener("mousedown", luar);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", luar);
      document.removeEventListener("keydown", esc);
    };
  }, [buka, setAktif]);

  return (
    <div
      className={`turun ${buka ? "is-buka" : ""}`}
      ref={ref}
      onMouseEnter={() => {
        setAktif(label);
        if (tombolRef.current) arahkanSorot(tombolRef.current);
      }}
      onMouseLeave={() => setAktif(null)}
    >
      <button
        ref={tombolRef}
        type="button"
        className={`nav__tautan ${buka ? "is-aktif" : ""}`}
        aria-expanded={buka}
        onFocus={() => tombolRef.current && arahkanSorot(tombolRef.current)}
        onClick={() => setAktif(buka ? null : label)}
      >
        {label} <ChevronDown size={15} className={buka ? "putar" : ""} />
      </button>
      <div className={`turun__panel ${buka ? "is-buka" : ""}`} aria-hidden={!buka}>
        {items.map((it, idx) =>
          it.luar ? (
            <a
              key={it.label}
              href={it.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={buka ? 0 : -1}
              style={{ "--i": idx }}
              onClick={() => setAktif(null)}
            >
              {it.label} <ArrowUpRight size={14} />
            </a>
          ) : (
            <Link
              key={it.label}
              to={it.href}
              tabIndex={buka ? 0 : -1}
              style={{ "--i": idx }}
              onClick={() => setAktif(null)}
            >
              {it.label}
            </Link>
          )
        )}
      </div>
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
  const [sorot, setSorot] = useState({ x: 0, w: 0, tampil: false });

  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const { pathname } = useLocation();
  const tahun = identitas?.tahun ?? "2027";

  const ukurElemenMenu = useCallback((el) => {
    const induk = menuRef.current;
    if (!induk || !el) return;
    const rInduk = induk.getBoundingClientRect();
    const rEl = el.getBoundingClientRect();
    if (rEl.width === 0) return;
    setSorot({
      x: rEl.left - rInduk.left,
      w: rEl.width,
      tampil: true,
    });
  }, []);

  const kembaliKeAktif = useCallback(() => {
    const induk = menuRef.current;
    if (!induk) return;
    const kini = induk.querySelector(".nav__tautan.is-kini");
    if (kini) ukurElemenMenu(kini);
    else setSorot((s) => ({ ...s, tampil: false }));
  }, [ukurElemenMenu]);

  useLayoutEffect(() => {
    const id = requestAnimationFrame(kembaliKeAktif);
    window.addEventListener("resize", kembaliKeAktif);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", kembaliKeAktif);
    };
  }, [pathname, kembaliKeAktif]);

  // Progres gulir tanpa layout thrashing (maks di-cache, setState hanya saat ambang berubah)
  useEffect(() => {
    let lalu = window.scrollY;
    let antre = false;
    let maks = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let adaGulir = document.documentElement.scrollHeight > window.innerHeight + 4;
    let stGulir = lalu > 24;
    let stSembunyi = false;

    const hitungMaks = () => {
      const sh = document.documentElement.scrollHeight;
      const ih = window.innerHeight;
      maks = Math.max(1, sh - ih);
      adaGulir = sh > ih + 4;
    };

    const f = () => {
      antre = false;
      const y = window.scrollY;
      const beda = y - lalu;
      const p = adaGulir ? Math.min(1, Math.max(0, y / maks)) : 0;
      headerRef.current?.style.setProperty("--progres", p.toFixed(4));

      const gBaru = y > 24;
      if (gBaru !== stGulir) {
        stGulir = gBaru;
        setGulir(gBaru);
      }

      let sBaru = stSembunyi;
      if (y < 140) sBaru = false;
      else if (beda > 10) sBaru = true;
      else if (beda < -8) sBaru = false;
      if (sBaru !== stSembunyi) {
        stSembunyi = sBaru;
        setSembunyi(sBaru);
      }

      if (Math.abs(beda) > 8 || y < 140) lalu = y;
    };
    const tiap = () => {
      if (!antre) {
        antre = true;
        requestAnimationFrame(f);
      }
    };
    hitungMaks();
    f();
    window.addEventListener("scroll", tiap, { passive: true });
    const ro = new ResizeObserver(() => { hitungMaks(); tiap(); });
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener("scroll", tiap);
      ro.disconnect();
    };
  }, [pathname]);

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
    <header
      ref={headerRef}
      className={`nav ${gulir ? "nav--gulir" : ""} ${sembunyi && !laci && !aktif ? "nav--sembunyi" : ""}`}
    >
      {/* Bilah progres baca (scroll progress bar) di tepi paling atas */}
      <div className="progres-atas" aria-hidden="true">
        <span className="progres-atas__isi" />
      </div>

      <div className="nav__pil kaca">
        <Link to="/" className="nav__merek" aria-label={`${SERI} ${tahun} — home`}>
          <img src={logo} alt={`${SERI} ${tahun}`} />
        </Link>

        <nav
          ref={menuRef}
          className="nav__menu"
          aria-label="Main"
          onMouseLeave={kembaliKeAktif}
        >
          <span
            className={`nav__sorot ${sorot.tampil ? "is-tampil" : ""}`}
            style={{ transform: `translate3d(${sorot.x}px, -50%, 0)`, width: `${sorot.w}px` }}
            aria-hidden="true"
          />
          {MENU.map((m) => (
            <NavLink
              key={m.to}
              to={m.to}
              end={m.to === "/"}
              onMouseEnter={(e) => ukurElemenMenu(e.currentTarget)}
              onFocus={(e) => ukurElemenMenu(e.currentTarget)}
              className={({ isActive }) => `nav__tautan ${isActive ? "is-kini" : ""}`}
            >
              {m.label}
            </NavLink>
          ))}
          <Turun label="Media" items={media} aktif={aktif} setAktif={setAktif} arahkanSorot={ukurElemenMenu} />
          <Turun label="Gallery" items={galeri} aktif={aktif} setAktif={setAktif} arahkanSorot={ukurElemenMenu} />
        </nav>

        <div className="nav__cta">{tombolDaftar}</div>

        <button
          type="button"
          className="nav__tema"
          onClick={gantiTema}
          aria-label={tema === "gelap" ? "Switch to light mode" : "Switch to dark mode"}
          title={tema === "gelap" ? "Light mode" : "Dark mode"}
        >
          <span className="nav__tema-ikon" key={tema}>
            {tema === "gelap" ? <Sun size={18} /> : <Moon size={18} />}
          </span>
        </button>

        <button
          className={`nav__burger ${laci ? "is-buka" : ""}`}
          onClick={() => setLaci((v) => !v)}
          aria-expanded={laci}
          aria-label="Menu"
        >
          {laci ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <nav className={`laci ${laci ? "is-buka" : ""}`} aria-label="Mobile" aria-hidden={!laci}>
        {MENU.map((m, i) => (
          <Link key={m.to} to={m.to} tabIndex={laci ? 0 : -1} style={{ "--i": i }}>
            {m.label}
          </Link>
        ))}
        <span className="laci__judul" style={{ "--i": MENU.length }}>Media</span>
        {media.map((it, idx) =>
          it.luar ? (
            <a
              key={it.label}
              href={it.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={laci ? 0 : -1}
              className="laci__anak"
              style={{ "--i": MENU.length + 1 + idx }}
            >
              {it.label}
            </a>
          ) : (
            <Link
              key={it.label}
              to={it.href}
              tabIndex={laci ? 0 : -1}
              className="laci__anak"
              style={{ "--i": MENU.length + 1 + idx }}
            >
              {it.label}
            </Link>
          )
        )}
        <span className="laci__judul" style={{ "--i": MENU.length + media.length + 1 }}>Gallery</span>
        {galeri.map((it, idx) => (
          <Link
            key={it.label}
            to={it.href}
            tabIndex={laci ? 0 : -1}
            className="laci__anak"
            style={{ "--i": MENU.length + media.length + 2 + idx }}
          >
            {it.label}
          </Link>
        ))}
        <div className="laci__cta" style={{ "--i": MENU.length + media.length + galeri.length + 2 }}>
          {tombolDaftar}
        </div>
      </nav>
    </header>
  );
}
