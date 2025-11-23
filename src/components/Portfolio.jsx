import React from "react";
import Container from "./Container";

import antes1 from "../assets/antes1.jpeg";
import depois1 from "../assets/depois1.jpeg";
import equipe12 from "../assets/equipe12.jpeg";

export default function Portfolio() {
  return (
    <Container id="portfolio">
      <h2 style={{ fontSize: 28, marginTop: 0, marginBottom: 24 }}>
        Antes e Depois
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          alignItems: "center",
        }}
      >
        <img
          src={antes1}
          alt="Antes da higienização"
          style={{
            width: "100%",
            borderRadius: 12,
            objectFit: "cover",
            height: 220,
          }}
        />

        <img
          src={depois1}
          alt="Depois da higienização"
          style={{
            width: "100%",
            borderRadius: 12,
            objectFit: "cover",
            height: 220,
          }}
        />

        <img
          src={equipe12}
          alt="Equipe"
          style={{
            width: "100%",
            borderRadius: 12,
            objectFit: "cover",
            height: 220,
          }}
        />
      </div>
    </Container>
  );
}
