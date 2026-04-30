"use client";
import { useState } from "react";
import { toast } from "sonner";

export default function AdministracionPage() {
  const [codigo, setCodigo] = useState("");
  const [cantidad, setCantidad] = useState("");

  const manejarEmision = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // 1. Sacamos el Pase VIP (Token) de la memoria
      const token = localStorage.getItem("token");
      
      if (!token) {
        toast.error("Sesión expirada. Por favor, vuelve a iniciar sesión.");
        return;
      }

      // 2. Apuntamos a la ruta correcta (/manifiestos) Y enviamos el Token
      const res = await fetch("http://localhost:3000/manifiestos", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ 
          codigo: codigo,
          cantidadAutorizada: Number(cantidad)
        }),
      });

      if (res.ok) {
        setCodigo("");
        setCantidad("");
        toast.success("¡Documento de Manifiesto autorizado exitosamente!");
      } else {
        const errorData = await res.json();
        const mensaje = Array.isArray(errorData.message) ? errorData.message.join(" \n") : errorData.message;
        toast.error(`Error al emitir:\n${mensaje}`);
      }
    } catch (error) {
      toast.error("Error de conexión con el servidor");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold  tracking-wide mb-6">Módulo Administrativo: Gestión de Manifiestos</h2>
      
      <div className="bg-slate-800 p-8 rounded-xl shadow-md text-white border-l-4 border-yellow-400">
        <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
          🛡️ Autorizar Nuevo Documento
        </h3>
        
        <form onSubmit={manejarEmision} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm text-slate-300 mb-1">Código del Documento</label>
            <input 
              type="text" 
              value={codigo} 
              onChange={(e) => setCodigo(e.target.value)}
              className="w-full border border-slate-600 bg-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 text-white placeholder-slate-400 uppercase" 
              placeholder="Ej. M-030"
              required 
            />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-1">Litros Autorizados</label>
            <input 
              type="number" 
              value={cantidad} 
              onChange={(e) => setCantidad(e.target.value)}
              className="w-full border border-slate-600 bg-slate-700 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 text-white placeholder-slate-400" 
              placeholder="0.00"
              required 
            />
          </div>
          <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold py-3 rounded-lg transition-all shadow-lg">
            Emitir Autorización
          </button>
        </form>
      </div>
    </div>
  );
}