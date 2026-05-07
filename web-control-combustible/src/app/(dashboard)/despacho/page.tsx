"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

// Definimos cómo luce un Tanque/Tótem para TypeScript
interface Tanque {
  id: string;
  codigo: string;
  ubicacionActual: string;
}

export default function DespachoPage() {
  const [totems, setTotems] = useState<Tanque[]>([]);
  const [totemSeleccionado, setTotemSeleccionado] = useState("");
  const [manifiestoId, setManifiestoId] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [placaTrailer, setPlacaTrailer] = useState("");
  const [cargando, setCargando] = useState(false);

  // 1. Traer los tótems de la base de datos apenas cargue la página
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
            setTotemSeleccionado(data[0].id);
          }
        }
      } catch (error) {
        toast.error("Error al cargar la lista de tótems");
      }
    };
    obtenerTotems();
  }, []);

  const manejarDespacho = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!totemSeleccionado) {
      toast.error("Debes seleccionar un Tótem primero");
      return;
    }

    setCargando(true);

    try {
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error("Sesión expirada o no iniciada. Por favor, vuelve a iniciar sesión.");
        setCargando(false);
        return;
      }

      // 2. Enviamos el despacho al Tótem seleccionado en el formulario
      const res = await fetch(`http://localhost:3000/tanques/${totemSeleccionado}/despachos`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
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
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold tracking-wide mb-6 text-slate-100">
        Módulo de Operaciones: Despacho a Tráilers
      </h2>
      
      <div className="bg-[#1e293b] p-8 rounded-xl shadow-md border-t-4 border-red-500">
        
        <form onSubmit={manejarDespacho} className="space-y-6">
          
          {/* NUEVO: SELECTOR DE TÓTEM INTENCIONAL */}
          <div className="mb-6 p-4 bg-[#0f172a] rounded-lg border border-slate-700">
            <label className="block text-sm font-bold text-slate-300 mb-2">
              ¿De qué Tótem se extraerá el combustible?
            </label>
            <select
              value={totemSeleccionado}
              onChange={(e) => setTotemSeleccionado(e.target.value)}
              className="w-full bg-[#1e293b] border border-slate-600 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-red-500 outline-none appearance-none font-bold tracking-wider"
              required
              disabled={cargando || totems.length === 0}
            >
              {totems.length === 0 && <option value="">Cargando tótems...</option>}
              {totems.map((totem) => (
                <option key={totem.id} value={totem.id}>
                  TÓTEM ID: {totem.id} | {totem.codigo} - {totem.ubicacionActual}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Campo: Manifiesto */}
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">ID Manifiesto Autorizado</label>
              <input 
                type="text" 
                value={manifiestoId} 
                onChange={(e) => setManifiestoId(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-red-500 outline-none uppercase font-mono placeholder-slate-500"
                placeholder="Ej. M-025"
                required 
                disabled={cargando}
              />
            </div>

            {/* Campo: Placa del Tráiler */}
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-2">Placa del Tráiler</label>
              <input 
                type="text" 
                value={placaTrailer} 
                onChange={(e) => setPlacaTrailer(e.target.value.toUpperCase())}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-red-500 outline-none uppercase font-mono placeholder-slate-500"
                placeholder="Ej. V8A-999"
                required 
                disabled={cargando}
              />
            </div>
            
            {/* Campo: Galones */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-slate-300 mb-2">Volumen a despachar (Galones)</label>
              <input 
                type="number" 
                value={cantidad} 
                onChange={(e) => setCantidad(e.target.value)}
                className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-red-500 outline-none text-lg placeholder-slate-500"
                placeholder="0.00"
                step="0.01"
                min="0.1"
                required 
                disabled={cargando}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={cargando || !totemSeleccionado}
            className={`w-full bg-red-600 hover:bg-red-700 text-white font-black text-lg py-4 rounded-lg transition-all shadow-lg mt-4 flex justify-center items-center gap-2 ${cargando || !totemSeleccionado ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {cargando ? 'Procesando Despacho...' : '📤 Registrar Salida de Combustible'}
          </button>
        </form>
      </div>
    </div>
  );
}