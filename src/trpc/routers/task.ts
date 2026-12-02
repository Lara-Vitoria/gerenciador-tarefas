import { z } from "zod";
import { TRPCError } from "@trpc/server";

import { createTRPCRouter, baseProcedure } from "../init";
import { tasks } from "@/server/db/tasks";

const createTaskSchema = z.object({
  titulo: z.string()
    .trim()
    .min(1, "O título é obrigatório"),

  descricao: z.string().optional(),
});

const updateTaskSchema = createTaskSchema.extend({
  id: z.string().min(1, "ID obrigatório"),
});

export const taskRouter = createTRPCRouter({
  create: baseProcedure
    .input(createTaskSchema)
    .mutation(({ input }) => {
      const newTask = {
        id: crypto.randomUUID(),
        titulo: input.titulo,
        descricao: input.descricao,
        dataCriacao: Date.now(),
      };

      tasks.push(newTask);

      return newTask;
    }),

  getPaginated: baseProcedure
    .input(
      z.object({
        cursor: z.number().int().min(0).default(0),
        limit: z.number().int().min(1).max(50).default(5),
      })
    )
    .query(({ input }) => {
      const { cursor, limit } = input;

      const items = tasks.slice(cursor, cursor + limit);

      const nextCursor =
        cursor + items.length < tasks.length
          ? cursor + items.length
          : undefined;

      return {
        items,
        nextCursor,
      };
    }),

  update: baseProcedure
    .input(updateTaskSchema)
    .mutation(({ input }) => {
      const taskIndex = tasks.findIndex(
        (task) => task.id === input.id
      );

      if (taskIndex === -1) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Tarefa não encontrada.",
        });
      }

      tasks[taskIndex] = {
        ...tasks[taskIndex],
        titulo: input.titulo,
        descricao: input.descricao,
      };

      return tasks[taskIndex];
    }),

  delete: baseProcedure
    .input(
      z.object({
        id: z.string().min(1, "ID obrigatório"),
      })
    )
    .mutation(({ input }) => {
      const taskIndex = tasks.findIndex(
        (task) => task.id === input.id
      );

      if (taskIndex === -1) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Tarefa não encontrada.",
        });
      }

      const deletedTask = tasks.splice(taskIndex, 1);

      return deletedTask[0];
    }),

  getById: baseProcedure
    .input(
      z.object({
        id: z.string().min(1, "ID obrigatório"),
      })
    )
    .query(({ input }) => {
      const task = tasks.find((task) => task.id === input.id);

      if (!task) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Tarefa não encontrada.",
        });
      }

      return task;
    }),
});
