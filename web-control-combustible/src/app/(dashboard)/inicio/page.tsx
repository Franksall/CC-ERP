'use client';

export default function InicioPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard Principal</h1>
        <p className="text-slate-400 mt-2">Bienvenido al panel de control de Hagmensa Fuel Control.</p>
      </div>

      {/* Tarjetas de resumen temporales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl shadow-lg">
          <h3 className="text-slate-400 text-sm font-semibold mb-1">Despachos Hoy</h3>
          <p className="text-3xl font-black text-white">0</p>
        </div>
        <div className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl shadow-lg">
          <h3 className="text-slate-400 text-sm font-semibold mb-1">Galones Entregados</h3>
          <p className="text-3xl font-black text-blue-400">0.0</p>
        </div>
        <div className="bg-[#1e293b] border border-slate-700/50 p-6 rounded-2xl shadow-lg">
          <h3 className="text-slate-400 text-sm font-semibold mb-1">Alertas</h3>
          <p className="text-3xl font-black text-rose-400">0</p>
        </div>
      </div>
    </div>
  );
}