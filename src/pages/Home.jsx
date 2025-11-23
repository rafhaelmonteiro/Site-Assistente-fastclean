import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Authority from "../components/Authority";
import Portfolio from "../components/Portfolio";
import TrustBadges from "../components/TrustBadges";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import HeroChat from "../components/chat/HeroChat";
import useIsMobile from "../hooks/useIsMobile";
import SITE from "../data/site";

export default function Home() {
  const isMobile = useIsMobile();
  const [openChat, setOpenChat] = React.useState(false);

  const fc = `https://wa.me/${SITE.cleanPhone}?text=${encodeURIComponent(
    SITE.whatsappMsg
  )}`;

  return (
    <div
      style={{
        background: "#ffffff",
        fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
        color: "#19387c",
      }}
    >
      <Header />

      {isMobile && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            background: "#25eb53",
            padding: "10px 16px",
            zIndex: 60,
            textAlign: "center",
          }}
        >
          <a
            href={fc}
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#ffffff",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Solicitar Orçamento
          </a>
        </div>
      )}

      <Hero />
      <Services />
      <Authority />
      <Portfolio />
      <TrustBadges />
      <Testimonials />
      <Contact />
      <Footer />

      {/* Floating Chat Button */}
      <div style={{ position: "fixed", right: 24, bottom: 24, zIndex: 9999 }}>
        {openChat && (
          <div
            style={{
              width: 340,
              height: 460,
              background: "#ffffff",
              borderRadius: 18,
              boxShadow: "0 12px 36px rgba(0,0,0,.28)",
              marginBottom: 12,
              overflow: "hidden",
              border: "1px solid #e5e7eb",
            }}
          >
            <HeroChat />
          </div>
        )}

        <button
          onClick={() => setOpenChat(!openChat)}
          style={{
            padding: "12px 18px",
            borderRadius: 14,
            background: openChat ? "#dc2626" : "#26cf3f",
            color: "#fff",
            fontWeight: 700,
            fontSize: 15,
            border: "none",
            cursor: "pointer",
            boxShadow: "0 10px 25px rgba(0,0,0,.25)",
            transition: "0.25s",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          {openChat ? "✕ Fechar" : <>Atendimento Online 💬</>}
        </button>
      </div>
    </div>
  );
}
