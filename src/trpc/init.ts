import { initTRPC } from "@trpc/server";

// Contexto compartilhado entre os procedimentos
export const createTRPCContext = async (opts: {
  headers: Headers;
}) => {
  return {
    headers: opts.headers,
  };
};

// Inicialização do tRPC
const t = initTRPC
  .context<Awaited<ReturnType<typeof createTRPCContext>>>()
  .create();

// Exportamos apenas os recursos que serão utilizados
export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;