import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Pumara SA",
  description: "Listado de solicitudes publicadas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <section>
          <Header/>
        </section>
        {children}
      </body>
    </html>
  );
}
