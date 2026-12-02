import { headers } from "next/headers";
import { createCallerFactory, createTRPCContext } from "./init";
import { appRouter } from "./routers/_app";

export async function createCaller() {
  return createCallerFactory(appRouter)(
    await createTRPCContext({
      headers: await headers(),
    })
  );
}
