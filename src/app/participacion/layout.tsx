import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Participaciones",
  description: "Listado de participaciones realizadas por los proveedores",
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
