import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Header from "@/components/aevos/Header";
import Footer from "@/components/aevos/Footer";
import WhatsAppFloat from "@/components/aevos/WhatsAppFloat";
import ScrollToTop from "@/components/aevos/ScrollToTop";

import Home from "@/pages/Home";
import Sobre from "@/pages/Sobre";
import Metodo from "@/pages/Metodo";
import Planos from "@/pages/Planos";
import Tecnologia from "@/pages/Tecnologia";
import Mapeamento from "@/pages/Mapeamento";
import Parcerias from "@/pages/Parcerias";
import Contato from "@/pages/Contato";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/metodo" element={<Metodo />} />
            <Route path="/planos" element={<Planos />} />
            <Route path="/tecnologia" element={<Tecnologia />} />
            <Route path="/mapeamento" element={<Mapeamento />} />
            <Route path="/parcerias" element={<Parcerias />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
        <Toaster richColors position="top-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
