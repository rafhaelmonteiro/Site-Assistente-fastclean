import React from "react";
import useIsMobile from "../hooks/useIsMobile";

export default function Container({ children, id }) {
  const isMobile = useIsMobile();

  return (
    <section
      id={id}
      style={{
        maxWidth: 1600,
        margin: "0 auto",
        padding: isMobile ? "32px 16px" : "40px 160px",
      }}
    >
      {children}
    </section>
  );
}
