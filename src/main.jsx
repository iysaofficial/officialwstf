import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./styles.css";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { GulirAtas } from "./components/Halaman.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Winners from "./pages/Winners.jsx";
import { Curation, CurationYear } from "./pages/Curation.jsx";
import Certificates from "./pages/Certificates.jsx";
import News from "./pages/News.jsx";
import Gallery from "./pages/Gallery.jsx";
import Registration from "./pages/Registration.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <GulirAtas />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/winners" element={<Winners />} />
        <Route path="/curation" element={<Curation />} />
        <Route path="/curation/:year" element={<CurationYear />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/news" element={<News />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/homeregist" element={<Registration />} />
        <Route path="/registration" element={<Navigate to="/homeregist" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </React.StrictMode>
);
