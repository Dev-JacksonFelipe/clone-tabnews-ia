import { connection } from "next/server";

const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

// A API informa o total de publicações (sem comentários) no cabeçalho de paginação.
async function fetchContentsTotal() {
  try {
    const response = await fetch(CONTENTS_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`Status ${response.status}`);

    const total = Number(response.headers.get("x-pagination-total-rows"));
    if (!total) throw new Error("Cabeçalho de paginação ausente ou inválido");

    return total;
  } catch (error) {
    console.error("Falha ao buscar o total de conteúdos do TabNews:", error);
    return null;
  }
}

export default async function ContentsTotal() {
  // Garante a busca a cada acesso, em vez de no build.
  await connection();
  const total = await fetchContentsTotal();

  if (total === null) {
    return "Total de conteúdos indisponível no momento";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
    </>
  );
}
