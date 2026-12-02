import type { inferRouterOutputs } from "@trpc/server";
import type { AppRouter } from "./routers/_app";

type RouterOutput = inferRouterOutputs<AppRouter>;

export type Task = RouterOutput["task"]["getPaginated"]["items"][number];
export type PaginatedTasks = RouterOutput["task"]["getPaginated"];
