"use client";
import { useEffect, useState } from "react";
import { useTanque } from "../context/TanqueContext";

export default function SelectorBus() {
  const [tanques, setTanques] = useState<any[]>([]);
  const { tanqueSeleccionado, setTanqueSeleccionado } = useTanque();

  useEffect(() => {
    // Traemos la lista de Tótems (Tanques Móviles) de la base de datos
    fetch("http://localhost:3000/tanques")
      .then((res) => res.json())
      .then((data) => {
        setTanques(data);
        // Si hay tótems y aún no hemos seleccionado ninguno, elegimos el primero por defecto
        if (data.length > 0 && !tanqueSeleccionado) {
          setTanqueSeleccionado(data[0].id.toString());
        }
      })
      .catch((err) => console.error("Error al cargar los tótems:", err));
  }, [tanqueSeleccionado, setTanqueSeleccionado]);

  return (
    <div className="px-6 py-4">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">
        UNIDAD ACTIVA
      </label>
      <select
        className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-blue-500 font-bold tracking-wide appearance-none cursor-pointer"
        value={tanqueSeleccionado || ""}
        onChange={(e) => setTanqueSeleccionado(e.target.value)}
      >
        {tanques.map((t) => (
          <option key={t.id} value={t.id}>
            {/* Formateamos visualmente para que diga TÓTEM en lugar de BUS */}
            ⛽ TÓTEM ID: {t.id}
          </option>
        ))}
      </select>
    </div>
  );
}