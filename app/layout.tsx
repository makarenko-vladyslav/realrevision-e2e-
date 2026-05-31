
import type { Metadata } from "next";
import { LocaleProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Орест | Барбершоп у Львові",
  description: "Класичні та сучасні чоловічі стрижки, королівське гоління та догляд за бородою у центрі Львова. Запишіться онлайн.",
  keywords: ["барбершоп львів", "чоловіча стрижка", "стрижка бороди", "орест барбершоп", "barbershop lviv"],
  icons: { icon: '/icon.svg' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Oswald:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-bg-base text-text-main font-body antialiased selection:bg-accent selection:text-bg-base">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
