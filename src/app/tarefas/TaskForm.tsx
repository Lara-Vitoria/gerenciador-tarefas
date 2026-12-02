"use client";

import { useState, useEffect } from "react";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import type { Task } from "@/trpc/types";

interface TaskFormProps {
  task?: Task;
  onCancel?: () => void;
}

export function TaskForm({ task, onCancel }: TaskFormProps) {
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const router = useRouter();

  const [titulo, setTitulo] = useState(task?.titulo ?? "");
  const [descricao, setDescricao] = useState(task?.descricao ?? "");
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    setTitulo(task?.titulo ?? "");
    setDescricao(task?.descricao ?? "");
  }, [task]);

  const createTask = useMutation(
    trpc.task.create.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: trpc.task.getPaginated.infiniteQueryKey(),
        });

        router.push("/tarefas?status=created");
      },
    })
  );

  const updateTask = useMutation(
    trpc.task.update.mutationOptions({
      onSuccess: async () => {
        await queryClient.invalidateQueries({
          queryKey: trpc.task.getPaginated.infiniteQueryKey(),
        });

        router.push("/tarefas?status=updated");
      },
    })
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const tituloNormalizado = titulo.trim();

    if (!tituloNormalizado) {
      setValidationError("O título da tarefa é obrigatório.");
      return;
    }

    setValidationError("");

    if (task) {
      updateTask.mutate({
        id: task.id,
        titulo: tituloNormalizado,
        descricao: descricao.trim() || undefined,
      });
    } else {
      createTask.mutate({
        titulo: tituloNormalizado,
        descricao: descricao.trim() || undefined,
      });
    }
  }

  const isPending = createTask.isPending || updateTask.isPending;

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-field">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          value={titulo}
          onChange={(event) => setTitulo(event.target.value)}
          placeholder="Ex.: Finalizar documentação"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="descricao">Descrição</label>
        <textarea
          id="descricao"
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
          placeholder="Descreva os detalhes da tarefa..."
          rows={4}
        />
      </div>

      {validationError && (
        <p className="feedback feedback-error" role="alert">
          {validationError}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" className="primary-button" disabled={isPending}>
          {isPending
            ? "Salvando..."
            : task
              ? "Salvar alterações"
              : "Criar tarefa"}
        </button>

        {task && (
          <button
            type="button"
            className="secondary-button"
            onClick={onCancel ?? (() => router.back())}
          >
            Cancelar
          </button>
        )}
      </div>

      {createTask.isError && (
        <p className="feedback feedback-error" role="alert">
          Erro ao criar tarefa: {createTask.error.message}
        </p>
      )}

      {updateTask.isError && (
        <p className="feedback feedback-error" role="alert">
          Erro ao atualizar tarefa: {updateTask.error.message}
        </p>
      )}
    </form>
  );
}
