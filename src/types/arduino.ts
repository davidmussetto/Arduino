// Tipos para la aplicación educativa de Arduino

export interface Seccion {
  id: string;
  titulo: string;
  icono: string;
  completada: boolean;
}

export interface ComponenteArduino {
  id: string;
  nombre: string;
  descripcion: string;
  funcion: string;
  posicion: { x: number; y: number };
  tamaño: { width: number; height: number };
}

export interface TipoArduino {
  id: string;
  nombre: string;
  imagen: string;
  especificaciones: {
    microcontrolador: string;
    voltaje: string;
    pinesDigitales: number;
    pinesAnalogicos: number;
    memoria: string;
    clock: string;
  };
  descripcion: string;
  precio: string;
  dificultad: 'Principiante' | 'Intermedio' | 'Avanzado';
  uso: string;
}

export interface ConexionLED {
  desde: string;
  hasta: string;
  color: string;
}

export interface ComponenteLaboratorio {
  id: string;
  tipo: 'led' | 'resistencia' | 'cable' | 'protoboard';
  posicion: { x: number; y: number };
  conectado: boolean;
  valor?: string;
  color?: string;
}

export interface Pregunta {
  id: number;
  tipo: 'multiple' | 'verdadero-falso' | 'completar';
  pregunta: string;
  opciones?: string[];
  respuestaCorrecta: string | number;
  explicacion: string;
  codigo?: string;
}

export interface SensorLectura {
  valor: number;
  unidad: string;
  timestamp: Date;
}

export interface Proyecto {
  id: string;
  nombre: string;
  descripcion: string;
  componentes: string[];
  codigo: string;
  diagrama: string;
}

export interface ErrorComun {
  id: string;
  titulo: string;
  descripcion: string;
  causa: string;
  solucion: string;
  imagen?: string;
}

export interface Consejo {
  id: string;
  titulo: string;
  descripcion: string;
  categoria: 'principiante' | 'buenas-practicas' | 'recursos';
}
