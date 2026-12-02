import Link from "next/link";
import { notFound } from "next/navigation";

import { TaskForm } from "../TaskForm";
import { createCaller } from "@/trpc/server";

interface EditarTarefaPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditarTarefaPage({
  params,
}: EditarTarefaPageProps) {
  const { id } = await params;
  const caller = await createCaller();

  let task;

  try {
    task = await caller.task.getById({ id });
  } catch {
    notFound();
  }

  return (
    <main className="page-shell">
      <header className="page-header">
        <div className="eyebrow">Organização pessoal</div>
        <h1>Editar tarefa</h1>
        <p>Atualize as informações da sua atividade.</p>
      </header>

      <section className="panel">
        <div className="panel-heading">
          <h2>Informações da tarefa</h2>
          <p>Altere os dados que deseja atualizar.</p>
        </div>

        <TaskForm task={task} />

        <Link href="/tarefas" className="back-link">
          Voltar para listagem
        </Link>
      </section>
    </main>
  );
}
