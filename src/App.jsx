import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AudioProvider } from './components/AudioContext';
import LuxuryBg from './components/LuxuryBg';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingAudioBtn from './components/FloatingAudioBtn';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';
import Catalogo from './pages/Catalogo';
import Funciones from './pages/Funciones';
import VideosMusica from './pages/VideosMusica';
import Precios from './pages/Precios';
import PrimerModelo from './pages/PrimerModelo';
import Preguntas from './pages/Preguntas';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/funciones" element={<Funciones />} />
          <Route path="/videos-musica" element={<VideosMusica />} />
          <Route path="/precios" element={<Precios />} />
          <Route path="/primer-modelo" element={<PrimerModelo />} />
          <Route path="/preguntas" element={<Preguntas />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AudioProvider>
        <ScrollToTop />
        <div className="relative flex min-h-screen flex-col">
          <ScrollProgress />
          <LuxuryBg />
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
          <FloatingAudioBtn />
        </div>
      </AudioProvider>
    </BrowserRouter>
  );
}
