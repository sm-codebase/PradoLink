import "@repo/ui/styles.css";
import "./globals.css";
import type { Metadata } from "next";
import { Header } from "../../../packages/ui/src/components/header";



export const metadata: Metadata = {
  title: "Prado Calçados",
  description: "Prazer em calçar",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">

      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
