"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface Tanque {
  id: string;
  codigo: string;
  saldoActual: number;
  capacidadMaxima: number;
}

export default function DashboardPage() {
  const [totems, setTotems] = useState<Tanque[]>([]);
  const [totemSeleccionado, setTotemSeleccionado] = useState("");
  const [datosTotem, setDatosTotem] = useState<Tanque | null>(null);

  // 1. Cargar la lista de Tótems al entrar a la página
  useEffect(() => {
    const obtenerTotems = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:3000/tanques", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setTotems(data);
          if (data.length > 0) {
            setTotemSeleccionado(data[0].id); // Seleccionamos el primero por defecto
          }
        }
      } catch (error) {
        toast.error("Error al cargar los tótems");
      }
    };
    obtenerTotems();
  }, []);

  // 2. Cada vez que el Jefe cambie el Tótem en el select, traemos sus datos frescos
  useEffect(() => {
    if (!totemSeleccionado) return;

    const obtenerDatosDelTotem = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:3000/tanques/${totemSeleccionado}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setDatosTotem(data);
        }
      } catch (error) {
        toast.error("Error al cargar los datos del tótem");
      }
    };
    obtenerDatosDelTotem();
    
    // Opcional: Refrescar los datos cada 10 segundos para que sea "En tiempo real"
    const intervalo = setInterval(obtenerDatosDelTotem, 10000);
    return () => clearInterval(intervalo);
    
  }, [totemSeleccionado]); // <-- Este Effect se dispara cuando totemSeleccionado cambia

  // Calculamos el porcentaje para la barra visual
  const porcentajeLlenado = datosTotem 
    ? ((datosTotem.saldoActual / datosTotem.capacidadMaxima) * 100).toFixed(1) 
    : 0;

  return (
    <div className="max-w-5xl mx-auto">
      
      {/* CABECERA Y FILTRO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-wide text-slate-100">Dashboard Principal</h2>
          <p className="text-slate-400 text-sm mt-1">Monitoreo de saldos en tiempo real</p>
        </div>

        {/* SELECTOR DE TÓTEM PARA EL REPORTE */}
        <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2 shadow-lg min-w-[250px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">
            Filtrar por Tótem
          </label>
          <select
            value={totemSeleccionado}
            onChange={(e) => setTotemSeleccionado(e.target.value)}
            className="w-full bg-transparent text-slate-200 font-bold outline-none cursor-pointer"
          >
            {totems.map(t => (
              <option key={t.id} value={t.id} className="bg-[#1e293b]">
                {t.codigo}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* TARJETAS DE INDICADORES */}
      {datosTotem ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 shadow-lg border-t-4 border-blue-500">
            <p className="text-sm font-medium text-slate-400 mb-1">Saldo Actual</p>
            <p className="text-4xl font-black text-slate-100">{datosTotem.saldoActual} <span className="text-lg text-slate-500">Gls</span></p>
          </div>

          <div className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 shadow-lg border-t-4 border-slate-500">
            <p className="text-sm font-medium text-slate-400 mb-1">Capacidad Máxima</p>
            <p className="text-4xl font-black text-slate-100">{datosTotem.capacidadMaxima} <span className="text-lg text-slate-500">Gls</span></p>
          </div>

          <div className="bg-[#1e293b] p-6 rounded-xl border border-slate-700 shadow-lg border-t-4 border-amber-500">
            <p className="text-sm font-medium text-slate-400 mb-1">Estado de Llenado</p>
            <p className="text-4xl font-black text-amber-400">{porcentajeLlenado}%</p>
            
            {/* Barra de progreso visual */}
            <div className="w-full bg-slate-800 rounded-full h-2.5 mt-4">
              <div 
                className="bg-amber-500 h-2.5 rounded-full transition-all duration-1000" 
                style={{ width: `${porcentajeLlenado}%` }}
              ></div>
            </div>
          </div>

        </div>
      ) : (
        <div className="text-center py-20 text-slate-400 animate-pulse">
          Cargando datos del panel...
        </div>
      )}

    </div>
  );
}