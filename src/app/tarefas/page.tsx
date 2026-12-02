import Link from "next/link";

import { TaskList } from "./TaskList";
import { createCaller } from "@/trpc/server";

interface TarefasPageProps {
  searchParams: Promise<{
    status?: string;
  }>;
}

export default async function TarefasPage({
  searchParams,
}: TarefasPageProps) {
  const { status } = await searchParams;
  const caller = await createCaller();

  const initialPage = await caller.task.getPaginated({
    cursor: 0,
    limit: 5,
  });

  return (
    <main className="page-shell">
      <header className="page-header">
        <div className="eyebrow">Organização pessoal</div>

        <h1>Gerenciador de Tarefas</h1>

        <p>Organize e acompanhe suas atividades.</p>

        <Link href="/tarefas/nova" className="primary-button">
          + Nova tarefa
        </Link>
      </header>

      <section className="panel">
        <div className="panel-heading">
          <h2>Minhas tarefas</h2>
          <p>Visualize e gerencie suas atividades cadastradas.</p>
        </div>

        <TaskList initialPage={initialPage} status={status} />
      </section>
    </main>
  );
}
