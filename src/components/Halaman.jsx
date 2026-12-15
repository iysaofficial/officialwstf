import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";

/** Kepala halaman dalam (About, Winners, …) dengan latar arsitektural WSTF. */
export function KepalaHalaman({ label, judul, children }) {
  return (
    <section className="kepala-hal">
      <div className="kepala-hal__latar" aria-hidden="true" />
      <div className="wadah kepala-hal__isi">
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
    <div className="kosong kaca" data-muncul="naik">
      <span className="kosong__aksen" aria-hidden="true" />
      <h3>{judul}</h3>
      {children && <p>{children}</p>}
    </div>
  );
}

/**
 * Pengelola gulir global:
 * 1. Gulir ke puncak / anchor saat berpindah halaman
 * 2. IntersectionObserver otomatis untuk animasi masuk ([data-muncul])
 * 3. Tombol melayang kembali ke atas dengan cincin indikator progres gulir
 */
export function GulirAtas() {
  const { pathname, hash } = useLocation();
  const [munculAtas, setMunculAtas] = useState(false);
  const lingkaranRef = useRef(null);
  const KELILING = 2 * Math.PI * 19;

  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  // Pengamat animasi scroll-reveal untuk semua elemen [data-muncul]
  useEffect(() => {
    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (diam) {
      document.querySelectorAll("[data-muncul]").forEach((el) => el.classList.add("is-muncul"));
      return;
    }

    const io = new IntersectionObserver(
      (entri) => {
        for (const e of entri) {
          if (e.isIntersecting) {
            e.target.classList.add("is-muncul");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    const daftarkan = (akar = document) => {
      akar.querySelectorAll?.("[data-muncul]:not(.is-muncul)").forEach((el) => io.observe(el));
    };
    daftarkan();

    const mo = new MutationObserver((daftar) => {
      for (const m of daftar) {
        for (const n of m.addedNodes) {
          if (n.nodeType === 1) {
            if (n.matches?.("[data-muncul]:not(.is-muncul)")) io.observe(n);
            daftarkan(n);
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  // Cincin progres gulir melingkar pada tombol kembali-ke-atas (tanpa paksa baca scrollHeight tiap frame)
  useEffect(() => {
    let antre = false;
    let maks = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    let tampilKini = window.scrollY > 300;

    const hitungMaks = () => {
      maks = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const perbarui = () => {
      antre = false;
      const y = window.scrollY;
      const p = Math.min(1, Math.max(0, y / maks));
      if (lingkaranRef.current) {
        lingkaranRef.current.style.strokeDashoffset = `${KELILING * (1 - p)}`;
      }
      const baru = y > 300;
      if (baru !== tampilKini) {
        tampilKini = baru;
        setMunculAtas(baru);
      }
    };
    const saatGulir = () => {
      if (!antre) {
        antre = true;
        requestAnimationFrame(perbarui);
      }
    };
    hitungMaks();
    perbarui();
    window.addEventListener("scroll", saatGulir, { passive: true });
    const ro = new ResizeObserver(() => { hitungMaks(); saatGulir(); });
    ro.observe(document.documentElement);
    return () => {
      window.removeEventListener("scroll", saatGulir);
      ro.disconnect();
    };
  }, [pathname, KELILING]);

  return (
    <button
      type="button"
      className={`ke-atas kaca ${munculAtas ? "is-tampil" : ""}`}
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg className="ke-atas__cincin" viewBox="0 0 44 44" aria-hidden="true">
        <circle className="ke-atas__jalur" cx="22" cy="22" r="19" />
        <circle
          ref={lingkaranRef}
          className="ke-atas__isi"
          cx="22"
          cy="22"
          r="19"
          strokeDasharray={KELILING}
          strokeDashoffset={KELILING}
        />
      </svg>
      <ArrowUp size={17} />
    </button>
  );
}
