import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Propuesta solicitudes",
  description: "Propuesta para solicitudes publicadas",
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
