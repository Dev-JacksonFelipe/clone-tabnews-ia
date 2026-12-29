"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confetti() {
  // O tamanho da janela só existe no navegador, então o confete é renderizado
  // apenas depois da montagem, evitando divergência com o HTML do servidor.
  const [size, setSize] = useState(null);

  useEffect(() => {
    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
      style={{ position: "fixed" }}
      aria-hidden="true"
    />
  );
}
