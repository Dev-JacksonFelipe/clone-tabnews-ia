import { Suspense } from "react";
import Confetti from "./confetti";
import ContentsTotal from "./contents-total";

export default function Home() {
  return (
    <main>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        <Suspense fallback="Carregando total de conteúdos…">
          <ContentsTotal />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br">Acessar o TabNews oficial</a>
    </main>
  );
}
