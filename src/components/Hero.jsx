import React from "react";
import heroImg from "../assets/hero.jpeg";
import Container from "./Container";
import SITE from "../data/site";
import useIsMobile from "../hooks/useIsMobile";

const ctaPrimary = {
  background: "#26cf3f",
  color: "white",
  padding: "12px 18px",
  borderRadius: 10,
  textDecoration: "none",
  fontWeight: 700,
};

const ctaGhost = {
  border: "2px solid #eff2f7",
  color: "#eef0f4",
  padding: "10px 20px",
  borderRadius: 10,
  textDecoration: "none",
  fontWeight: 700,
};

export default function Hero() {
  const isMobile = useIsMobile();

  const fc = `https://wa.me/${SITE.cleanPhone}?text=${encodeURIComponent(
    SITE.whatsappMsg
  )}`;

  return (
    <section
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "85%",
        backgroundColor: "#0C6FA8",
        padding: isMobile ? "80px 0 72px" : "130px 0 120px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
        }}
      />

      <Container>
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          <div style={{ color: "white" }}>
            <h1 style={{ fontSize: isMobile ? 30 : 46, margin: 0, lineHeight: 1.15 }}>
              Higienização Profissional de Coifas, Dutos e Exaustores
            </h1>

            <p
              style={{
                fontSize: 19,
                opacity: 0.92,
                marginTop: 14,
                maxWidth: 520,
              }}
            >
              Atendemos restaurantes, indústrias e condomínios em {SITE.city}.
              Orçamento rápido com relatório fotográfico e conformidade
              ANVISA/ABNT.
            </p>

            <ul
              style={{
                marginTop: 22,
                paddingLeft: 18,
                lineHeight: 1.55,
                fontSize: 18,
                opacity: 0.9,
              }}
            >
              <li>Equipe certificada e especializada</li>
              <li>Relatório técnico + laudo fotográfico</li>
              <li>Atendimento emergencial sob demanda</li>
            </ul>

            <div style={{ display: "flex", gap: 14, marginTop: 28, flexWrap: "wrap" }}>
              <a href={fc} target="_blank" rel="noreferrer" style={ctaPrimary}>
                Solicitar pelo WhatsApp
              </a>
              <a href="#servicos" style={ctaGhost}>
                Ver Serviços
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
