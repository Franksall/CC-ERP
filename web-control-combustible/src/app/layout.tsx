import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TanqueProvider } from "../context/TanqueContext";
import MainLayout from "../components/MainLayout"; // <-- Importamos tu nuevo diseño

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Control de Combustible Hagmensa",
  description: "Sistema empresarial de gestión de combustible",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body>
        <TanqueProvider>
          {/* Usamos el nuevo componente interactivo para envolver las páginas */}
          <MainLayout>
            {children}
          </MainLayout>
        </TanqueProvider>
      </body>
    </html>
  );
}