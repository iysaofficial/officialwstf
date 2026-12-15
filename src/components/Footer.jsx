import { Link } from "react-router-dom";
import { Instagram, Youtube } from "lucide-react";
import { usePendaftaran, SERI } from "../lib/pendaftaran.js";

export default function Footer() {
  const { logo, identitas, guidebook } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  return (
    <footer className="kaki" id="contact">
      <div className="wadah kaki__kisi">
        <div className="kaki__merek" data-muncul="naik" style={{ "--urutan": 0 }}>
          <span className="kaki__plat"><img src={logo} alt={`${SERI} ${tahun}`} /></span>
          <p>World Science &amp; Technology Fair {tahun}. Organised by the Indonesian Young Scientist Association and Universitas Pancasila, Jakarta.</p>
          <div className="kaki__sosial">
            <a href="https://www.instagram.com/iysa_official/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://www.youtube.com/@IYSAOfficial" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>
        <div data-muncul="naik" style={{ "--urutan": 1 }}>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/winners">List of Winners</Link></li>
            <li><Link to="/curation">Curation</Link></li>
            <li><Link to="/certificates">Certificates</Link></li>
            <li><Link to="/news">News</Link></li>
          </ul>
        </div>
        <div data-muncul="naik" style={{ "--urutan": 2 }}>
          <h4>Resources</h4>
          <ul>
            {guidebook ? (
              <>
                <li><a href={guidebook.url} data-iysa-panduan={SERI} target="_blank" rel="noreferrer">Guidebook</a></li>
                <li><a href={guidebook.url} data-iysa-panduan={SERI} data-iysa-panduan-jenis="tnc" target="_blank" rel="noreferrer">Terms &amp; Conditions</a></li>
              </>
            ) : (
              <li className="kaki__redup">Guidebook — coming soon</li>
            )}
            <li><Link to="/#faq">FAQs</Link></li>
            <li><Link to="/gallery">Photo Gallery</Link></li>
          </ul>
        </div>
        <div data-muncul="naik" style={{ "--urutan": 3 }}>
          <h4>Contact</h4>
          <ul>
            <li><a href="mailto:wstfofficial@gmail.com">wstfofficial@gmail.com</a></li>
            <li><a href="https://wa.me/6288213248890" target="_blank" rel="noreferrer">+62 882-1324-8890 (WhatsApp)</a></li>
            <li>Universitas Pancasila, Jl. Lenteng Agung Raya No. 56, Jagakarsa, South Jakarta 12640, Indonesia</li>
          </ul>
        </div>
      </div>
      <div className="wadah kaki__bawah">
        <span>© {tahun} {SERI} · Indonesian Young Scientist Association</span>
        <a href="https://iysa.or.id" target="_blank" rel="noreferrer">iysa.or.id</a>
      </div>
    </footer>
  );
}
