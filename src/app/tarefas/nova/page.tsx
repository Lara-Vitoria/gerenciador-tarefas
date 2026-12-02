import Link from "next/link";
import { TaskForm } from "../TaskForm";

export default function NovaTarefaPage() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <div className="eyebrow">Organização pessoal</div>
        <h1>Nova tarefa</h1>
        <p>Cadastre uma nova atividade na sua lista.</p>
      </header>

      <section className="panel">
        <div className="panel-heading">
          <h2>Informações da tarefa</h2>
          <p>Preencha os dados abaixo.</p>
        </div>

        <TaskForm />

        <Link href="/tarefas" className="back-link">
          Voltar para listagem
        </Link>
      </section>
    </main>
  );
}
