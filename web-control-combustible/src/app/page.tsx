'use client'; // Necesario para usar React Hooks y formularios
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); // Limpiamos el mensaje de error por si había uno antes

    try {
      // 1. Llamamos a tu backend en el puerto 3000
      const respuesta = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      // Si el backend nos da un error (ej. 401 Unauthorized)
      if (!respuesta.ok) {
        throw new Error('Usuario o contraseña incorrectos');
      }

      // 2. Extraemos el Token y los datos del usuario
      const data = await respuesta.json();

      // 3. Guardamos el "Pase VIP" en la memoria del navegador
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('usuario', JSON.stringify(data.usuario));

      // 4. ¡Redirigimos al usuario adentro del sistema!
      // (Asumiendo que tu pantalla principal es /despacho o /historial, pon la que prefieras)
      router.push('/inicio'); 

    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <main className="min-h-screen flex bg-white font-sans">
      {/* --- COLUMNA IZQUIERDA: PATRÓN DE FRANJAS --- */}
      {/* Esta columna ocupa el 50% del ancho en pantallas grandes (md:w-1/2) y se oculta en móviles si quieres. Aquí la dejaremos visible. */}
      <div 
        className="w-1/2 bg-black flex items-center justify-center p-12"
        style={{
          // Usamos CSS para replicar el patrón de franjas de la imagen
          background: `repeating-linear-gradient(
            45deg,
            #000,
            #000 25px,
            #fff 25px,
            #fff 50px
          )`
        }}
      >
        {/* Aquí podrías poner un mensaje grande de Hagmensa, o dejarlo vacío como la plantilla */}
      </div>

      {/* --- COLUMNA DERECHA: FORMULARIO DE LOGIN --- */}
      <div className="w-1/2 bg-white flex items-center justify-center p-8 md:p-16 lg:p-24">
        <div className="w-full max-w-md">
          
          {/* LOGO CORPORATIVO (Reemplaza la ruta por tu logo real) */}
          <div className="flex items-center gap-3 mb-12">
            {/* Si no tienes logo, usa un placeholder */}
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white font-bold text-xl">H</div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Hagmensa Fuel Control</h1>
          </div>

          <h2 className="text-4xl font-extrabold text-gray-950 mb-3 tracking-tighter">¡Bienvenido!</h2>
          <p className="text-lg text-gray-600 mb-10">Ingresa tus credenciales para acceder al sistema.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* CAMPO USUARIO */}
            <div className="space-y-2">
              <label htmlFor="username" className="text-sm font-semibold text-gray-800">
                Usuario
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="ej: admin"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-950 placeholder:text-gray-400 focus:ring-2 focus:ring-gray-950 focus:border-gray-950 transition"
              />
            </div>

            {/* CAMPO CONTRASEÑA */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-gray-800">
                Contraseña
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-950 focus:ring-2 focus:ring-gray-950 focus:border-gray-950 transition"
              />
            </div>

            {/* ERROR SIMULADO (Temporal) */}
            {error && <p className="text-sm text-red-600 font-medium">{error}</p>}

            {/* EXTRAS (Recordarme + Link) */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-gray-950 focus:ring-gray-950"
                />
                <label htmlFor="remember-me" className="text-sm text-gray-700">
                  Recordarme
                </label>
              </div>
              <Link href="#" className="text-sm font-semibold text-gray-900 hover:underline">
                ¿Olvidaste tu contraseña?
                </Link>
            </div>

            {/* BOTÓN INICIAR SESIÓN (Negro full width) */}
            <div>
              <button
                type="submit"
                className="w-full bg-gray-950 text-white font-semibold py-3.5 px-4 rounded-lg hover:bg-gray-800 transition duration-150 flex items-center justify-center gap-3"
              >
                {/* Ícono de candado opcional para más seguridad visual */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v-6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
                Iniciar Sesión
              </button>
            </div>

          </form>

          {/* MENSAJE DE SEGURIDAD (Opcional para ERPs) */}
          <div className="mt-12 pt-8 border-t border-gray-200 text-center text-xs text-gray-500">
            Este es un sistema privado de Hagmensa S.A.C. El acceso no autorizado está estrictamente monitoreado y prohibido.
          </div>

        </div>
      </div>
    </main>
  );
}