import { Hero, Tentang, Penyelenggara, Kategori, Jadwal, Tanya } from "../components/Bagian.jsx";

export default function Home() {
  return (
    <main>
      <Hero />
      <Tentang />
      <Penyelenggara />
      <Kategori />
      <Jadwal />
      <Tanya />
    </main>
  );
}
