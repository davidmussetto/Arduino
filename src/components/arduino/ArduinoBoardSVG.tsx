'use client';

import React, { useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ComponenteInfo {
  id: string;
  nombre: string;
  descripcion: string;
  funcion: string;
}

const componentesInfo: Record<string, ComponenteInfo> = {
  microcontrolador: {
    id: 'microcontrolador',
    nombre: 'Microcontrolador ATmega328P',
    descripcion: 'Es el "cerebro" del Arduino. Procesa todas las instrucciones del programa.',
    funcion: 'Ejecuta el código que escribes, controla todos los pines y maneja la comunicación.'
  },
  usb: {
    id: 'usb',
    nombre: 'Puerto USB',
    descripcion: 'Conexión para programar y alimentar el Arduino desde la computadora.',
    funcion: 'Permite cargar programas y proporciona 5V de alimentación cuando está conectado.'
  },
  powerJack: {
    id: 'powerJack',
    nombre: 'Conector de Corriente',
    descripcion: 'Entrada para fuente de alimentación externa (7-12V DC).',
    funcion: 'Permite alimentar el Arduino cuando no está conectado por USB.'
  },
  pinesDigitales: {
    id: 'pinesDigitales',
    nombre: 'Pines Digitales (0-13)',
    descripcion: '14 pines que pueden ser entrada o salida digital (HIGH/LOW).',
    funcion: 'Controlan LEDs, motores, leen botones y switches. Algunos tienen PWM (~).'
  },
  pinesAnalogicos: {
    id: 'pinesAnalogicos',
    nombre: 'Pines Analógicos (A0-A5)',
    descripcion: '6 pines para leer señales analógicas con conversor ADC de 10 bits.',
    funcion: 'Leen sensores que varían gradualmente como temperatura, luz, potenciómetros.'
  },
  pinesAlimentacion: {
    id: 'pinesAlimentacion',
    nombre: 'Pines de Alimentación',
    descripcion: 'Proporcionan 5V, 3.3V, GND y Vin para alimentar componentes.',
    funcion: 'Suministran energía a sensores, módulos y circuitos externos.'
  },
  led13: {
    id: 'led13',
    nombre: 'LED Integrado (Pin 13)',
    descripcion: 'LED conectado al pin 13, útil para pruebas.',
    funcion: 'Se usa comúnmente para verificar que el Arduino funciona correctamente.'
  },
  ledPower: {
    id: 'ledPower',
    nombre: 'LED de Encendido',
    descripcion: 'Indica que el Arduino está recibiendo energía.',
    funcion: 'Se enciende verde cuando el Arduino tiene alimentación correcta.'
  },
  ledTX: {
    id: 'ledTX',
    nombre: 'LED TX/RX',
    descripcion: 'Indicadores de transmisión y recepción de datos.',
    funcion: 'Parpadean cuando hay comunicación serie entre Arduino y computadora.'
  },
  reset: {
    id: 'reset',
    nombre: 'Botón Reset',
    descripcion: 'Reinicia el programa del Arduino.',
    funcion: 'Al presionarlo, el microcontrolador se reinicia y ejecuta setup() nuevamente.'
  },
  cristal: {
    id: 'cristal',
    nombre: 'Cristal Oscilador',
    descripcion: 'Genera la señal de reloj a 16 MHz.',
    funcion: 'Determina la velocidad de procesamiento del microcontrolador.'
  },
  regulador: {
    id: 'regulador',
    nombre: 'Regulador de Voltaje',
    descripcion: 'Convierte el voltaje de entrada a 5V estables.',
    funcion: 'Protege el Arduino y proporciona voltaje estable para el funcionamiento.'
  }
};

// Componente separado para evitar problemas de render
interface ComponentPartProps {
  id: string;
  children?: React.ReactNode;
  hoveredComponent: string | null;
  setHoveredComponent: (id: string | null) => void;
}

function ComponentPart({ id, children, hoveredComponent, setHoveredComponent }: ComponentPartProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <g
          className="cursor-pointer transition-all duration-200"
          style={{
            filter: hoveredComponent === id ? 'brightness(1.2) drop-shadow(0 0 8px #00979D)' : 'none',
          }}
          onMouseEnter={() => setHoveredComponent(id)}
          onMouseLeave={() => setHoveredComponent(null)}
        >
          {children}
        </g>
      </TooltipTrigger>
      <TooltipContent side="right" className="max-w-xs bg-card border-border shadow-xl z-50">
        <div className="space-y-2">
          <h4 className="font-bold text-[#00979D]">{componentesInfo[id]?.nombre || id}</h4>
          <p className="text-sm text-muted-foreground">{componentesInfo[id]?.descripcion}</p>
          <p className="text-xs bg-muted p-2 rounded">
            <strong>Función:</strong> {componentesInfo[id]?.funcion}
          </p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

export default function ArduinoBoardSVG() {
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);

  return (
    <TooltipProvider delayDuration={200}>
      <svg
        viewBox="0 0 300 450"
        className="w-full max-w-md mx-auto"
        style={{ filter: 'drop-shadow(0 4px 20px rgba(0, 151, 157, 0.3))' }}
      >
        {/* Placa base */}
        <rect x="10" y="10" width="280" height="430" rx="15" fill="#00979D" />
        <rect x="15" y="15" width="270" height="420" rx="12" fill="#008184" />

        {/* Área de componentes */}
        <rect x="20" y="20" width="260" height="410" rx="10" fill="#00979D" />

        {/* Puerto USB */}
        <ComponentPart id="usb" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <rect x="120" y="5" width="60" height="35" rx="3" fill="#404040" />
          <rect x="125" y="10" width="50" height="25" rx="2" fill="#1a1a1a" />
          <rect x="130" y="15" width="40" height="15" fill="#0a0a0a" />
        </ComponentPart>

        {/* Conector de corriente */}
        <ComponentPart id="powerJack" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <rect x="10" y="50" width="35" height="40" fill="#1a1a1a" />
          <circle cx="27" cy="70" r="10" fill="#0a0a0a" />
          <circle cx="27" cy="70" r="6" fill="#333" />
        </ComponentPart>

        {/* Regulador de voltaje */}
        <ComponentPart id="regulador" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <rect x="55" y="45" width="30" height="20" fill="#2a2a2a" />
          <rect x="60" y="55" width="20" height="15" fill="#1a1a1a" />
        </ComponentPart>

        {/* Microcontrolador ATmega328P */}
        <ComponentPart id="microcontrolador" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <rect x="90" y="180" width="120" height="120" rx="3" fill="#1a1a1a" />
          <text x="150" y="235" textAnchor="middle" fill="#666" fontSize="8" fontWeight="bold">ATmega328P</text>
          {/* Pines del microcontrolador */}
          {[...Array(7)].map((_, i) => (
            <React.Fragment key={`left-pin-${i}`}>
              <rect x={85} y={190 + i * 15} width="8" height="4" fill="#888" />
            </React.Fragment>
          ))}
          {[...Array(7)].map((_, i) => (
            <React.Fragment key={`right-pin-${i}`}>
              <rect x={207} y={190 + i * 15} width="8" height="4" fill="#888" />
            </React.Fragment>
          ))}
        </ComponentPart>

        {/* Cristal oscilador */}
        <ComponentPart id="cristal" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <rect x="230" y="220" width="25" height="40" rx="2" fill="#C0C0C0" />
          <text x="242" y="245" textAnchor="middle" fill="#333" fontSize="6">16MHz</text>
        </ComponentPart>

        {/* Pines Digitales */}
        <ComponentPart id="pinesDigitales" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <g>
            {/* Header de pines digitales */}
            <rect x="30" y="100" width="10" height="140" fill="#1a1a1a" />
            <text x="20" y="170" textAnchor="middle" fill="#fff" fontSize="6" transform="rotate(-90, 20, 170)">DIGITAL</text>
            {[...Array(14)].map((_, i) => (
              <rect key={`d${i}`} x="32" y={105 + i * 10} width="6" height="6" fill={i === 0 || i === 1 ? '#90EE90' : '#FFD700'} />
            ))}
          </g>
          {/* Etiquetas de pines PWM */}
          <text x="45" y="115" fill="#fff" fontSize="5">~3</text>
          <text x="45" y="125" fill="#fff" fontSize="5">~5</text>
          <text x="45" y="145" fill="#fff" fontSize="5">~6</text>
          <text x="45" y="165" fill="#fff" fontSize="5">~9</text>
          <text x="45" y="175" fill="#fff" fontSize="5">~10</text>
          <text x="45" y="185" fill="#fff" fontSize="5">~11</text>
        </ComponentPart>

        {/* Pines Analógicos */}
        <ComponentPart id="pinesAnalogicos" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <g>
            <rect x="250" y="100" width="10" height="70" fill="#1a1a1a" />
            <text x="275" y="140" textAnchor="middle" fill="#fff" fontSize="6" transform="rotate(90, 275, 140)">ANALOG IN</text>
            {[...Array(6)].map((_, i) => (
              <rect key={`a${i}`} x="252" y={105 + i * 10} width="6" height="6" fill="#87CEEB" />
            ))}
          </g>
        </ComponentPart>

        {/* Pines de Alimentación */}
        <ComponentPart id="pinesAlimentacion" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <g>
            <rect x="250" y="340" width="10" height="80" fill="#1a1a1a" />
            <text x="275" y="385" textAnchor="middle" fill="#fff" fontSize="6" transform="rotate(90, 275, 385)">POWER</text>
            {/* Pines de poder */}
            <rect x="252" y="345" width="6" height="6" fill="#FF0000" />
            <rect x="252" y="355" width="6" height="6" fill="#FF0000" />
            <rect x="252" y="365" width="6" height="6" fill="#FF6B6B" />
            <rect x="252" y="375" width="6" height="6" fill="#FF0000" />
            <rect x="252" y="385" width="6" height="6" fill="#1a1a1a" />
            <rect x="252" y="395" width="6" height="6" fill="#1a1a1a" />
            <rect x="252" y="405" width="6" height="6" fill="#4169E1" />
          </g>
        </ComponentPart>

        {/* LED de encendido */}
        <ComponentPart id="ledPower" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <circle cx="75" cy="120" r="5" fill="#00FF00" className="animate-pulse" />
          <text x="75" y="135" textAnchor="middle" fill="#fff" fontSize="6">ON</text>
        </ComponentPart>

        {/* LED TX */}
        <ComponentPart id="ledTX" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <circle cx="75" cy="145" r="4" fill="#FFD700" />
          <text x="75" y="160" textAnchor="middle" fill="#fff" fontSize="6">TX</text>
        </ComponentPart>

        {/* LED RX */}
        <circle cx="75" cy="170" r="4" fill="#FFD700" />
        <text x="75" y="185" textAnchor="middle" fill="#fff" fontSize="6">RX</text>

        {/* LED Pin 13 */}
        <ComponentPart id="led13" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <circle cx="75" cy="200" r="5" fill="#FFA500" className="animate-pulse" />
          <text x="75" y="215" textAnchor="middle" fill="#fff" fontSize="6">L</text>
        </ComponentPart>

        {/* Botón Reset */}
        <ComponentPart id="reset" hoveredComponent={hoveredComponent} setHoveredComponent={setHoveredComponent}>
          <rect x="230" y="380" width="25" height="25" rx="2" fill="#333" />
          <circle cx="242" cy="392" r="8" fill="#1a1a1a" />
          <text x="242" y="420" textAnchor="middle" fill="#fff" fontSize="6">RESET</text>
        </ComponentPart>

        {/* Logo Arduino */}
        <text x="150" y="350" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">
          ARDUINO
        </text>
        <text x="150" y="370" textAnchor="middle" fill="#ccc" fontSize="8" fontFamily="monospace">
          UNO R3
        </text>

        {/* Símbolo infinito de Arduino */}
        <g transform="translate(130, 380)">
          <path
            d="M0,10 C0,0 10,0 20,10 C30,20 40,20 40,10 C40,0 30,0 20,10 C10,20 0,20 0,10"
            stroke="#fff"
            strokeWidth="2"
            fill="none"
          />
          <text x="20" y="35" textAnchor="middle" fill="#fff" fontSize="6">.cc</text>
        </g>

        {/* Etiquetas adicionales */}
        <text x="150" y="50" textAnchor="middle" fill="#fff" fontSize="6">AREF</text>
        <text x="150" y="65" textAnchor="middle" fill="#fff" fontSize="6">GND</text>

        {/* Pin 13 LED visible en board */}
        <rect x="100" y="95" width="20" height="20" rx="2" fill="#333" />
      </svg>
    </TooltipProvider>
  );
}
