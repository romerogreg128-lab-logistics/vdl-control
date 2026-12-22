"use client";
import { useState } from "react";
import { supabase as sb } from "../lib/supabase/client";

// Cada persona entra con su cuenta de Supabase: la base revisa la sesión
// y la bitácora registra su correo en cada cambio
export default function Login({ onLogin }) {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const { data, error } = await sb.auth.signInWithPassword({ email: usuario.trim(), password: contrasena });
    setLoading(false);
    if (error) {
      setError(/invalid login credentials/i.test(error.message) ? "Correo o contraseña incorrectos." : error.message);
      return;
    }
    onLogin({ email: data.user.email, nombre: data.user.user_metadata?.nombre || "" });
  }

  return (
    <div style={{
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden",
      background: "#0B1F17",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    }}>
      {/* Fondo: la foto completa y, en los huecos que deje la pantalla, la misma foto difuminada */}
      <div style={{
        position: "absolute", inset: 0,
        background: "url(/fondo-login.jpg) center / cover no-repeat",
        filter: "blur(24px) brightness(0.8)",
        transform: "scale(1.1)",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "url(/fondo-login.jpg) center / contain no-repeat",
      }} />

      {/* El cuadro va un poco a la derecha para no tapar el "VDL Logistic" de la foto;
          en pantallas angostas (celular) se queda centrado */}
      <div style={{
        position: "relative",
        left: "clamp(0px, calc(50vw - 240px), 100px)",
        background: "#F5F7F4",
        borderRadius: 16,
        padding: "48px 40px",
        width: 360,
        boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
      }}>
        {/* Logo / título */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <img
            src="/logo.png"
            alt="VDL Logo"
            style={{
              width: 64, height: 64, borderRadius: "50%",
              objectFit: "cover",
              margin: "0 auto 16px",
              display: "block",
              border: "2px solid rgba(46,125,50,0.4)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
            }}
          />
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#0B1F17" }}>VDL</h1>
          <p style={{ margin: "6px 0 0", fontSize: 13, color: "#6B7B6E" }}>Inicia sesión para continuar</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", marginBottom: 4, fontSize: 13, fontWeight: 600, color: "#2E4030" }}>
            Correo
          </label>
          <input
            type="email"
            value={usuario}
            onChange={e => setUsuario(e.target.value)}
            autoComplete="email"
            autoFocus
            required
            style={{
              width: "100%", padding: "10px 12px", marginBottom: 16,
              border: "1.5px solid #C8D6C9", borderRadius: 8,
              fontSize: 14, outline: "none", boxSizing: "border-box",
              background: "#fff", color: "#0B1F17",
              transition: "border-color 0.2s",
            }}
            onFocus={e => e.target.style.borderColor = "#2E7D32"}
            onBlur={e => e.target.style.borderColor = "#C8D6C9"}
          />

          <label style={{ display: "block", marginBottom: 4, fontSize: 13, fontWeight: 600, color: "#2E4030" }}>
            Contraseña
          </label>
          <input
            type="password"
            value={contrasena}
            onChange={e => setContrasena(e.target.value)}
            autoComplete="current-password"
            required
            style={{
              width: "100%", padding: "10px 12px", marginBottom: 8,
              border: "1.5px solid #C8D6C9", borderRadius: 8,
              fontSize: 14, outline: "none", boxSizing: "border-box",
              background: "#fff", color: "#0B1F17",
              transition: "border-color 0.2s",
            }}
            onFocus={e => e.target.style.borderColor = "#2E7D32"}
            onBlur={e => e.target.style.borderColor = "#C8D6C9"}
          />

          {error && (
            <p style={{ margin: "0 0 12px", fontSize: 13, color: "#C62828", fontWeight: 500 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%", padding: "11px 0", marginTop: 12,
              background: loading ? "#74B72E" : "#2E7D32",
              color: "#fff", border: "none", borderRadius: 8,
              fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
              transition: "background 0.2s",
              letterSpacing: 0.3,
            }}
          >
            {loading ? "Verificando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
