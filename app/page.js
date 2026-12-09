import Confetti from "./confetti";

export const dynamic = "force-dynamic";

const TABNEWS_CONTENTS_API =
  "https://www.tabnews.com.br/api/v1/contents?per_page=1";

async function getPublishedContentTotal() {
  const response = await fetch(TABNEWS_CONTENTS_API, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(
      `Falha ao consultar a API do TabNews: ${response.status} ${response.statusText}`,
    );
  }

  const total = response.headers.get("x-pagination-total-rows");

  if (!total || !/^\d+$/.test(total)) {
    throw new Error("A API do TabNews não retornou o total de conteúdos.");
  }

  return Number(total);
}

export default async function Home() {
  const contentTotal = await getPublishedContentTotal();

  return (
    <main className="construction-page">
      <Confetti />
      <section className="construction-card" aria-labelledby="page-title">
        <p className="project-label">Clone TabNews IA</p>
        <h1 id="page-title">Em Construção</h1>
        <p className="construction-message">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>

        <div className="content-total" aria-live="polite">
          <strong>{contentTotal.toLocaleString("pt-BR")}</strong>
          <span>conteúdos publicados no TabNews</span>
        </div>

        <a
          className="official-link"
          href="https://www.tabnews.com.br/"
          target="_blank"
          rel="noreferrer"
        >
          Visite o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
