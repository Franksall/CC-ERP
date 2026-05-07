"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function HistorialPage() {
  const [totems, setTotems] = useState<any[]>([]);
  const [totemSeleccionado, setTotemSeleccionado] = useState("");
  const [movimientos, setMovimientos] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  
  // <-- 1. NUEVOS ESTADOS PARA EL FILTRO DE FECHAS
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);
  const itemsPorPagina = 20;

  // Cargar lista de tótems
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

  // Traer movimientos cuando cambia el Tótem
  useEffect(() => {
    if (!totemSeleccionado) return;

    setCargando(true);
    const token = localStorage.getItem("token");

    fetch(`http://localhost:3000/tanques/${totemSeleccionado}/movimientos`, {
      headers: { "Authorization": `Bearer ${token}` }
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("Fallo la petición");
        return res.json();
      })
      .then((data) => {
        const dataOrdenada = data.sort((a: any, b: any) => 
          new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
        );
        setMovimientos(dataOrdenada);
        setPaginaActual(1);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al traer movimientos:", err);
        setMovimientos([]);
        setCargando(false);
      });
  }, [totemSeleccionado]);

  // Si cambian las fechas, regresamos a la página 1 para no quedar en páginas vacías
  useEffect(() => {
    setPaginaActual(1);
  }, [fechaDesde, fechaHasta]);

  // <-- 2. LÓGICA DEL FILTRO DE FECHAS
  const movimientosFiltrados = movimientos.filter((mov) => {
    if (!fechaDesde && !fechaHasta) return true; 

    const fechaMov = new Date(mov.fecha);
    const year = fechaMov.getFullYear();
    const month = String(fechaMov.getMonth() + 1).padStart(2, '0');
    const day = String(fechaMov.getDate()).padStart(2, '0');
    const fechaCorta = `${year}-${month}-${day}`;

    if (fechaDesde && fechaCorta < fechaDesde) return false;
    if (fechaHasta && fechaCorta > fechaHasta) return false;
    
    return true;
  });

  // <-- 3. PAGINACIÓN BASADA EN LOS RESULTADOS FILTRADOS
  const indiceUltimoItem = paginaActual * itemsPorPagina;
  const indicePrimerItem = indiceUltimoItem - itemsPorPagina;
  const movimientosPaginados = movimientosFiltrados.slice(indicePrimerItem, indiceUltimoItem);
  const totalPaginas = Math.ceil(movimientosFiltrados.length / itemsPorPagina) || 1;

  const irPaginaSiguiente = () => {
    if (paginaActual < totalPaginas) setPaginaActual(paginaActual + 1);
  };

  const irPaginaAnterior = () => {
    if (paginaActual > 1) setPaginaActual(paginaActual - 1);
  };

  const limpiarFiltros = () => {
    setFechaDesde("");
    setFechaHasta("");
  };

  // Calculamos la fecha de hoy para bloquear fechas futuras
  const hoy = new Date();
  const fechaHoy = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;

  return (
    <div className="max-w-6xl mx-auto pb-10">
      
      {/* CABECERA CON EL SELECTOR INTEGRADO */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-wide text-slate-100">Auditoría: Historial de Transacciones</h2>
          <p className="text-slate-400 text-sm mt-1">Registro detallado de ingresos y salidas físicas</p>
        </div>
        
        <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2 shadow-sm min-w-[250px]">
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
              <option key={t.id} value={t.id}>
                {t.codigo}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-slate-800 flex flex-col">
        
        {/* <-- 4. BARRA DE INDICADOR Y FILTROS --> */}
        <div className="mb-6 p-4 bg-slate-50 rounded-lg flex flex-col xl:flex-row items-start xl:items-center justify-between border border-slate-200 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-slate-600 font-medium">Mostrando registros del:</span>
            <span className="bg-slate-800 text-white px-3 py-1 rounded font-bold tracking-wider uppercase text-sm">
              Tótem ID: {totemSeleccionado || "..."}
            </span>
          </div>

          {/* CONTROLES DE FECHA */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-white border border-slate-300 rounded-md overflow-hidden shadow-sm">
              <span className="bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500 border-r border-slate-300">DESDE</span>
              <input 
                type="date" 
                value={fechaDesde}
                onChange={(e) => setFechaDesde(e.target.value)}
                max={fechaHoy} // <-- BLOQUEA FECHAS FUTURAS AQUÍ
                className="px-3 py-1.5 text-sm text-slate-700 outline-none"
              />
            </div>
            
            <div className="flex items-center bg-white border border-slate-300 rounded-md overflow-hidden shadow-sm">
              <span className="bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500 border-r border-slate-300">HASTA</span>
              <input 
                type="date" 
                value={fechaHasta}
                onChange={(e) => setFechaHasta(e.target.value)}
                min={fechaDesde} // No deja elegir un "Hasta" menor que "Desde"
                max={fechaHoy} // <-- BLOQUEA FECHAS FUTURAS AQUÍ TAMBIÉN
                className="px-3 py-1.5 text-sm text-slate-700 outline-none"
              />
            </div>

            {(fechaDesde || fechaHasta) && (
              <button 
                onClick={limpiarFiltros}
                className="px-3 py-1.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-md transition-colors"
              >
                Limpiar Filtros
              </button>
            )}
          </div>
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
                  <td colSpan={6} className="py-8 text-center text-slate-500 animate-pulse">Cargando registros...</td>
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
                      {mov.tipo === 'ABASTECIMIENTO' ? '+' : '-'}{mov.cantidad} Gls
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500 font-medium">
                    {(fechaDesde || fechaHasta) 
                      ? "No se encontraron movimientos en este rango de fechas." 
                      : "No hay movimientos registrados para este Tótem."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* CONTROLES DE PAGINACIÓN */}
        {!cargando && movimientosFiltrados.length > 0 && (
          <div className="flex items-center justify-between border-t border-gray-200 bg-white pt-6 mt-4">
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  Mostrando del <span className="font-bold text-slate-800">{indicePrimerItem + 1}</span> al <span className="font-bold text-slate-800">{Math.min(indiceUltimoItem, movimientosFiltrados.length)}</span> de <span className="font-bold text-slate-800">{movimientosFiltrados.length}</span> registros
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