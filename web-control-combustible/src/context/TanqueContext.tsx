"use client";
import { createContext, useContext, useState, ReactNode } from "react";

// Creamos el contexto
const TanqueContext = createContext<any>(null);

// Este es el "Envoltorio" que le dará el poder a toda la app
export const TanqueProvider = ({ children }: { children: ReactNode }) => {
  const [tanqueSeleccionado, setTanqueSeleccionado] = useState("1"); // Arranca con el ID 1 por defecto

  return (
    <TanqueContext.Provider value={{ tanqueSeleccionado, setTanqueSeleccionado }}>
      {children}
    </TanqueContext.Provider>
  );
};

// Un hook personalizado para usarlo rápido en cualquier archivo
export const useTanque = () => useContext(TanqueContext);