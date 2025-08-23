import type { Metadata } from "next";
import { PropuestaProvider } from "../context/propuestaContext";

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
    <PropuestaProvider>
      {children}
    </PropuestaProvider>
  );
}
