import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Excel con propuesta",
  description: "Sube un archivo Excel con propuestas para solicitudes publicadas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
      >
        {children}
      </body>
    </html>
  );
}
