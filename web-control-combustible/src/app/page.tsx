"use client";
import { useEffect, useState } from "react";
import { useTanque } from "../context/TanqueContext"; 

export default function DashboardPage() {
  const [tanque, setTanque] = useState<any>(null);
  const { tanqueSeleccionado } = useTanque(); 

  useEffect(() => {
    if (!tanqueSeleccionado) return; 
    fetch(`http://localhost:3000/tanques/${tanqueSeleccionado}`)
      .then((res) => res.json())
      .then((data) => setTanque(data));
  }, [tanqueSeleccionado]);

  return (
    <div className="flex flex-col space-y-6 text-white pb-10">
      
      {/* CABECERA ELEGANTE */}
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-2xl font-bold tracking-wide">Dashboard de Operaciones</h2>
          <p className="text-sm text-slate-400 mt-1">
            Resumen en tiempo real del <span className="text-blue-400 font-semibold">TÓTEM {tanqueSeleccionado}</span>
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-slate-400 font-medium">Estado: <span className="text-green-400">En Línea</span></span>
        </div>
      </div>

      {/* FILA 1: TARJETAS DE MÉTRICAS (Kpis) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Tarjeta 1 */}
        <div className="bg-[#151e32] p-6 rounded-xl border border-slate-700/50 shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-blue-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <h3 className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Saldo Actual</h3>
          <div className="flex items-end space-x-2">
            <span className="text-4xl font-bold text-white">{tanque ? tanque.saldoActual : '...'}</span>
            <span className="text-sm text-blue-400 font-medium mb-1 border-b border-blue-400/30 pb-0.5">Litros</span>          </div>
          <div className="mt-4 text-xs text-emerald-400 flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
            Operativo
          </div>
        </div>

        {/* Tarjeta 2 */}
        <div className="bg-[#151e32] p-6 rounded-xl border border-slate-700/50 shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-purple-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <h3 className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">Capacidad Máxima</h3>
          <div className="flex items-end space-x-2">
            <span className="text-4xl font-bold text-white">{tanque ? tanque.capacidadMaxima : '...'}</span>
            <span className="text-sm text-purple-400 font-medium mb-1 border-b border-purple-400/30 pb-0.5">Galones</span>
          </div>
          <div className="mt-4 text-xs text-slate-500 flex items-center">
            Límite estructural del Tótem
          </div>
        </div>

        {/* Tarjeta 3 */}
        <div className="bg-[#151e32] p-6 rounded-xl border border-slate-700/50 shadow-lg relative overflow-hidden group">
          <div className="absolute right-0 top-0 w-24 h-24 bg-rose-500/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <h3 className="text-xs text-slate-400 uppercase tracking-widest font-semibold mb-2">% Disponibilidad</h3>
          <div className="flex items-end space-x-2">
            <span className="text-4xl font-bold text-white">
              {tanque ? ((tanque.saldoActual / tanque.capacidadMaxima) * 100).toFixed(1) : '...'}
            </span>
            <span className="text-sm text-rose-400 font-medium mb-1">%</span>
          </div>
          {/* Barra de progreso visual */}
          <div className="w-full bg-slate-800 h-1.5 mt-4 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-rose-500 to-orange-400 h-full rounded-full" 
              style={{ width: `${tanque ? (tanque.saldoActual / tanque.capacidadMaxima) * 100 : 0}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* FILA 2: ESTRUCTURA PARA GRÁFICOS (Como en tu imagen 3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Panel Izquierdo (Gráfico de Líneas) */}
        <div className="lg:col-span-2 bg-[#151e32] p-6 rounded-xl border border-slate-700/50 shadow-lg flex flex-col min-h-[300px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm text-slate-300 font-semibold uppercase tracking-wider">Flujo de Despachos Semanal</h3>
            <button className="text-slate-500 hover:text-white transition-colors">•••</button>
          </div>
          {/* Aquí iría un componente como Recharts, por ahora ponemos un placeholder elegante */}
          <div className="flex-1 flex items-center justify-center border border-dashed border-slate-700 rounded-lg bg-slate-800/30">
            <p className="text-slate-500 text-sm font-medium">Área reservada para gráfico de área (Recharts/Chart.js)</p>
          </div>
        </div>

        {/* Panel Derecho (Gráfico Circular / Donut) */}
        <div className="bg-[#151e32] p-6 rounded-xl border border-slate-700/50 shadow-lg flex flex-col min-h-[300px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm text-slate-300 font-semibold uppercase tracking-wider">Distribución</h3>
            <button className="text-slate-500 hover:text-white transition-colors">•••</button>
          </div>
          <div className="flex-1 flex items-center justify-center border border-dashed border-slate-700 rounded-lg bg-slate-800/30">
            <p className="text-slate-500 text-sm font-medium text-center px-4">Área reservada para gráfico circular</p>
          </div>
        </div>
      </div>

    </div>
  );
}