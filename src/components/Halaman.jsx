import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Kepala halaman dalam (About, Winners, …) + gulir ke atas saat pindah halaman. */
export function KepalaHalaman({ label, judul, children }) {
  return (
    <section className="kepala-hal">
      <div className="wadah">
        <p className="label">{label}</p>
        <h1>{judul}</h1>
        {children && <p className="kepala-hal__lead">{children}</p>}
      </div>
    </section>
  );
}

/** Keadaan kosong yang jujur: data belum ada di dasbor. */
export function Kosong({ judul, children }) {
  return (
    <div className="kosong">
      <h3>{judul}</h3>
      {children && <p>{children}</p>}
    </div>
  );
}

export function GulirAtas() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
