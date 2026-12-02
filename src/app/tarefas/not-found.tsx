import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <div className="eyebrow">Organização pessoal</div>
        <h1>Tarefa não encontrada</h1>
        <p>A tarefa que você procura não existe ou foi removida.</p>
      </header>

      <section className="panel">
        <Link href="/tarefas" className="primary-button">
          Voltar para listagem
        </Link>
      </section>
    </main>
  );
}
