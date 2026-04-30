"use client";
import { useEffect, useState } from "react";
import { useTanque } from "../../../context/TanqueContext";

export default function HistorialPage() {
  const [movimientos, setMovimientos] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  
  // <-- 1. NUEVOS ESTADOS PARA LA PAGINACIÓN
  const [paginaActual, setPaginaActual] = useState(1);
  const itemsPorPagina = 20;

  const { tanqueSeleccionado } = useTanque();

  useEffect(() => {
    if (!tanqueSeleccionado) return;

    setCargando(true);
    fetch(`http://localhost:3000/tanques/${tanqueSeleccionado}/movimientos`)
      .then((res) => res.json())
      .then((data) => {
        // <-- 2. ORDENAMOS DE MÁS RECIENTE A MÁS ANTIGUO (DESC)
        const dataOrdenada = data.sort((a: any, b: any) => 
          new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
        );
        
        setMovimientos(dataOrdenada);
        setPaginaActual(1); // Si cambia el Tótem, regresamos a la página 1
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al traer movimientos:", err);
        setCargando(false);
      });
  }, [tanqueSeleccionado]);

  // <-- 3. LÓGICA MATEMÁTICA DE LA PAGINACIÓN
  const indiceUltimoItem = paginaActual * itemsPorPagina;
  const indicePrimerItem = indiceUltimoItem - itemsPorPagina;
  const movimientosPaginados = movimientos.slice(indicePrimerItem, indiceUltimoItem);
  const totalPaginas = Math.ceil(movimientos.length / itemsPorPagina);

  const irPaginaSiguiente = () => {
    if (paginaActual < totalPaginas) setPaginaActual(paginaActual + 1);
  };

  const irPaginaAnterior = () => {
    if (paginaActual > 1) setPaginaActual(paginaActual - 1);
  };

  return (
    <div className="max-w-5xl mx-auto pb-10">
      <h2 className="text-2xl font-bold tracking-wide mb-6">Auditoría: Historial de Transacciones</h2>
      
      <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-slate-800 flex flex-col">
        
        <div className="mb-6 p-4 bg-slate-50 rounded-lg flex items-center justify-between border border-slate-200">
          <span className="text-slate-600 font-medium">Mostrando registros del:</span>
          <span className="bg-slate-800 text-white px-3 py-1 rounded font-bold tracking-wider uppercase">
            Tótem ID: {tanqueSeleccionado}
          </span>
        </div>

        <div className="overflow-x-auto flex-1">
          <table className="min-w-full bg-white border border-gray-100 rounded-lg">
            <thead className="bg-slate-50">
              <tr>
                <th className="py-4 px-6 border-b text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha y Hora</th>
                <th className="py-4 px-6 border-b text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo Operación</th>
                <th className="py-4 px-6 border-b text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Operador</th>
                <th className="py-4 px-6 border-b text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Ubicación</th>
                <th className="py-4 px-6 border-b text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Vehículo / Destino</th>
                <th className="py-4 px-6 border-b text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Volumen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {cargando ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500 animate-pulse">Cargando registros...</td>
                </tr>
              ) : movimientosPaginados.length > 0 ? (
                movimientosPaginados.map((mov, index) => (
                  <tr key={index} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-6 text-sm text-slate-700 font-medium">
                      {new Date(mov.fecha).toLocaleString('es-PE')}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${
                        mov.tipo === 'ABASTECIMIENTO' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {mov.tipo}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-sm text-slate-700 font-bold uppercase">
                      {mov.operador ? mov.operador : <span className="text-gray-400 font-normal">SISTEMA</span>}
                    </td>
                    <td className="py-4 px-6 text-sm text-slate-600 font-medium">
                      {mov.ubicacion ? mov.ubicacion : <span className="text-gray-400 font-normal">Sede Principal</span>}
                    </td>
                    <td className="py-4 px-6 text-sm text-slate-600 font-mono font-bold">
                      {mov.placaTrailer ? mov.placaTrailer : <span className="text-gray-400 font-sans font-normal">N/A (Ingreso)</span>}
                    </td>
                    <td className={`py-4 px-6 text-sm font-black ${mov.tipo === 'ABASTECIMIENTO' ? 'text-green-600' : 'text-red-600'}`}>
                      {mov.tipo === 'ABASTECIMIENTO' ? '+' : '-'}{mov.cantidad} LTS
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">No hay movimientos registrados para este Tótem.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!cargando && movimientos.length > 0 && (
          <div className="flex items-center justify-between border-t border-gray-200 bg-white pt-6 mt-4">
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Mostrando del <span className="font-bold text-slate-800">{indicePrimerItem + 1}</span> al <span className="font-bold text-slate-800">{Math.min(indiceUltimoItem, movimientos.length)}</span> de <span className="font-bold text-slate-800">{movimientos.length}</span> registros
                </p>
              </div>
              <div>
                <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                  <button
                    onClick={irPaginaAnterior}
                    disabled={paginaActual === 1}
                    className={`relative inline-flex items-center rounded-l-md px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0 ${
                      paginaActual === 1 ? 'text-gray-300 cursor-not-allowed bg-gray-50' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Anterior
                  </button>
                  <span className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-gray-300 bg-slate-50">
                    Página {paginaActual} de {totalPaginas}
                  </span>
                  <button
                    onClick={irPaginaSiguiente}
                    disabled={paginaActual === totalPaginas}
                    className={`relative inline-flex items-center rounded-r-md px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0 ${
                      paginaActual === totalPaginas ? 'text-gray-300 cursor-not-allowed bg-gray-50' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Siguiente
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}