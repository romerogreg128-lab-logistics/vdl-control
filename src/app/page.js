"use client";
import { useState } from "react";
import VDLFin from "../components/VDLFin";
import Login from "../components/Login";
import { supabase as sb } from "../lib/supabase/client";

export default function Home() {
  const [usuario, setUsuario] = useState(null);

  if (!usuario) {
    return <Login onLogin={setUsuario} />;
  }

  return <VDLFin usuario={usuario} onUsuario={setUsuario} onLogout={async () => { await sb.auth.signOut(); setUsuario(null); }} />;
}
