"use client";

import { Fragment, useState, useEffect, useRef } from "react";
import { useTRPC } from "@/trpc/client";
import {
  useMutation,
  useInfiniteQuery,
  useQueryClient,
} from "@tanstack/react-query";

import Link from "next/link";
import type { PaginatedTasks } from "@/trpc/types";

interface TaskListProps {
  initialPage: PaginatedTasks;
  status?: string;
}

interface Feedback {
  type: "success" | "error";
  message: string;
}

export function TaskList({ initialPage, status }: TaskListProps) {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const [expandedTask, setExpandedTask] = useState<string | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const observerTarget = useRef<HTMLDivElement | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(() => {
    if (status === "created") {
      return {
        type: "success",
        message: "Tarefa criada com sucesso!",
      };
    }

    if (status === "updated") {
      return {
        type: "success",
        message: "Tarefa atualizada com sucesso!",
      };
    }

    return null;
  });

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    ...trpc.task.getPaginated.infiniteQueryOptions(
      {
        limit: 5,
      },
      {
        getNextPageParam: (lastPage) => lastPage.nextCursor,
      }
    ),
    initialPageParam: 0,
    initialData: {
      pages: [initialPage],
      pageParams: [0],
    },
  });

  useEffect(() => {
    const target = observerTarget.current;

    if (!target || !hasNextPage || isFetchingNextPage) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      {
        threshold: 1,
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    if (!feedback) return;

    const timeout = window.setTimeout(() => {
      setFeedback(null);
    }, 4000);

    return () => window.clearTimeout(timeout);
  }, [feedback]);

  const deleteTask = useMutation(
    trpc.task.delete.mutationOptions({
      onSuccess: async (deletedTask) => {
        await queryClient.invalidateQueries({
          queryKey: trpc.task.getPaginated.infiniteQueryKey(),
        });

        setExpandedTask(null);
        setDeletingTaskId(null);

        setFeedback({
          type: "success",
          message: `Tarefa "${deletedTask.titulo}" excluída com sucesso!`,
        });
      },

      onError: (error) => {
        setDeletingTaskId(null);

        setFeedback({
          type: "error",
          message: `Erro ao excluir tarefa: ${error.message}`,
        });
      },
    })
  );

  if (isLoading) {
    return <p>Carregando tarefas...</p>;
  }

  if (error) {
    return <p>Erro ao carregar tarefas: {error.message}</p>;
  }

  return (
    <div>
      {feedback && (
        <p
          className={`feedback feedback-${feedback.type}`}
          role={feedback.type === "error" ? "alert" : "status"}
        >
          {feedback.message}
        </p>
      )}

      {!data || data.pages.every((page) => page.items.length === 0) ? (
        <div className="empty-state">
          <p>Nenhuma tarefa cadastrada.</p>
          <span>Comece adicionando sua primeira tarefa.</span>
        </div>
      ) : (
        <div className="table-container">
          <table className="task-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Título</th>
                <th>ID</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {data.pages.flatMap((page) => page.items).map((task) => {
                const isExpanded = expandedTask === task.id;
                const isDeleting = deletingTaskId === task.id;

                return (
                  <Fragment key={task.id}>
                    <tr className="task-row">
                      <td className="task-date">
                        {new Date(task.dataCriacao).toLocaleDateString(
                          "pt-BR"
                        )}
                      </td>

                      <td>
                        {task.titulo}
                      </td>

                      <td>
                        <span className="task-id" title={task.id}>
                          {task.id}
                        </span>
                      </td>

                      <td>
                        <div className="task-actions">
                          <button
                            type="button"
                            className="action-button expand-button"
                            aria-expanded={isExpanded}
                            aria-label={isExpanded ? "Ocultar descrição" : "Mostrar descrição"}
                            onClick={() =>
                              setExpandedTask(isExpanded ? null : task.id)
                            }
                          >
                            {isExpanded ? "Fechar" : "Detalhes"}
                          </button>

                          <Link
                            href={`/tarefas/${task.id}`}
                            className="action-button edit-button"
                          >
                            Editar
                          </Link>

                          <button
                            className="action-button delete-button"
                            onClick={() => {
                              if (
                                window.confirm("Deseja realmente excluir esta tarefa?")
                              ) {
                                setFeedback(null);
                                setDeletingTaskId(task.id);
                                deleteTask.mutate({ id: task.id });
                              }
                            }}
                            disabled={deleteTask.isPending}
                          >
                            {isDeleting ? "Excluindo..." : "Excluir"}
                          </button>
                        </div>
                      </td>
                    </tr>

                    {isExpanded && (
                      <tr className="details-row">
                        <td colSpan={4}>
                          <div className="task-details">
                            <h3>Descrição</h3>
                            <p>
                              {task.descricao ||
                                "Esta tarefa não possui descrição."}
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {hasNextPage && (
        <div
          ref={observerTarget}
          style={{ height: "20px" }}
        />
      )}

      {isFetchingNextPage && (
        <p className="feedback">Carregando mais tarefas...</p>
      )}

      {!hasNextPage && data.pages.some((page) => page.items.length > 0) && (
        <p className="feedback">Todas as tarefas foram carregadas.</p>
      )}
    </div>
  );
}
