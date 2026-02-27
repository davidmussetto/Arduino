'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { AlertCircle, CheckCircle2, Zap, Lightbulb, CircuitBoard, RotateCcw } from 'lucide-react';

interface Connection {
  from: string;
  to: string;
  color: string;
}

interface LabState {
  ledAnodo: string | null;
  ledCatodo: string | null;
  resistenciaPos: string | null;
  connections: Connection[];
  isCorrect: boolean;
  errorMessage: string;
  ledOn: boolean;
}

const PIN_COLORS: Record<string, string> = {
  '5V': '#ef4444',
  'GND': '#1a1a1a',
  '13': '#f59e0b',
  '12': '#f59e0b',
  '11': '#f59e0b',
  'A0': '#3b82f6',
  'A1': '#3b82f6',
  'resistencia': '#78716c',
  'led-anodo': '#ef4444',
  'led-catodo': '#1a1a1a',
};

const WIRE_COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6', '#1a1a1a'];

// Componente ArduinoPin definido fuera
interface ArduinoPinProps {
  pin: string;
  x: number;
  y: number;
  label: string;
  connections: Connection[];
  onClick: (pin: string) => void;
}

function ArduinoPin({ pin, x, y, label, connections, onClick }: ArduinoPinProps) {
  const isConnected = connections.some(c => c.to === pin);
  const connection = connections.find(c => c.to === pin);

  return (
    <g onClick={() => onClick(pin)} className="cursor-pointer">
      <circle
        cx={x}
        cy={y}
        r="8"
        fill={PIN_COLORS[pin] || '#f59e0b'}
        stroke={isConnected ? connection?.color : '#ffffff'}
        strokeWidth={isConnected ? 3 : 1}
        className="transition-all duration-200 hover:scale-110"
        style={{ transformOrigin: `${x}px ${y}px` }}
      />
      <text x={x} y={y + 20} textAnchor="middle" fill="currentColor" className="text-xs" fontSize="8">
        {label}
      </text>
      {isConnected && (
        <circle cx={x} cy={y} r="4" fill={connection?.color} className="animate-pulse" />
      )}
    </g>
  );
}

export default function VirtualLEDLab() {
  const [labState, setLabState] = useState<LabState>({
    ledAnodo: null,
    ledCatodo: null,
    resistenciaPos: null,
    connections: [],
    isCorrect: false,
    errorMessage: '',
    ledOn: false,
  });

  const [selectedWireColor, setSelectedWireColor] = useState('#ef4444');
  const [resistenciaValue, setResistenciaValue] = useState(220);

  const resetLab = () => {
    setLabState({
      ledAnodo: null,
      ledCatodo: null,
      resistenciaPos: null,
      connections: [],
      isCorrect: false,
      errorMessage: '',
      ledOn: false,
    });
  };

  const handlePinClick = useCallback((pin: string) => {
    setLabState(prev => {
      const newState = { ...prev, errorMessage: '', ledOn: false, isCorrect: false };

      // Conectar desde pin de Arduino
      if (!prev.ledAnodo && (pin === '13' || pin === '12' || pin === '11')) {
        newState.ledAnodo = pin;
        newState.connections = [...prev.connections.filter(c => c.from !== 'led-anodo'), { from: 'led-anodo', to: pin, color: selectedWireColor }];
      } else if (!prev.resistenciaPos && pin === 'GND') {
        newState.resistenciaPos = pin;
        newState.connections = [...prev.connections.filter(c => c.from !== 'resistencia'), { from: 'resistencia', to: pin, color: '#1a1a1a' }];
      } else {
        newState.errorMessage = 'Pin no válido. Para encender el LED: conecta el ánodo (+) a un pin digital (11, 12 o 13) y el cátodo (-) a GND a través de una resistencia.';
      }

      // Verificar conexiones
      if (newState.ledAnodo && newState.resistenciaPos) {
        if (resistenciaValue >= 100 && resistenciaValue <= 1000) {
          newState.isCorrect = true;
          newState.ledOn = true;
          newState.errorMessage = '';
        } else if (resistenciaValue < 100) {
          newState.errorMessage = '⚠️ La resistencia es muy baja. El LED podría quemarse. Usa al menos 100Ω.';
          newState.isCorrect = false;
        }
      }

      return newState;
    });
  }, [selectedWireColor, resistenciaValue]);

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Panel de control */}
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CircuitBoard className="h-5 w-5 text-primary" />
            Laboratorio Virtual LED
          </CardTitle>
          <CardDescription>
            Aprende a conectar un LED correctamente. Haz clic en los pines para realizar conexiones.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Selección de color de cable */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Color del cable:</label>
            <div className="flex gap-2">
              {WIRE_COLORS.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedWireColor(color)}
                  className={`w-8 h-8 rounded-full border-2 transition-transform ${
                    selectedWireColor === color ? 'scale-125 border-white' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Valor de resistencia */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Valor de la resistencia: {resistenciaValue}Ω</label>
            <Slider
              value={[resistenciaValue]}
              onValueChange={([v]) => setResistenciaValue(v)}
              min={47}
              max={1000}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>47Ω</span>
              <span className={resistenciaValue >= 220 && resistenciaValue <= 330 ? 'text-green-500 font-bold' : ''}>
                220Ω (recomendado)
              </span>
              <span>1000Ω</span>
            </div>
          </div>

          {/* Estado del circuito */}
          <div className="p-4 rounded-lg bg-muted/50 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Estado del circuito:</span>
              <Badge variant={labState.ledOn ? 'default' : 'secondary'} className={labState.ledOn ? 'bg-green-500' : ''}>
                {labState.ledOn ? 'LED ENCENDIDO' : 'LED APAGADO'}
              </Badge>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>Ánodo (+):</span>
              <span className={labState.ledAnodo ? 'text-green-500' : 'text-muted-foreground'}>
                {labState.ledAnodo ? `Pin ${labState.ledAnodo}` : 'No conectado'}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>Cátodo (-):</span>
              <span className={labState.ledCatodo ? 'text-green-500' : 'text-muted-foreground'}>
                {labState.ledCatodo ? 'Conectado a GND' : 'No conectado'}
              </span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span>Resistencia:</span>
              <span className={labState.resistenciaPos ? 'text-green-500' : 'text-muted-foreground'}>
                {labState.resistenciaPos ? `${resistenciaValue}Ω` : 'No conectada'}
              </span>
            </div>
          </div>

          {/* Mensaje de error o éxito */}
          {labState.errorMessage && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300">
              <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <p className="text-sm">{labState.errorMessage}</p>
            </div>
          )}

          {labState.isCorrect && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">¡Circuito correcto!</p>
                <p className="text-xs mt-1">El LED está correctamente conectado con su resistencia de protección.</p>
              </div>
            </div>
          )}

          <Button onClick={resetLab} variant="outline" className="w-full">
            <RotateCcw className="h-4 w-4 mr-2" />
            Reiniciar Laboratorio
          </Button>
        </CardContent>
      </Card>

      {/* Diagrama visual */}
      <Card className="border-2 border-primary/20">
        <CardContent className="p-4">
          <svg viewBox="0 0 400 500" className="w-full h-auto">
            {/* Fondo */}
            <rect x="0" y="0" width="400" height="500" fill="hsl(var(--background))" />

            {/* Arduino UNO simplificado */}
            <g transform="translate(20, 20)">
              {/* Placa */}
              <rect x="0" y="0" width="160" height="250" rx="10" fill="#00979D" />
              <rect x="5" y="5" width="150" height="240" rx="8" fill="#008184" />

              {/* Etiqueta */}
              <text x="80" y="200" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">ARDUINO UNO</text>

              {/* Pines digitales */}
              <ArduinoPin pin="13" x={25} y={30} label="13" connections={labState.connections} onClick={handlePinClick} />
              <ArduinoPin pin="12" x={50} y={30} label="12" connections={labState.connections} onClick={handlePinClick} />
              <ArduinoPin pin="11" x={75} y={30} label="11~" connections={labState.connections} onClick={handlePinClick} />

              {/* Pines de poder */}
              <ArduinoPin pin="5V" x={100} y={30} label="5V" connections={labState.connections} onClick={handlePinClick} />
              <ArduinoPin pin="GND" x={125} y={30} label="GND" connections={labState.connections} onClick={handlePinClick} />

              {/* USB */}
              <rect x="55" y="220" width="50" height="25" rx="3" fill="#333" />
              <text x="80" y="237" textAnchor="middle" fill="white" fontSize="8">USB</text>

              {/* Microcontrolador */}
              <rect x="40" y="80" width="80" height="60" rx="3" fill="#1a1a1a" />
              <text x="80" y="115" textAnchor="middle" fill="#666" fontSize="8">ATmega328P</text>

              {/* LEDs de estado */}
              <circle cx="30" cy="170" r="5" fill={labState.ledOn ? '#ff6b35' : '#333'} className={labState.ledOn ? 'animate-pulse' : ''} />
              <text x="30" y="185" textAnchor="middle" fill="white" fontSize="6">L</text>

              <circle cx="50" cy="170" r="5" fill="#00ff00" className="animate-pulse" />
              <text x="50" y="185" textAnchor="middle" fill="white" fontSize="6">ON</text>
            </g>

            {/* Protoboard */}
            <g transform="translate(200, 20)">
              <rect x="0" y="0" width="180" height="300" rx="5" fill="#f5f5dc" stroke="#ccc" strokeWidth="2" />

              {/* Filas de agujeros */}
              {[...Array(20)].map((_, row) => (
                <React.Fragment key={row}>
                  {[...Array(10)].map((_, col) => (
                    <circle
                      key={`${row}-${col}`}
                      cx={20 + col * 15}
                      cy={40 + row * 12}
                      r="3"
                      fill="#666"
                      stroke="#888"
                      strokeWidth="0.5"
                    />
                  ))}
                </React.Fragment>
              ))}

              {/* Etiquetas */}
              <text x="90" y="8" textAnchor="middle" fill="#ff4444" fontSize="8" fontWeight="bold">+</text>
              <text x="90" y="298" textAnchor="middle" fill="#1a1a1a" fontSize="8" fontWeight="bold">-</text>

              {/* LED en protoboard */}
              <g transform="translate(60, 100)">
                {/* LED */}
                <ellipse
                  cx="30"
                  cy="0"
                  rx="15"
                  ry="10"
                  fill={labState.ledOn ? '#ff0000' : '#aa0000'}
                  className={labState.ledOn ? 'animate-pulse' : ''}
                  style={{
                    filter: labState.ledOn ? 'drop-shadow(0 0 15px #ff0000)' : 'none'
                  }}
                />
                <rect x="20" y="8" width="20" height="30" fill="#888" />
                {/* Patas del LED */}
                <rect x="23" y="38" width="3" height="25" fill="#silver" />
                <rect x="34" y="38" width="3" height="35" fill="#silver" />

                <text x="30" y="-15" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">
                  {labState.ledOn ? '💡 LED ENCENDIDO' : 'LED'}
                </text>

                {/* Ánodo y cátodo labels */}
                <text x="24" y="70" textAnchor="middle" fill="red" fontSize="8">+</text>
                <text x="35" y="78" textAnchor="middle" fill="black" fontSize="8">-</text>
              </g>

              {/* Resistencia */}
              <g transform="translate(100, 160)">
                <rect x="0" y="0" width="40" height="10" rx="2" fill="#d4a574" />
                <rect x="5" y="2" width="5" height="6" fill="#8b4513" />
                <rect x="12" y="2" width="5" height="6" fill="#ff0000" />
                <rect x="19" y="2" width="5" height="6" fill="#8b4513" />
                <rect x="26" y="2" width="5" height="6" fill="#ffd700" />
                <rect x="-5" y="4" width="8" height="2" fill="#silver" />
                <rect x="37" y="4" width="8" height="2" fill="#silver" />
                <text x="20" y="25" textAnchor="middle" fill="currentColor" fontSize="8">{resistenciaValue}Ω</text>
              </g>
            </g>

            {/* Cables de conexión animados */}
            {labState.ledAnodo && (
              <g>
                {/* Cable desde pin hasta LED */}
                <path
                  d={`M${45 + (parseInt(labState.ledAnodo) - 11) * 25} 50 Q 150 80, 260 115`}
                  stroke={selectedWireColor}
                  strokeWidth="3"
                  fill="none"
                  className="animate-pulse"
                  strokeLinecap="round"
                />
              </g>
            )}

            {labState.resistenciaPos && (
              <g>
                {/* Cable desde resistencia hasta GND */}
                <path
                  d="M300 175 Q 200 250, 145 50"
                  stroke="#1a1a1a"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Instrucciones */}
            <g transform="translate(20, 380)">
              <rect x="0" y="0" width="360" height="100" rx="8" fill="hsl(var(--muted))" />
              <text x="180" y="25" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="bold">
                📋 Instrucciones del Laboratorio
              </text>
              <text x="20" y="45" fill="currentColor" fontSize="10">
                1. Selecciona un color de cable
              </text>
              <text x="20" y="60" fill="currentColor" fontSize="10">
                2. Haz clic en un pin digital (11, 12 o 13) para conectar el ánodo (+)
              </text>
              <text x="20" y="75" fill="currentColor" fontSize="10">
                3. Haz clic en GND para conectar la resistencia
              </text>
              <text x="20" y="90" fill="currentColor" fontSize="10">
                4. ¡El LED se encenderá cuando el circuito esté completo!
              </text>
            </g>

            {/* Diagrama esquemático */}
            <g transform="translate(200, 340)">
              <text x="90" y="10" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">
                Diagrama Esquemático
              </text>
              <rect x="20" y="20" width="140" height="50" rx="5" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
              <text x="90" y="40" textAnchor="middle" fill="currentColor" fontSize="8">
                Pin Digital → LED → Resistencia → GND
              </text>
              <text x="90" y="55" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="7">
                Circuito en serie básico
              </text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}
