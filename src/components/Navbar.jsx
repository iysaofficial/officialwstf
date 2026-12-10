import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Bell, ArrowRight } from "lucide-react";
import { usePendaftaran, SERI } from "../lib/pendaftaran.js";

const MENU = [
  ["Home", "home"], ["About", "about"], ["Venue", "venue"],
  ["Categories", "categories"], ["Timeline", "timeline"], ["Contact", "contact"],
];

export default function Navbar() {
  const { logo, keadaan, guidebook, identitas } = usePendaftaran();
  const [terbuka, setTerbuka] = useState(false);
  const [tergulir, setTergulir] = useState(false);
  const { pathname } = useLocation();
  const diBeranda = pathname === "/";

  useEffect(() => {
    const f = () => setTergulir(window.scrollY > 12);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { setTerbuka(false); }, [pathname]);

  const href = (id) => (diBeranda ? `#${id}` : `/#${id}`);
  const tahun = identitas?.tahun ?? "2027";

  return (
    <header className={`nav ${tergulir ? "nav--gulir" : ""}`}>
      <div className="nav__isi wadah">
        <Link to="/" className="nav__merek" aria-label={`${SERI} home`}>
          <img src={logo} alt={identitas?.nama ? `${identitas.nama} logo` : "IYSA logo"} className="nav__logo" />
          <span className="nav__garis" aria-hidden="true" />
          <span className="nav__mitra">
            <strong>{SERI} {tahun}</strong>
            <small>Universitas Pancasila</small>
          </span>
        </Link>

        <nav className="nav__menu" aria-label="Main">
          {MENU.map(([label, id]) => <a key={id} href={href(id)}>{label}</a>)}
          {guidebook && <a href={guidebook.url} data-iysa-panduan={SERI} target="_blank" rel="noreferrer">Guidebook</a>}
        </nav>

        <div className="nav__aksi">
          {keadaan === "buka" ? (
            <Link to="/homeregist" className="tombol tombol--utama tombol--kecil">Register <ArrowRight size={16} /></Link>
          ) : (
            <a href={href("notify")} className="tombol tombol--utama tombol--kecil"><Bell size={16} /> Get Notified</a>
          )}
          <button className="nav__burger" onClick={() => setTerbuka((v) => !v)} aria-expanded={terbuka} aria-label="Menu">
            {terbuka ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {terbuka && (
        <nav className="nav__laci" aria-label="Mobile">
          {MENU.map(([label, id]) => <a key={id} href={href(id)} onClick={() => setTerbuka(false)}>{label}</a>)}
          {guidebook && <a href={guidebook.url} data-iysa-panduan={SERI} target="_blank" rel="noreferrer">Guidebook</a>}
          {guidebook && <a href={guidebook.url} data-iysa-panduan={SERI} data-iysa-panduan-jenis="tnc" target="_blank" rel="noreferrer">Terms &amp; Conditions</a>}
        </nav>
      )}
    </header>
  );
}
