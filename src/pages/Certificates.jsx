import { KepalaHalaman, Kosong } from "../components/Halaman.jsx";
import { usePendaftaran } from "../lib/pendaftaran.js";

export default function Certificates() {
  const { identitas } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  return (
    <main>
      <KepalaHalaman label="Certificates" judul="Certificates">
        Participants, supervisors and judges receive their certificates through their WSTF dashboard account.
      </KepalaHalaman>
      <section className="seksi">
        <div className="wadah">
          <Kosong judul={`Certificates for WSTF ${tahun} are not issued yet`}>
            Once issued, sign in with the account you used to register to download your certificate. Questions:
            {" "}<a href="mailto:wstfofficial@gmail.com">wstfofficial@gmail.com</a>.
          </Kosong>
        </div>
      </section>
    </main>
  );
}
