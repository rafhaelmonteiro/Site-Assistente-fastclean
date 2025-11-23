import React from "react";
import api from "../../services/api";

function HeroChat() {
  const [messages, setMessages] = React.useState([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [chatLocked, setChatLocked] = React.useState(false);
  const chatRef = React.useRef(null);

  const quickOptions = [
    "1) Higienização de Coifas",
    "2) Limpeza de Dutos e Exaustores",
    "3) Manutenção Preventiva/Corretiva",
    "4) Orçamento rápido",
  ];

  // Scroll automático
  React.useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function sendMessage(e) {
    e.preventDefault();
    if (!input.trim() || loading || chatLocked) return;

    const text = input.trim();
    setMessages((prev) => [...prev, { from: "user", text }]);
    setInput("");
    setLoading(true);

    try {
      const response = await api.post("/api/chat", {
        message: text,
        sessionId: "site_user_1",
      });

      const botReplyRaw = response.data?.reply || "...";

      // Detecta STATE
      const stateMatch = botReplyRaw.match(/<!--STATE:\s*(.*?)-->/);

      if (stateMatch) {
        const detectedState = stateMatch[1].trim();

        if (detectedState === "finalizado") {
          setChatLocked(true);
        }
      }

      // Remove o STATE antes de exibir
      const cleanReply = botReplyRaw.replace(/<!--STATE:.*?-->/g, "").trim();

      setMessages((prev) => [...prev, { from: "bot", text: cleanReply }]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text:
            "⚠️ Não consegui falar com o assistente no momento. Tente novamente.",
        },
      ]);
    }

    setLoading(false);
  }

  return (
    <div
      style={{
        background: "rgba(255, 255, 255, 0.75)",
        backdropFilter: "blur(10px)",
        borderRadius: 18,
        padding: "16px",
        boxShadow: "0 8px 28px rgba(0,0,0,.18)",
        maxHeight: 420,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(255,255,255,0.6)",
      }}
    >
      {/* HEADER */}
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <img
          src="https://i.imgur.com/0y8Ftya.png"
          alt="Assistente"
          style={{ width: 32, height: 32, borderRadius: "50%" }}
        />
        <div>
          <h3
            style={{
              margin: 0,
              marginBottom: 2,
              fontWeight: 800,
              fontSize: 17,
              color: "#0f172a",
            }}
          >
            Atendimento Online
          </h3>
          <span style={{ fontSize: 12, color: "#64748b" }}>
            Escolha uma opção abaixo
          </span>
        </div>
      </div>

      {/* CHAT */}
      <div
        ref={chatRef}
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: 6,
          marginBottom: 10,
        }}
      >
        {/* QUICK OPTIONS */}
        {!chatLocked && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 15 }}>
            {quickOptions.map((q, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setInput(q)}
                style={{
                  border: "1px solid #cbd5f5",
                  borderRadius: 999,
                  padding: "6px 12px",
                  fontSize: 13,
                  background: "#f8fafc",
                  cursor: "pointer",
                  color: "#000",
                }}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* MENSAGENS */}
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: m.from === "user" ? "flex-end" : "flex-start",
              marginBottom: 10,
              gap: 8,
            }}
          >
            {m.from === "bot" && (
              <img
                src="https://i.imgur.com/0y8Ftya.png"
                style={{ width: 26, height: 26, borderRadius: "50%" }}
              />
            )}
            <div
              style={{
                maxWidth: "72%",
                padding: "10px 14px",
                borderRadius: 14,
                background: m.from === "user" ? "#26cf3f" : "#ffffff",
                color: m.from === "user" ? "#fff" : "#0e1f3a",
                boxShadow: "0 3px 8px rgba(0,0,0,.12)",
                border: m.from === "bot" ? "1px solid #dce3ef" : "none",
                whiteSpace: "pre-wrap",
              }}
            >
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <img
              src="https://i.imgur.com/0y8Ftya.png"
              style={{ width: 22, height: 22, borderRadius: "50%" }}
            />
            <div
              style={{
                background: "#ffffff",
                padding: "8px 12px",
                borderRadius: 12,
                border: "1px solid #dce3ef",
              }}
            >
              <div className="typing-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* INPUT */}
      <form onSubmit={sendMessage} style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite sua mensagem..."
          disabled={chatLocked}
          style={{
            flex: 1,
            padding: "12px 14px",
            borderRadius: 12,
            border: "1px solid rgba(0,0,0,0.18)",
            background: chatLocked ? "#e5e7eb" : "#fff",
            color: chatLocked ? "#9ca3af" : "#0C1A2A",
          }}
        />

        <button
          type="submit"
          disabled={loading || chatLocked}
          style={{
            background: chatLocked ? "#9ca3af" : "#26cf3f",
            border: "none",
            padding: "0 18px",
            borderRadius: 12,
            color: "#fff",
            fontWeight: 700,
            cursor: loading || chatLocked ? "not-allowed" : "pointer",
            minWidth: 44,
          }}
        >
          ➤
        </button>
      </form>

      {chatLocked && (
        <div style={{ textAlign: "center", fontSize: 12, marginTop: 8, color: "#64748b" }}>
          Atendimento finalizado.
        </div>
      )}
    </div>
  );
}

export default HeroChat;
