'use client'; // ¡Esto es clave! Le dice a Next que esto corre en el navegador

import React from 'react';
import { TanqueProvider } from '../context/TanqueContext';

export default function ClientProvider({ children }: { children: React.ReactNode }) {
  return <TanqueProvider>{children}</TanqueProvider>;
}