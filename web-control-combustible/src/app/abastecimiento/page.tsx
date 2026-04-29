"use client";
import { useState } from "react";
import { toast } from "sonner";

export default function AbastecimientoPage() {
  const [cantidad, setCantidad] = useState("");

  const manejarAbastecimiento = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("http://localhost:3000/tanques/1/abastecimientos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cantidad: Number(cantidad) }),
    });

    if (res.ok) {
      setCantidad("");
      toast.success("Ingreso de combustible registrado en inventario");
    } else {
      toast.error("No se pudo registrar el ingreso");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold tracking-wide mb-6">Módulo de Almacén: Ingreso de Combustible</h2>
      <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-green-500">
        <form onSubmit={manejarAbastecimiento} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad a ingresar (Galones)</label>
            <input 
              type="number" 
              value={cantidad} 
              onChange={(e) => setCantidad(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 text-black focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="0.00"
              required 
            />
          </div>
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg">
            Confirmar Abastecimiento
          </button>
        </form>
      </div>
    </div>
  );
}