"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="page-shell">
      <header className="page-header">
        <div className="eyebrow">Organização pessoal</div>
        <h1>Algo deu errado</h1>
        <p>{error.message}</p>
      </header>

      <section className="panel">
        <button className="primary-button" onClick={reset}>
          Tentar novamente
        </button>
      </section>
    </main>
  );
}
