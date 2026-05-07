"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function CorteControlPage() {
  // 1. ESTADOS PARA LOS TÓTEMS
  const [totems, setTotems] = useState<any[]>([]);
  const [totemSeleccionado, setTotemSeleccionado] = useState("");
  const [datosTotem, setDatosTotem] = useState<any>(null);
  
  const [lecturaSurtidor, setLecturaSurtidor] = useState<number | "">("");
  const [guardando, setGuardando] = useState(false);

  // 2. CARGAR LA LISTA DE TÓTEMS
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
        toast.error("Error al cargar los tótems");
      }
    };
    obtenerTotems();
  }, []);

  // 3. TRAER EL SALDO REAL DEL TÓTEM SELECCIONADO
  useEffect(() => {
    if (!totemSeleccionado) return;

    const obtenerDatosDelTotem = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:3000/tanques/${totemSeleccionado}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setDatosTotem(data);
        }
      } catch (error) {
        toast.error("Error al cargar el saldo del sistema");
      }
    };
    
    obtenerDatosDelTotem();
    // Limpiamos la lectura del surtidor cada vez que cambian de Tótem
    setLecturaSurtidor(""); 
  }, [totemSeleccionado]);

  // 4. LÓGICA DE CÁLCULOS (Visuales)
  const saldoSistema = datosTotem ? Number(datosTotem.saldoActual) : 0; 
  const diferencia = lecturaSurtidor !== "" ? (Number(lecturaSurtidor) - saldoSistema) : null;
  
  const obtenerEstado = () => {
    if (diferencia === null) return { texto: "Esperando lectura del USB...", color: "text-slate-500", bg: "bg-slate-800" };
    if (diferencia === 0) return { texto: "Cuadre Exacto", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-500/30" };
    if (diferencia < 0) return { texto: `Faltante / Merma`, color: "text-rose-400", bg: "bg-rose-400/10 border-rose-500/30" };
    if (diferencia > 0) return { texto: `Sobrante Detectado`, color: "text-amber-400", bg: "bg-amber-400/10 border-amber-500/30" };
  };

  const estado = obtenerEstado();

  // 5. FUNCIÓN CONECTADA AL BACKEND REAL
  const registrarCorte = async () => {
    if (!totemSeleccionado || lecturaSurtidor === "") return;
    
    setGuardando(true);
    
    try {
      const token = localStorage.getItem("token");

      // Enviamos la data al puerto que abrimos en NestJS
      const res = await fetch('http://localhost:3000/cortes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          tanqueId: totemSeleccionado,
          saldoSistema: Number(saldoSistema),
          lecturaFisica: Number(lecturaSurtidor)
        })
      });

      if (res.ok) {
        const data = await res.json();
        
        // Mensaje usando la verdad calculada por el backend
        toast.success(
          `Corte guardado. Estado: ${data.estado} | Diferencia: ${data.diferencia} Gls`
        );
        
        setLecturaSurtidor(""); // Limpiamos para un nuevo ingreso
      } else {
        const errorData = await res.json();
        toast.error(`No se pudo registrar: ${errorData.message || 'Error desconocido'}`);
      }
    } catch (error) {
      toast.error("Error de conexión con el servidor");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      
      {/* CABECERA Y SELECTOR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Corte de Control</h1>
          <p className="text-slate-400 text-sm">Compara el inventario del sistema con la lectura extraída del Surtidor mediante USB.</p>
        </div>

        {/* SELECTOR DE TÓTEM INTENCIONAL */}
        <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2 shadow-lg min-w-[250px]">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1 ml-1">
            Auditar Tótem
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

      {/* PANEL PRINCIPAL */}
      <div className="bg-[#1e293b] border border-slate-700/50 rounded-2xl p-8 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* 1. Saldo del Sistema (Teórico - Ahora es Real desde la BD) */}
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 text-center">
            <p className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-2">Saldo en Sistema</p>
            {datosTotem ? (
              <p className="text-3xl font-black text-blue-400">{saldoSistema.toFixed(2)} Gls</p>
            ) : (
              <p className="text-xl font-bold text-slate-500 animate-pulse mt-2">Cargando...</p>
            )}
            <p className="text-xs text-slate-500 mt-2">Inventario calculado</p>
          </div>

          {/* 2. Lectura del Surtidor (Físico) */}
          <div className="bg-cyan-900/10 rounded-xl p-6 border border-cyan-500/30 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500"></div>
            <p className="text-sm text-cyan-300 uppercase tracking-wider font-semibold mb-2">Lectura Surtidor</p>
            <input 
              type="number" 
              step="0.01"
              value={lecturaSurtidor}
              onChange={(e) => setLecturaSurtidor(e.target.value === "" ? "" : Number(e.target.value))}
              placeholder="0.00"
              disabled={!datosTotem || guardando}
              className="w-full bg-[#0f172a] border border-cyan-500/50 text-white text-3xl font-black text-center rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all placeholder-slate-600 disabled:opacity-50"
            />
            <p className="text-xs text-cyan-400/70 mt-2">Dato extraído del USB</p>
          </div>

          {/* 3. Resultado y Diferencia */}
          <div className={`rounded-xl p-6 border text-center transition-colors duration-300 ${estado?.bg}`}>
            <p className="text-sm uppercase tracking-wider font-semibold mb-2 text-slate-300">Diferencia</p>
            <p className={`text-3xl font-black ${estado?.color}`}>
              {diferencia !== null ? (diferencia > 0 ? "+" : "") + diferencia.toFixed(2) + " Gls" : "--"}
            </p>
            <p className={`text-xs font-bold mt-2 ${estado?.color}`}>{estado?.texto}</p>
          </div>

        </div>

        {/* Botón de Guardar */}
        <div className="mt-8 flex justify-end">
          <button 
            onClick={registrarCorte}
            disabled={lecturaSurtidor === "" || guardando}
            className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
          >
            {guardando ? "Registrando..." : "Registrar Corte de Control"}
          </button>
        </div>
      </div>
    </div>
  );
}