'use client';
import { useEffect, useState } from "react";
// Asegúrate de que esta ruta sea correcta para llegar a tu context
import { useTanque } from "../../../context/TanqueContext"; 

export default function InicioPage() {
  const { tanqueSeleccionado } = useTanque();
  
  // Estados para estadísticas de HOY (Movimientos)
  const [despachosHoy, setDespachosHoy] = useState(0);
  const [volumenEntregado, setVolumenEntregado] = useState(0);

  // NUEVO ESTADO para el ESTADO ACTUAL (Stock)
  const [saldoActual, setSaldoActual] = useState(0);
  
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!tanqueSeleccionado) return;

    setCargando(true);

    // Definimos las dos consultas que necesitamos
    const urlMovimientos = `http://localhost:3000/tanques/${tanqueSeleccionado}/movimientos`;
    const urlDetalleTanque = `http://localhost:3000/tanques/${tanqueSeleccionado}`;

    // Ejecutamos ambas consultas en paralelo para que sea más rápido
    Promise.all([
      fetch(urlMovimientos).then(res => res.json()),
      fetch(urlDetalleTanque).then(res => res.json())
    ])
      .then(([movimientosData, tanqueData]) => {
        // --- 1. PROCESAMOS ESTADÍSTICAS DE HOY (Movimientos) ---
        const fechaHoy = new Date().toDateString();
        const despachosDeHoy = movimientosData.filter((mov: any) => {
          const fechaMovimiento = new Date(mov.fecha).toDateString();
          return fechaMovimiento === fechaHoy && mov.tipo === 'DESPACHO';
        });
        setDespachosHoy(despachosDeHoy.length);
        const totalVolumen = despachosDeHoy.reduce((suma: number, mov: any) => suma + Number(mov.cantidad), 0);
        setVolumenEntregado(totalVolumen);

        // --- 2. PROCESAMOS ESTADO ACTUAL (Tanque) ---
        // Asignamos el saldo real que viene de la base de datos
        setSaldoActual(tanqueData.saldoActual);

        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al cargar datos del Dashboard:", err);
        setCargando(false);
      });
  }, [tanqueSeleccionado]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Principal</h1>
          <p className="text-slate-400 mt-2">Bienvenido al panel de control de Hagmensa Fuel Control.</p>
        </div>
        <span className="bg-slate-800 text-yellow-400 px-4 py-2 rounded-full font-bold text-sm border border-yellow-400/30">
          Viendo datos del Tótem: {tanqueSeleccionado}
        </span>
      </div>

      {/* Tarjetas de resumen dinámicas - Cambiado a grid-cols-4 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* NUEVA TARJETA: SALDO ACTUAL (STOCK) */}
        <div className="bg-[#1e293b] border-2 border-yellow-500 p-6 rounded-2xl shadow-xl transition-transform hover:scale-105">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-yellow-400 text-sm font-semibold">Combustible Disponible</h3>
            <span className="text-2xl">⛽</span>
          </div>
          <p className="text-4xl font-black text-white">
            {cargando ? (
              <span className="animate-pulse text-slate-500">...</span>
            ) : (
              // Asumimos que son Litros, ajusta el texto si son Galones
              `${saldoActual.toFixed(1)} LTS` 
            )}
          </p>
          <p className="text-xs text-slate-400 mt-1">Saldo real en tanque</p>
        </div>

        {/* Tarjetas de estadísticas del día */}
        <div className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl shadow-lg">
          <h3 className="text-slate-400 text-sm font-semibold mb-1">Despachos Hoy</h3>
          <p className="text-3xl font-black text-white">
            {cargando ? <span className="animate-pulse text-slate-500">...</span> : despachosHoy}
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl shadow-lg">
          <h3 className="text-slate-400 text-sm font-semibold mb-1">Volumen Entregado Hoy</h3>
          <p className="text-3xl font-black text-blue-400">
            {cargando ? <span className="animate-pulse text-slate-500">...</span> : `${volumenEntregado.toFixed(1)} LTS`}
          </p>
        </div>

        <div className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl shadow-lg">
          <h3 className="text-slate-400 text-sm font-semibold mb-1">Alertas</h3>
          <p className="text-3xl font-black text-rose-400">0</p>
        </div>

      </div>
    </div>
  );
}