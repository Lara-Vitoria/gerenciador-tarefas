export interface Task {
  id: string;
  titulo: string;
  descricao?: string;
  dataCriacao: number;
}

// Armazenamento temporário em memória
const globalForTasks = globalThis as typeof globalThis & {
  tasks?: Task[];
};

// Inicializa o array apenas uma vez
export const tasks = globalForTasks.tasks ??= [];