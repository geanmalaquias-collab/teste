import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gean Malaquias | RevOps & Growth",
  description:
    "Gean Malaquias — RevOps & Growth Sênior. Estratégia comercial, dados e automação com IA para gerar receita previsível.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
