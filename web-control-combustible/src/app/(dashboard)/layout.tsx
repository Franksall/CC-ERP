import { TanqueProvider } from "../../context/TanqueContext";
import MainLayout from "../../components/MainLayout"; 

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <TanqueProvider>
      {/* Usamos el nuevo componente interactivo para envolver las páginas */}
      <MainLayout>
        {children}
      </MainLayout>
    </TanqueProvider>
  );
}