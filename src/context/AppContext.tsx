'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from 'react';

interface Seccion {
  id: string;
  titulo: string;
  completada: boolean;
}

interface AppState {
  seccionActual: string;
  secciones: Seccion[];
  progreso: number;
  tema: 'light' | 'dark' | 'system';
  sidebarAbierto: boolean;
}

interface AppContextType extends AppState {
  setSeccionActual: (id: string) => void;
  toggleSeccionCompletada: (id: string) => void;
  setTema: (tema: 'light' | 'dark' | 'system') => void;
  toggleSidebar: () => void;
  calcularProgreso: () => number;
}

const seccionesIniciales: Seccion[] = [
  { id: 'inicio', titulo: 'Inicio', completada: false },
  { id: 'que-es', titulo: '¿Qué es Arduino?', completada: false },
  { id: 'tipos', titulo: 'Tipos de Arduino', completada: false },
  { id: 'instalacion', titulo: 'Instalación de Programas', completada: false },
  { id: 'simuladores', titulo: 'Simuladores Arduino', completada: false },
  { id: 'programacion', titulo: 'Programación Arduino', completada: false },
  { id: 'laboratorio', titulo: 'Laboratorio LED', completada: false },
  { id: 'sensores', titulo: 'Sensores', completada: false },
  { id: 'ejercicios', titulo: 'Ejercicios', completada: false },
  { id: 'proyectos', titulo: 'Proyectos', completada: false },
  { id: 'errores', titulo: 'Errores Comunes', completada: false },
  { id: 'consejos', titulo: 'Consejos', completada: false },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [seccionActual, setSeccionActual] = useState<string>('inicio');
  const [secciones, setSecciones] = useState<Seccion[]>(seccionesIniciales);
  const [tema, setTemaState] = useState<'light' | 'dark' | 'system'>('system');
  const [sidebarAbierto, setSidebarAbierto] = useState<boolean>(true);
  const hydratedRef = useRef(false);

  // Cargar estado desde localStorage solo en el cliente
  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;

    try {
      const savedSecciones = localStorage.getItem('arduino-secciones');
      const savedTema = localStorage.getItem('arduino-tema');
      
      if (savedSecciones) {
        const parsed = JSON.parse(savedSecciones);
        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setSecciones(parsed);
        }
      }
      
      if (savedTema && ['light', 'dark', 'system'].includes(savedTema)) {
        setTemaState(savedTema as 'light' | 'dark' | 'system');
      }
    } catch {
      // Ignorar errores de localStorage
    }
  }, []);

  // Guardar estado en localStorage cuando cambia
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      localStorage.setItem('arduino-secciones', JSON.stringify(secciones));
    } catch {
      // Ignorar errores
    }
  }, [secciones]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      localStorage.setItem('arduino-tema', tema);
    } catch {
      // Ignorar errores
    }
  }, [tema]);

  const calcularProgreso = useCallback((): number => {
    const completadas = secciones.filter(s => s.completada).length;
    return Math.round((completadas / secciones.length) * 100);
  }, [secciones]);

  const toggleSeccionCompletada = useCallback((id: string) => {
    setSecciones(prev => prev.map(s => 
      s.id === id ? { ...s, completada: !s.completada } : s
    ));
  }, []);

  const setSeccionActualHandler = useCallback((id: string) => {
    setSeccionActual(id);
    setSecciones(prev => prev.map(s => 
      s.id === id ? { ...s, completada: true } : s
    ));
  }, []);

  const setTema = useCallback((nuevoTema: 'light' | 'dark' | 'system') => {
    setTemaState(nuevoTema);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarAbierto(prev => !prev);
  }, []);

  return (
    <AppContext.Provider value={{
      seccionActual,
      secciones,
      progreso: calcularProgreso(),
      tema,
      sidebarAbierto,
      setSeccionActual: setSeccionActualHandler,
      toggleSeccionCompletada,
      setTema,
      toggleSidebar,
      calcularProgreso,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
