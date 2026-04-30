"use client";
import { useState,useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Toaster } from "sonner";
import SelectorBus from "./SelectorBus";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [sidebarAbierta, setSidebarAbierta] = useState(true);
  const [usuario, setUsuario] = useState<{ nombre: string; rol: string } | null>(null); 
  const router = useRouter();
  useEffect(() => {
    // 1. Verificamos si estamos en el cliente (navegador)
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("usuario");
      const token = localStorage.getItem("token");

      // 2. Si no hay token, redirigimos al login (Protección básica de ruta)
      if (!token) {
        router.push("/");
        return;
      }

      // 3. Si hay usuario guardado, lo cargamos en el estado
      if (storedUser) {
        setUsuario(JSON.parse(storedUser));
      }
    }
  }, [router]);
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    router.push("/");
  };

  return (
    <div className="h-screen flex bg-[#0f172a] text-slate-200 overflow-hidden">
      
      {/* 1. BARRA LATERAL (SIDEBAR) CORREGIDA */}
      <aside 
        className={`${sidebarAbierta ? 'w-[280px]' : 'w-0'} 
        transition-all duration-300 ease-in-out bg-[#1e293b] border-r border-slate-700/50 shadow-2xl z-30 shrink-0 relative overflow-hidden`}
      >
        {/* Envoltorio interno con ancho fijo. Actúa como una máscara para que el texto no se aplaste al cerrar */}
        <div className="w-[280px] h-full flex flex-col absolute top-0 left-0">
          
          {/* Cabecera / Logo */}
          <div className="p-6 bg-[#0f172a]/50 border-b border-slate-700/50 flex items-center gap-3">
            <div className="bg-blue-600 text-white font-black text-xl w-10 h-10 flex items-center justify-center rounded-lg shadow-lg shadow-blue-500/30">
              CC
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-wide text-slate-100">HAGMENSA</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Control Combustible</p>
            </div>
          </div>

          {/* Selector de Tótem */}
          <div className="bg-[#1e293b] border-b border-slate-700/50">
            <SelectorBus />
          </div>

          {/* Menú de Navegación */}
          <nav className="flex-1 overflow-y-auto py-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
            
            <div className="px-4">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 ml-2">General</p>
              <Link href="/inicio" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-blue-600/20 transition-all group">
                <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-blue-500/30 transition-colors shadow-sm">📊</div>
                <span className="text-sm font-medium">Dashboard Principal</span>
              </Link>
            </div>

            <div className="px-4">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 ml-2">Operaciones</p>
              <div className="space-y-1">
                <Link href="/abastecimiento" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-green-600/20 transition-all group">
                  <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-green-500/30 transition-colors shadow-sm">📥</div>
                  <span className="text-sm font-medium">Registrar Ingreso</span>
                </Link>
                <Link href="/despacho" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-red-600/20 transition-all group">
                  <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-red-500/30 transition-colors shadow-sm">📤</div>
                  <span className="text-sm font-medium">Despachar Tráiler</span>
                </Link>
              </div>
            </div>

            <div className="px-4">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 ml-2">Auditoría</p>
              <Link href="/historial" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-purple-600/20 transition-all group">
                <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-purple-500/30 transition-colors shadow-sm">📋</div>
                <span className="text-sm font-medium">Historial Movimientos</span>
              </Link>
            </div>
            <div className="px-4">
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 ml-2">Administración</p>
              <Link href="/administracion" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-amber-600/20 transition-all group">
                <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-amber-500/30 transition-colors shadow-sm">🛡️</div>
                <span className="text-sm font-medium">Gestión Manifiestos</span>
              </Link>
            </div>

          </nav>
        </div>
      </aside>

      {/* 2. ÁREA PRINCIPAL Y BARRA SUPERIOR */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#0f172a] relative">
        
        {/* BARRA SUPERIOR (HEADER) */}
        <header className="h-16 bg-[#0f172a] border-b border-slate-700/50 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center gap-6">
            
            {/* Botón Hamburguesa */}
            <button 
              onClick={() => setSidebarAbierta(!sidebarAbierta)} 
              className="p-2 bg-[#1e293b] rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>

            {/* Barra de Búsqueda */}
            <div className="relative hidden md:block">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </span>
              <input 
                type="text" 
                placeholder="Buscar placa, ID de manifiesto..." 
                className="bg-[#1e293b] border border-slate-700 text-slate-200 text-sm rounded-full pl-10 pr-4 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-slate-500" 
              />
            </div>

          </div>

          {/* Iconos de la derecha */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            </button>
            
            {/* Información del Usuario y Logout */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-200">
                  {usuario ? usuario.nombre : "Cargando..."}
                </p>
                <p className="text-xs text-slate-400">
                  {usuario ? usuario.rol : ""}
                </p>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-sm font-bold text-blue-400 shadow-lg">
                {/* Calcula las iniciales: Ej: "EL JEFE" -> "EJ" */}
                {usuario ? usuario.nombre.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase() : "U"}
              </div>
              
              {/* Botón de Cerrar Sesión */}
              <button 
                onClick={handleLogout}
                className="ml-2 p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                title="Cerrar Sesión"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* Brillo decorativo */}
        <div className="absolute top-16 left-0 w-full h-32 bg-gradient-to-b from-blue-900/10 to-transparent pointer-events-none"></div>

        {/* CONTENIDO DE LAS PÁGINAS */}
        <main className="flex-1 overflow-y-auto p-10 z-10">
          {children}
        </main>
      </div>

      <Toaster richColors position="top-right" theme="dark" /> 
    </div>
  );
}