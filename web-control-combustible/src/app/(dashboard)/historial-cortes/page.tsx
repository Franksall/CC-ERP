"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function HistorialCortesPage() {
  const [totems, setTotems] = useState<any[]>([]);
  const [totemSeleccionado, setTotemSeleccionado] = useState("");
  const [cortes, setCortes] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  // 1. Cargar la lista de Tótems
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
          if (data.length > 0) setTotemSeleccionado(data[0].id);
        }
      } catch (error) {
        toast.error("Error al cargar los tótems");
      }
    };
    obtenerTotems();
  }, []);

  // 2. Traer el historial de cortes cuando cambie el Tótem
  useEffect(() => {
    if (!totemSeleccionado) return;

    setCargando(true);
    const token = localStorage.getItem("token");

    fetch(`http://localhost:3000/cortes/tanque/${totemSeleccionado}`, {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Fallo la petición");
        return res.json();
      })
      .then((data) => {
        setCortes(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al traer cortes:", err);
        setCortes([]);
        setCargando(false);
      });
  }, [totemSeleccionado]);

  return (
    <div className="max-w-6xl mx-auto pb-10">
      
      {/* CABECERA Y SELECTOR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-wide text-slate-100">Auditoría: Historial de Cortes</h2>
          <p className="text-slate-400 text-sm mt-1">Registro de cuadres, mermas y sobrantes</p>
        </div>
        
        <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2 shadow-lg min-w-[250px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">
            Revisar Tótem
          </label>
          <select
            value={totemSeleccionado}
            onChange={(e) => setTotemSeleccionado(e.target.value)}
            className="w-full bg-transparent text-slate-200 font-bold outline-none cursor-pointer"
            disabled={totems.length === 0}
          >
            {totems.length === 0 && <option value="">Cargando...</option>}
            {totems.map(t => (
              <option key={t.id} value={t.id} className="bg-[#1e293b]">
                {t.codigo}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {/* TABLA DE AUDITORÍA */}
      <div className="bg-[#1e293b] rounded-xl border border-slate-700 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="text-xs text-slate-400 uppercase bg-[#0f172a] border-b border-slate-700">
              <tr>
                <th className="px-6 py-4 font-bold">Fecha y Hora</th>
                <th className="px-6 py-4 font-bold">ID Corte</th>
                <th className="px-6 py-4 font-bold">Saldo Sistema</th>
                <th className="px-6 py-4 font-bold">Lectura Surtidor</th>
                <th className="px-6 py-4 font-bold">Diferencia</th>
                <th className="px-6 py-4 font-bold">Estado Auditoría</th>
              </tr>
            </thead>
            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-500 animate-pulse">
                    Cargando auditorías...
                  </td>
                </tr>
              ) : cortes.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-slate-500">
                    No hay cortes de control registrados para este Tótem.
                  </td>
                </tr>
              ) : (
                cortes.map((corte) => (
                  <tr key={corte.id} className="border-b border-slate-800 hover:bg-[#1a2333] transition-colors">
                    <td className="px-6 py-4 font-medium whitespace-nowrap">
                      {new Date(corte.fecha).toLocaleString('es-PE')}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500">
                      {corte.id}
                    </td>
                    <td className="px-6 py-4 font-medium text-blue-400">
                      {corte.saldoSistema.toFixed(2)} Gls
                    </td>
                    <td className="px-6 py-4 font-medium text-cyan-400">
                      {corte.lecturaFisica.toFixed(2)} Gls
                    </td>
                    <td className="px-6 py-4 font-black">
                      <span className={corte.diferencia === 0 ? "text-emerald-400" : corte.diferencia < 0 ? "text-rose-400" : "text-amber-400"}>
                        {corte.diferencia > 0 ? "+" : ""}{corte.diferencia.toFixed(2)} Gls
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                        corte.estado === 'EXACTO' ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-800' :
                        corte.estado === 'FALTANTE' ? 'bg-rose-900/50 text-rose-400 border border-rose-800' :
                        'bg-amber-900/50 text-amber-400 border border-amber-800'
                      }`}>
                        {corte.estado}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}