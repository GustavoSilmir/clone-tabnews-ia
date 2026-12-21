import { Suspense } from "react";
import { connection } from "next/server";
import Confetti from "./confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    // Só publicações, sem comentários. O total vem no cabeçalho de paginação.
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1&with_children=false`,
      { cache: "no-store", signal: AbortSignal.timeout(8000) },
    );
    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return total > 0 ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  await connection();
  const total = await getTotalContents();

  if (total === null) {
    return (
      <p className="total-contents">
        Não foi possível carregar o total de conteúdos agora.
      </p>
    );
  }

  return (
    <p className="total-contents">
      <strong className="total">{total.toLocaleString("pt-BR")}</strong>
      conteúdos publicados no TabNews
    </p>
  );
}

export default function Page() {
  return (
    <main>
      <Confetti />
      <h1>Em construção</h1>
      <p className="message">
        Estamos neste exato momento fazendo a empresa do Benjamin e essa empresa
        vai te ajudar a não perder tempo mais.
      </p>
      <Suspense
        fallback={
          <p className="total-contents">Carregando o total de conteúdos…</p>
        }
      >
        <TotalContents />
      </Suspense>
      <a className="button" href="https://www.instagram.com/benjaminsilmir/">
        CEO da empresa
      </a>
    </main>
  );
}
