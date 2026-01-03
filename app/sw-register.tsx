"use client";

import { useEffect, useState } from "react";

export default function SWRegister() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("Service Worker registrado com sucesso:", registration);
        })
        .catch((error) => {
          console.log("Erro ao registrar Service Worker:", error);
        });
    }
  }, []);

  // Não renderiza nada até estar montado no cliente
  if (!mounted) {
    return null;
  }

  return null;
}

