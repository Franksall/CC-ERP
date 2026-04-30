"use client";
import { useState } from "react";
import { toast } from "sonner";
import { useTanque } from "../../../context/TanqueContext"; // <-- 1. Importamos el contexto del Tótem

export default function DespachoPage() {
  const [manifiestoId, setManifiestoId] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [placaTrailer, setPlacaTrailer] = useState(""); // <-- NUEVO: Estado para el Tráiler
  
  // <-- 2. Leemos qué Tótem está seleccionado en la barra lateral
  const { tanqueSeleccionado } = useTanque(); 

  const manejarDespacho = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!tanqueSeleccionado) {
      toast.error("Por favor, selecciona un Tótem en el panel lateral primero.");
      return;
    }

    try {
      // 1. Sacamos el Pase VIP de la memoria del navegador
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error("Sesión expirada o no iniciada. Por favor, vuelve a iniciar sesión.");
        return;
      }

      // 2. Enviamos el despacho al Tótem correcto CON EL TOKEN
      const res = await fetch(`http://localhost:3000/tanques/${tanqueSeleccionado}/despachos`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` // <-- ¡AQUÍ ENTRA EL GUARDIA!
        },
        body: JSON.stringify({ 
          cantidad: Number(cantidad),
          manifiestoId: manifiestoId,
          placaTrailer: placaTrailer 
        }),
      });

      if (res.ok) {
        setCantidad("");
        setManifiestoId("");
        setPlacaTrailer("");
        toast.success(`¡Combustible despachado al Tráiler ${placaTrailer} con éxito!`);
      } else {
        const errorData = await res.json();
        const mensaje = Array.isArray(errorData.message) ? errorData.message.join(" \n") : errorData.message;
        toast.error(`Acción bloqueada:\n${mensaje}`);
      }
    } catch (error) {
      toast.error("Error de conexión con el servidor");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold tracking-wide mb-6">Módulo de Operaciones: Despacho a Tráilers</h2>
      
      <div className="bg-white p-8 rounded-xl shadow-md border-t-4 border-red-500">
        
        {/* Indicador del Tótem Activo */}
        <div className="mb-6 p-4 bg-slate-100 rounded-lg flex items-center justify-between border border-slate-200">
          <span className="text-slate-600 font-medium">Extrayendo combustible de:</span>
          <span className="bg-slate-800 text-white px-3 py-1 rounded font-bold tracking-wider uppercase">
            Tótem ID: {tanqueSeleccionado}
          </span>
        </div>

        <form onSubmit={manejarDespacho} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Campo: Manifiesto */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">ID Manifiesto Autorizado</label>
              <input 
                type="text" 
                value={manifiestoId} 
                onChange={(e) => setManifiestoId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 text-black focus:ring-2 focus:ring-red-500 outline-none uppercase font-mono"
                placeholder="Ej. M-025"
                required 
              />
            </div>

            {/* NUEVO Campo: Placa del Tráiler */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Placa del Tráiler</label>
              <input 
                type="text" 
                value={placaTrailer} 
                onChange={(e) => setPlacaTrailer(e.target.value.toUpperCase())}
                className="w-full border border-gray-300 rounded-lg p-3 text-black focus:ring-2 focus:ring-red-500 outline-none uppercase font-mono"
                placeholder="Ej. V8A-999"
                required 
              />
            </div>
            
            {/* Campo: Galones */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Volumen a despachar (Litros)</label>
              <input 
                type="number" 
                value={cantidad} 
                onChange={(e) => setCantidad(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 text-black focus:ring-2 focus:ring-red-500 outline-none text-lg"
                placeholder="0.00"
                step="0.01"
                required 
              />
            </div>
          </div>

          <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-lg py-4 rounded-lg transition-all shadow-lg mt-4 flex justify-center items-center gap-2">
            📤 Registrar Salida de Combustible
          </button>
        </form>
      </div>
    </div>
  );
}