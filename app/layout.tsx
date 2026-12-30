import type { Metadata } from "next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "modern-normalize/modern-normalize.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meetly — афіша IT-мітапів",
  description: "IT-мітапи для розробників і дизайнерів",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" data-theme="dark">
      <body>
        <NuqsAdapter>
          <main>{children}</main>
        </NuqsAdapter>
      </body>
    </html>
  );
}
