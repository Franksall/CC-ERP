"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

// Definimos cómo luce un Tanque/Tótem para TypeScript
interface Tanque {
  id: string;
  codigo: string;
  ubicacionActual: string;
}

export default function AbastecimientoPage() {
  const [totems, setTotems] = useState<Tanque[]>([]);
  const [totemSeleccionado, setTotemSeleccionado] = useState("");
  const [cantidad, setCantidad] = useState("");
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
          // Seleccionamos el primer tótem por defecto si la lista no está vacía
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

  const manejarAbastecimiento = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!totemSeleccionado) {
      toast.error("Debes seleccionar un Tótem primero");
      return;
    }

    setCargando(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Tu sesión ha expirado.");
        return;
      }

      // 2. Usamos el Tótem que el usuario eligió en el desplegable
      const res = await fetch(`http://localhost:3000/tanques/${totemSeleccionado}/abastecimientos`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ cantidad: Number(cantidad) }),
      });

      const data = await res.json();

      if (res.ok) {
        setCantidad("");
        toast.success(`Ingreso de ${cantidad} gls registrado correctamente`);
      } else {
        toast.error(data.message || "No se pudo registrar el ingreso");
      }
    } catch (error) {
      toast.error("Error de conexión con el servidor");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold tracking-wide mb-6 text-slate-100">
        Módulo de Almacén: Ingreso de Combustible
      </h2>
      <div className="bg-[#1e293b] p-6 rounded-lg shadow-md border-t-4 border-green-500">
        <form onSubmit={manejarAbastecimiento} className="space-y-6">
          
          {/* NUEVO: SELECTOR DE TÓTEM INTENCIONAL */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              ¿A qué Tótem ingresará el combustible?
            </label>
            <select
              value={totemSeleccionado}
              onChange={(e) => setTotemSeleccionado(e.target.value)}
              className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-green-500 outline-none appearance-none"
              required
              disabled={cargando || totems.length === 0}
            >
              {totems.length === 0 && <option value="">Cargando tótems...</option>}
              {totems.map((totem) => (
                <option key={totem.id} value={totem.id}>
                  {totem.codigo} - {totem.ubicacionActual}
                </option>
              ))}
            </select>
          </div>

          {/* CAMPO DE CANTIDAD */}
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Cantidad a ingresar (Galones)
            </label>
            <input 
              type="number" 
              step="0.01"
              min="0.1"
              value={cantidad} 
              onChange={(e) => setCantidad(e.target.value)}
              className="w-full bg-[#0f172a] border border-slate-700 rounded-lg p-3 text-slate-100 focus:ring-2 focus:ring-green-500 outline-none placeholder-slate-500"
              placeholder="0.00"
              required 
              disabled={cargando}
            />
          </div>

          <button 
            type="submit" 
            disabled={cargando || !totemSeleccionado}
            className={`w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg ${cargando || !totemSeleccionado ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {cargando ? 'Procesando...' : 'Confirmar Abastecimiento'}
          </button>

        </form>
      </div>
    </div>
  );
}