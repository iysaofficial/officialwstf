import { KepalaHalaman } from "../components/Halaman.jsx";
import { Penyelenggara } from "../components/Bagian.jsx";
import { usePendaftaran } from "../lib/pendaftaran.js";

export default function About() {
  const { identitas } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  return (
    <main>
      <KepalaHalaman label="About" judul={`About WSTF ${tahun}`}>
        The World Science &amp; Technology Fair brings students from different countries together to present
        research and inventions in science and technology.
      </KepalaHalaman>
      <section className="seksi">
        <div className="wadah dua">
          <div className="prosa" data-muncul="kiri">
            <h2>What happens at the fair</h2>
            <p>
              Teams register their project, submit the required documents, and present their work to judges drawn
              from universities and industry. Projects are assessed on the scientific question, method, results
              and presentation, and awarded medals and special awards.
            </p>
            <p>
              Detailed rules — eligibility, team size, fees and judging criteria — are set out in the official
              guidebook, published on this site.
            </p>
          </div>
          <div className="prosa" data-muncul="kanan">
            <h2>Venue</h2>
            <p>Universitas Pancasila, Jl. Lenteng Agung Raya No. 56, Srengseng Sawah, Jagakarsa, South Jakarta 12640, Indonesia.</p>
            <div className="peta kaca">
              <iframe title="Universitas Pancasila on Google Maps" src="https://www.google.com/maps?q=Universitas+Pancasila+Jakarta&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </div>
      </section>
      <Penyelenggara />
    </main>
  );
}
