import "./globals.css";
import type { Metadata } from "next";
import { TRPCProviderWrapper } from "@/trpc/client";

export const metadata: Metadata = {
  title: "Gerenciador de Tarefas",
  description: "Aplicação para gerenciamento de tarefas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <TRPCProviderWrapper>
          {children}
        </TRPCProviderWrapper>
      </body>
    </html>
  );
}
