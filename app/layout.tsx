import type { Metadata } from "next";
import "modern-normalize/modern-normalize.css";
import "./globals.css";

// Задача 1. Додайте Header і Footer навколо <main>.
// Задача 3. Обгорніть вміст <body> у NuqsAdapter з nuqs/adapters/next/app.

export const metadata: Metadata = {
  title: "Meetly — афіша IT-мітапів",
  description: "Онлайн і офлайн IT-мітапи для розробників і дизайнерів",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" data-theme="dark">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
