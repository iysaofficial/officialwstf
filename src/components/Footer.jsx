import { Mail, MapPin, Instagram, Youtube, Globe, Phone } from "lucide-react";
import { usePendaftaran, SERI, LOGO_TUAN_RUMAH } from "../lib/pendaftaran.js";

export default function Footer() {
  const { logo, identitas, guidebook } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  return (
    <footer className="kaki" id="contact">
      <div className="wadah kaki__kisi">
        <div>
          <div className="kaki__logos">
            <img src={logo} alt="" className="kaki__logo" />
            <img src={LOGO_TUAN_RUMAH} alt="Universitas Pancasila" className="kaki__logo" />
          </div>
          <p className="kaki__teks">
            {identitas?.nama ?? "World Science & Technology Fair"} — an international science and technology fair
            organised by the Indonesian Young Scientist Association at Universitas Pancasila, Jakarta.
          </p>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="kaki__daftar">
            <li><Mail size={16} /><a href="mailto:info@iysa.or.id">info@iysa.or.id</a></li>
            <li><Phone size={16} /><a href="https://wa.me/6288213248890" target="_blank" rel="noreferrer">+62 882-1324-8890</a></li>
            <li><Globe size={16} /><a href="https://iysa.or.id" target="_blank" rel="noreferrer">iysa.or.id</a></li>
          </ul>
        </div>
        <div>
          <h4>Location</h4>
          <ul className="kaki__daftar">
            <li><MapPin size={16} /><span>Universitas Pancasila<br />Jl. Lenteng Agung Raya No. 56, Srengseng Sawah, Jagakarsa, South Jakarta 12640, Indonesia</span></li>
          </ul>
        </div>
        <div>
          <h4>Follow</h4>
          <div className="kaki__sosial">
            <a href="https://www.instagram.com/iysa_official/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://www.youtube.com/@IYSAOfficial" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
          {guidebook && (
            <p className="kaki__tautan">
              <a href={guidebook.url} data-iysa-panduan={SERI} target="_blank" rel="noreferrer">Guidebook</a>
              {" · "}
              <a href={guidebook.url} data-iysa-panduan={SERI} data-iysa-panduan-jenis="tnc" target="_blank" rel="noreferrer">Terms &amp; Conditions</a>
            </p>
          )}
        </div>
      </div>
      <div className="wadah kaki__bawah">© {tahun} {SERI} · Indonesian Young Scientist Association. All rights reserved.</div>
    </footer>
  );
}
