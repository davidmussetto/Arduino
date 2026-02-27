'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Cpu,
  Home as HomeIcon,
  HelpCircle,
  Blocks,
  Download,
  FlaskConical,
  Code,
  Lightbulb,
  Thermometer,
  ClipboardList,
  Rocket,
  AlertTriangle,
  BookOpen,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Moon,
  Sun,
  Play,
  Pause,
  RotateCcw,
  Check,
  Zap,
  Settings,
  Monitor,
  Clock,
  Wifi,
  Battery,
  Usb,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Droplets,
  Bell,
  TrafficCone,
} from 'lucide-react';

import ArduinoBoardSVG from '@/components/arduino/ArduinoBoardSVG';
import CodeEditor from '@/components/arduino/CodeEditor';
import VirtualLEDLab from '@/components/arduino/VirtualLEDLab';
import SensorSimulator from '@/components/arduino/SensorSimulator';
import Quiz from '@/components/arduino/Quiz';
import ProjectSimulator from '@/components/arduino/ProjectSimulator';
import { useApp } from '@/context/AppContext';
import { tiposArduino, erroresComunes, consejos, codigoEjemplos, preguntasQuiz } from '@/data/arduino-data';

const sectionIcons: Record<string, React.ReactNode> = {
  inicio: <HomeIcon className="h-5 w-5" />,
  'que-es': <HelpCircle className="h-5 w-5" />,
  tipos: <Blocks className="h-5 w-5" />,
  instalacion: <Download className="h-5 w-5" />,
  simuladores: <FlaskConical className="h-5 w-5" />,
  programacion: <Code className="h-5 w-5" />,
  laboratorio: <Lightbulb className="h-5 w-5" />,
  sensores: <Thermometer className="h-5 w-5" />,
  ejercicios: <ClipboardList className="h-5 w-5" />,
  proyectos: <Rocket className="h-5 w-5" />,
  errores: <AlertTriangle className="h-5 w-5" />,
  consejos: <BookOpen className="h-5 w-5" />,
};

const secciones = [
  { id: 'inicio', titulo: 'Inicio', desc: 'Bienvenida' },
  { id: 'que-es', titulo: '¿Qué es Arduino?', desc: 'Introducción' },
  { id: 'tipos', titulo: 'Tipos de Arduino', desc: 'Modelos' },
  { id: 'instalacion', titulo: 'Instalación', desc: 'Configuración' },
  { id: 'simuladores', titulo: 'Simuladores', desc: 'Herramientas' },
  { id: 'programacion', titulo: 'Programación', desc: 'Código' },
  { id: 'laboratorio', titulo: 'Laboratorio LED', desc: 'Interactivo' },
  { id: 'sensores', titulo: 'Sensores', desc: 'Simulación' },
  { id: 'ejercicios', titulo: 'Ejercicios', desc: 'Quiz' },
  { id: 'proyectos', titulo: 'Proyectos', desc: 'Práctica' },
  { id: 'errores', titulo: 'Errores Comunes', desc: 'Soluciones' },
  { id: 'consejos', titulo: 'Consejos', desc: 'Tips' },
];

// Componente de placa Arduino interactiva mejorado
function ArduinoInteractiveBoard() {
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [selectedPart, setSelectedPart] = useState<string | null>(null);

  const partInfo: Record<string, { name: string; desc: string; function: string }> = {
    microcontroller: { name: 'ATmega328P', desc: 'Microcontrolador de 8 bits', function: 'Ejecuta tu programa' },
    usb: { name: 'Puerto USB', desc: 'Conexión a PC', function: 'Programar y alimentar' },
    power: { name: 'Fuente de poder', desc: '7-12V DC', function: 'Alimentación externa' },
    digital: { name: 'Pines Digitales', desc: '14 pines (0-13)', function: 'Entrada/salida digital' },
    analog: { name: 'Pines Analógicos', desc: '6 pines (A0-A5)', function: 'Leer sensores' },
    powerPins: { name: 'Pines de Poder', desc: '5V, 3.3V, GND', function: 'Alimentar componentes' },
    reset: { name: 'Botón Reset', desc: 'Reinicio', function: 'Reinicia el programa' },
    led: { name: 'LED L (Pin 13)', desc: 'LED integrado', function: 'Pruebas básicas' },
  };

  return (
    <div className="relative">
      <svg viewBox="0 0 400 500" className="w-full max-w-lg mx-auto drop-shadow-2xl">
        {/* Background glow */}
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <linearGradient id="boardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00979D" />
            <stop offset="50%" stopColor="#00B8B8" />
            <stop offset="100%" stopColor="#00979D" />
          </linearGradient>
        </defs>

        {/* Board base */}
        <rect x="20" y="20" width="360" height="460" rx="15" fill="url(#boardGradient)" 
          className={hoveredPart ? 'transition-all duration-300' : ''} />
        <rect x="25" y="25" width="350" height="450" rx="12" fill="#008184" />
        <rect x="30" y="30" width="340" height="440" rx="10" fill="#00979D" />

        {/* USB Port */}
        <g 
          onMouseEnter={() => setHoveredPart('usb')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('usb')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'usb' ? 'url(#glow)' : 'none' }}
        >
          <rect x="160" y="5" width="80" height="45" rx="4" fill="#1a1a1a" />
          <rect x="165" y="10" width="70" height="35" rx="3" fill="#0a0a0a" />
          <rect x="175" y="18" width="50" height="20" fill="#00979D" opacity="0.3" />
        </g>

        {/* Power Jack */}
        <g 
          onMouseEnter={() => setHoveredPart('power')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('power')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'power' ? 'url(#glow)' : 'none' }}
        >
          <rect x="20" y="60" width="45" height="50" fill="#1a1a1a" />
          <circle cx="42" cy="85" r="12" fill="#0a0a0a" />
          <circle cx="42" cy="85" r="8" fill="#333" />
        </g>

        {/* Microcontroller */}
        <g 
          onMouseEnter={() => setHoveredPart('microcontroller')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('microcontroller')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'microcontroller' ? 'url(#glow)' : 'none' }}
        >
          <rect x="120" y="200" width="160" height="140" rx="4" fill="#1a1a1a" />
          <text x="200" y="260" textAnchor="middle" fill="#00979D" fontSize="12" fontWeight="bold">ATmega328P</text>
          <text x="200" y="280" textAnchor="middle" fill="#666" fontSize="8">MICROCONTROLLER</text>
          {/* Pins */}
          {[...Array(14)].map((_, i) => (
            <React.Fragment key={`pin-${i}`}>
              <rect x={110} y={210 + i * 9} width="12" height="5" fill="#c0c0c0" />
              <rect x={278} y={210 + i * 9} width="12" height="5" fill="#c0c0c0" />
            </React.Fragment>
          ))}
        </g>

        {/* Digital Pins */}
        <g 
          onMouseEnter={() => setHoveredPart('digital')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('digital')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'digital' ? 'url(#glow)' : 'none' }}
        >
          <rect x="40" y="100" width="15" height="180" fill="#1a1a1a" rx="2" />
          <text x="30" y="200" fill="white" fontSize="8" transform="rotate(-90, 30, 200)">DIGITAL</text>
          {[...Array(14)].map((_, i) => (
            <g key={`d${i}`}>
              <circle cx="47" cy={108 + i * 12} r="4" fill={i < 2 ? '#90EE90' : i === 3 || i === 5 || i === 6 || i === 9 || i === 10 || i === 11 ? '#FFD700' : '#FFA500'} />
              <text x="60" y={111 + i * 12} fill="white" fontSize="6">{i}{[3,5,6,9,10,11].includes(i) ? '~' : ''}</text>
            </g>
          ))}
        </g>

        {/* Analog Pins */}
        <g 
          onMouseEnter={() => setHoveredPart('analog')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('analog')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'analog' ? 'url(#glow)' : 'none' }}
        >
          <rect x="345" y="100" width="15" height="85" fill="#1a1a1a" rx="2" />
          <text x="370" y="150" fill="white" fontSize="8" transform="rotate(90, 370, 150)">ANALOG</text>
          {[...Array(6)].map((_, i) => (
            <g key={`a${i}`}>
              <circle cx="352" cy={108 + i * 12} r="4" fill="#4FC3F7" />
              <text x="335" y={111 + i * 12} fill="white" fontSize="6">A{i}</text>
            </g>
          ))}
        </g>

        {/* Power Pins */}
        <g 
          onMouseEnter={() => setHoveredPart('powerPins')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('powerPins')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'powerPins' ? 'url(#glow)' : 'none' }}
        >
          <rect x="345" y="360" width="15" height="100" fill="#1a1a1a" rx="2" />
          <text x="370" y="415" fill="white" fontSize="8" transform="rotate(90, 370, 415)">POWER</text>
          <circle cx="352" cy="368" r="4" fill="#ef4444" />
          <circle cx="352" cy="380" r="4" fill="#ef4444" />
          <circle cx="352" cy="392" r="4" fill="#f97316" />
          <circle cx="352" cy="404" r="4" fill="#ef4444" />
          <circle cx="352" cy="416" r="4" fill="#1a1a1a" stroke="white" />
          <circle cx="352" cy="428" r="4" fill="#1a1a1a" stroke="white" />
          <circle cx="352" cy="440" r="4" fill="#3b82f6" />
        </g>

        {/* Reset Button */}
        <g 
          onMouseEnter={() => setHoveredPart('reset')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('reset')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'reset' ? 'url(#glow)' : 'none' }}
        >
          <rect x="300" y="400" width="35" height="35" rx="3" fill="#333" />
          <circle cx="317" cy="417" r="10" fill="#1a1a1a" />
          <text x="317" y="450" textAnchor="middle" fill="white" fontSize="8">RESET</text>
        </g>

        {/* LED L */}
        <g 
          onMouseEnter={() => setHoveredPart('led')}
          onMouseLeave={() => setHoveredPart(null)}
          onClick={() => setSelectedPart('led')}
          className="cursor-pointer"
          style={{ filter: hoveredPart === 'led' ? 'url(#glow)' : 'none' }}
        >
          <circle cx="85" cy="140" r="8" fill="#FFA500" className="led-glow" />
          <text x="85" y="158" textAnchor="middle" fill="white" fontSize="7">L</text>
        </g>

        {/* ON LED */}
        <circle cx="85" cy="170" r="6" fill="#00FF00" className="led-glow" />
        <text x="85" y="186" textAnchor="middle" fill="white" fontSize="7">ON</text>

        {/* TX/RX LEDs */}
        <circle cx="85" cy="200" r="5" fill="#FFD700" />
        <text x="85" y="216" textAnchor="middle" fill="white" fontSize="6">TX</text>
        <circle cx="85" cy="230" r="5" fill="#FFD700" />
        <text x="85" y="246" textAnchor="middle" fill="white" fontSize="6">RX</text>

        {/* Arduino Logo */}
        <text x="200" y="380" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">ARDUINO</text>
        <text x="200" y="400" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="10">UNO R3</text>

        {/* Infinity Logo */}
        <path d="M160 420 Q175 400, 200 420 Q225 440, 240 420 Q255 400, 240 420 Q225 440, 200 420 Q175 400, 160 420" 
          stroke="white" strokeWidth="2" fill="none" />
      </svg>

      {/* Info Panel */}
      <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30 rounded-xl border border-teal-200 dark:border-teal-800">
        {selectedPart && partInfo[selectedPart] ? (
          <div className="animate-fadeIn">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="h-5 w-5 text-teal-500" />
              <span className="font-bold text-teal-700 dark:text-teal-300">{partInfo[selectedPart].name}</span>
            </div>
            <p className="text-sm text-muted-foreground">{partInfo[selectedPart].desc}</p>
            <p className="text-xs mt-2 text-teal-600 dark:text-teal-400">⚡ {partInfo[selectedPart].function}</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center">
            👆 Haz clic en cualquier componente para ver su información
          </p>
        )}
      </div>
    </div>
  );
}

// Laboratorio LED Interactivo
function InteractiveLEDLab() {
  const [ledPin, setLedPin] = useState<number | null>(null);
  const [resistor, setResistor] = useState(220);
  const [connected, setConnected] = useState(false);
  const [ledOn, setLedOn] = useState(false);
  const [circuitError, setCircuitError] = useState<string | null>(null);

  const handleConnect = () => {
    if (!ledPin) {
      setCircuitError('Selecciona un pin digital primero');
      return;
    }
    if (resistor < 100) {
      setCircuitError('⚠️ La resistencia es muy baja, el LED puede quemarse');
      setLedOn(false);
      return;
    }
    setCircuitError(null);
    setConnected(true);
    setLedOn(true);
  };

  const handleDisconnect = () => {
    setConnected(false);
    setLedOn(false);
    setCircuitError(null);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card className="border-2 border-teal-200 dark:border-teal-800 overflow-hidden">
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-4">
          <CardTitle className="text-white flex items-center gap-2">
            <Lightbulb className="h-6 w-6" />
            Laboratorio LED Virtual
          </CardTitle>
          <p className="text-white/80 text-sm mt-1">Aprende a conectar un LED de forma segura</p>
        </div>
        <CardContent className="p-6 space-y-6">
          {/* Pin Selection */}
          <div>
            <label className="block text-sm font-medium mb-3">1. Selecciona el pin digital:</label>
            <div className="flex gap-2 flex-wrap">
              {[11, 12, 13].map(pin => (
                <button
                  key={pin}
                  onClick={() => setLedPin(pin)}
                  className={`px-4 py-2 rounded-lg font-mono font-bold transition-all ${
                    ledPin === pin 
                      ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30' 
                      : 'bg-gray-100 dark:bg-gray-800 hover:bg-teal-100 dark:hover:bg-teal-900'
                  }`}
                >
                  Pin {pin}
                </button>
              ))}
            </div>
          </div>

          {/* Resistor Slider */}
          <div>
            <label className="block text-sm font-medium mb-3">
              2. Valor de resistencia: <span className="text-teal-600 font-bold">{resistor}Ω</span>
            </label>
            <Slider
              value={[resistor]}
              onValueChange={([v]) => setResistor(v)}
              min={47}
              max={1000}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>47Ω ⚠️</span>
              <span className="text-green-500 font-medium">220Ω ✓</span>
              <span>1000Ω</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex gap-3">
            <Button 
              onClick={handleConnect}
              disabled={connected}
              className="flex-1 bg-teal-500 hover:bg-teal-600 text-white"
            >
              <Zap className="h-4 w-4 mr-2" />
              Conectar
            </Button>
            <Button 
              onClick={handleDisconnect}
              disabled={!connected}
              variant="outline"
              className="flex-1"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Desconectar
            </Button>
          </div>

          {/* Status */}
          {circuitError && (
            <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 rounded-lg">
              <AlertCircle className="h-5 w-5" />
              <span className="text-sm">{circuitError}</span>
            </div>
          )}

          {connected && !circuitError && (
            <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 rounded-lg">
              <CheckCircle2 className="h-5 w-5" />
              <span className="text-sm font-medium">¡Circuito correcto! LED encendido</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Visual Circuit */}
      <Card className="border-2 border-teal-200 dark:border-teal-800">
        <CardContent className="p-6">
          <svg viewBox="0 0 300 400" className="w-full">
            {/* Arduino Mini */}
            <g transform="translate(10, 10)">
              <rect width="100" height="130" rx="8" fill="#00979D" />
              <text x="50" y="110" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">ARDUINO</text>
              
              {/* Pin Indicators */}
              {[11, 12, 13].map((pin, i) => (
                <g key={pin}>
                  <circle 
                    cx={25 + i * 25} 
                    cy="25" 
                    r="8" 
                    fill={ledPin === pin ? '#FFD700' : '#333'}
                    className={ledPin === pin && connected ? 'animate-pulse' : ''}
                  />
                  <text x={25 + i * 25} y="45" textAnchor="middle" fill="white" fontSize="7">{pin}</text>
                </g>
              ))}
              
              {/* GND */}
              <circle cx="80" cy="70" r="8" fill="#1a1a1a" stroke="white" />
              <text x="80" y="90" textAnchor="middle" fill="white" fontSize="7">GND</text>
            </g>

            {/* Protoboard */}
            <g transform="translate(130, 20)">
              <rect width="150" height="200" rx="5" fill="#f5f5dc" stroke="#ccc" />
              {[...Array(15)].map((_, row) => (
                [...Array(8)].map((_, col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={20 + col * 15}
                    cy={20 + row * 12}
                    r="4"
                    fill="#666"
                    stroke="#888"
                    strokeWidth="0.5"
                  />
                ))
              ))}
            </g>

            {/* LED */}
            <g transform="translate(160, 250)">
              <ellipse 
                cx="40" 
                cy="0" 
                rx="25" 
                ry="15" 
                fill={ledOn ? '#ff0000' : '#660000'}
                style={{ filter: ledOn ? 'drop-shadow(0 0 20px #ff0000)' : 'none' }}
                className={ledOn ? 'led-glow' : ''}
              />
              <rect x="25" y="15" width="30" height="40" fill="#888" />
              <rect x="30" y="55" width="5" height="30" fill="#c0c0c0" />
              <rect x="45" y="55" width="5" height="40" fill="#c0c0c0" />
              <text x="40" y="-25" textAnchor="middle" fontSize="12" fontWeight="bold" fill={ledOn ? '#00979D' : '#666'}>
                {ledOn ? '💡 LED ON' : 'LED OFF'}
              </text>
            </g>

            {/* Resistor */}
            <g transform="translate(220, 260)">
              <rect x="0" y="0" width="50" height="15" rx="3" fill="#d4a574" />
              <rect x="5" y="3" width="6" height="9" fill="#ff0000" />
              <rect x="14" y="3" width="6" height="9" fill="#ff0000" />
              <rect x="23" y="3" width="6" height="9" fill="#8b4513" />
              <rect x="32" y="3" width="6" height="9" fill="#ffd700" />
              <text x="25" y="30" textAnchor="middle" fontSize="9" fill="currentColor">{resistor}Ω</text>
            </g>

            {/* Wires */}
            {connected && ledPin && (
              <>
                <path 
                  d={`M${35 + (ledPin - 11) * 25} 35 Q 100 50, 160 260`}
                  stroke="#ff0000"
                  strokeWidth="3"
                  fill="none"
                  className="animate-pulse"
                />
                <path 
                  d="M245 275 Q 200 350, 80 70"
                  stroke="#1a1a1a"
                  strokeWidth="3"
                  fill="none"
                />
              </>
            )}

            {/* Circuit Diagram */}
            <g transform="translate(10, 300)">
              <rect width="280" height="80" rx="5" fill="hsl(var(--muted))" />
              <text x="140" y="20" textAnchor="middle" fontSize="10" fontWeight="bold" fill="currentColor">
                Diagrama del Circuito
              </text>
              <path d="M20 45 L60 45 L60 65 L100 65" stroke="#00979D" strokeWidth="2" fill="none" />
              <circle cx="110" cy="65" r="10" fill={ledOn ? '#ff0000' : '#660000'} />
              <path d="M120 65 L160 65" stroke="#00979D" strokeWidth="2" fill="none" />
              <rect x="160" y="55" width="40" height="20" fill="#d4a574" />
              <path d="M200 65 L260 65 L260 45" stroke="#00979D" strokeWidth="2" fill="none" />
              <text x="20" y="75" fontSize="8" fill="currentColor">Pin {ledPin || '?'}</text>
              <text x="105" y="85" fontSize="8" fill="currentColor">LED</text>
              <text x="170" y="85" fontSize="8" fill="currentColor">{resistor}Ω</text>
              <text x="250" y="75" fontSize="8" fill="currentColor">GND</text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}

// Quiz Interactivo
function InteractiveQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const question = preguntasQuiz[currentQuestion];
  
  // Determinar las opciones según el tipo de pregunta
  const opciones = question.tipo === 'verdadero-falso' 
    ? ['Verdadero', 'Falso']
    : question.opciones || [];
  
  // Determinar la respuesta correcta como índice
  const respuestaCorrectaIndex = question.tipo === 'verdadero-falso'
    ? question.respuestaCorrecta === 'verdadero' ? 0 : 1
    : question.respuestaCorrecta as number;

  const isCorrect = selectedAnswer === respuestaCorrectaIndex;

  const handleAnswer = (index: number) => {
    if (answered) return;
    setSelectedAnswer(index);
  };

  const handleConfirm = () => {
    if (selectedAnswer === null) return;
    
    setAnswered(true);
    if (selectedAnswer === respuestaCorrectaIndex) {
      setScore(score + 1);
    }
    setAnswers([...answers, selectedAnswer]);
  };

  const handleNext = () => {
    if (currentQuestion < preguntasQuiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswered(false);
    setScore(0);
    setShowResults(false);
    setAnswers([]);
  };

  if (showResults) {
    const percentage = Math.round((score / preguntasQuiz.length) * 100);
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-6 ${
            percentage >= 80 ? 'bg-green-100 dark:bg-green-900' : 
            percentage >= 50 ? 'bg-yellow-100 dark:bg-yellow-900' : 
            'bg-red-100 dark:bg-red-900'
          }`}>
            <span className="text-4xl">
              {percentage >= 80 ? '🏆' : percentage >= 50 ? '👍' : '📚'}
            </span>
          </div>
          <h2 className="text-2xl font-bold mb-2">¡Quiz Completado!</h2>
          <p className="text-4xl font-bold text-teal-500 my-4">{score}/{preguntasQuiz.length}</p>
          <p className="text-lg text-muted-foreground mb-6">{percentage}% de aciertos</p>
          
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {answers.map((ans, i) => {
              const q = preguntasQuiz[i];
              const correctIdx = q.tipo === 'verdadero-falso'
                ? q.respuestaCorrecta === 'verdadero' ? 0 : 1
                : q.respuestaCorrecta as number;
              
              return (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    ans === correctIdx
                      ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300'
                      : 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300'
                  }`}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>

          <Button onClick={handleRestart} className="bg-teal-500 hover:bg-teal-600 text-white">
            <RotateCcw className="h-4 w-4 mr-2" />
            Intentar de nuevo
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-4">
        <div className="flex items-center justify-between text-white">
          <span className="font-medium">Pregunta {currentQuestion + 1} de {preguntasQuiz.length}</span>
          <Badge className="bg-white/20 text-white">Puntos: {score}</Badge>
        </div>
        <Progress 
          value={((currentQuestion + 1) / preguntasQuiz.length) * 100} 
          className="mt-2 h-1 bg-white/30"
        />
      </div>
      
      <CardContent className="p-6">
        {/* Badge tipo de pregunta */}
        <div className="mb-4">
          <Badge variant="outline" className={question.tipo === 'verdadero-falso' ? 'border-purple-500 text-purple-500' : 'border-blue-500 text-blue-500'}>
            {question.tipo === 'verdadero-falso' ? '✓ Verdadero o Falso' : '◉ Opción Múltiple'}
          </Badge>
        </div>
        
        <h3 className="text-lg font-semibold mb-6">{question.pregunta}</h3>
        
        <div className="space-y-3">
          {opciones.map((opcion, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={answered}
              className={`w-full p-4 rounded-lg text-left transition-all ${
                answered
                  ? index === respuestaCorrectaIndex
                    ? 'bg-green-100 dark:bg-green-900/30 border-2 border-green-500'
                    : selectedAnswer === index
                    ? 'bg-red-100 dark:bg-red-900/30 border-2 border-red-500'
                    : 'bg-gray-50 dark:bg-gray-800'
                  : selectedAnswer === index
                  ? 'bg-teal-100 dark:bg-teal-900/30 border-2 border-teal-500'
                  : 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 border-2 border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  answered && index === respuestaCorrectaIndex
                    ? 'bg-green-500 text-white'
                    : answered && selectedAnswer === index
                    ? 'bg-red-500 text-white'
                    : selectedAnswer === index
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span>{opcion}</span>
                {answered && index === respuestaCorrectaIndex && (
                  <CheckCircle2 className="h-5 w-5 text-green-500 ml-auto" />
                )}
                {answered && selectedAnswer === index && index !== respuestaCorrectaIndex && (
                  <XCircle className="h-5 w-5 text-red-500 ml-auto" />
                )}
              </div>
            </button>
          ))}
        </div>

        {answered && (
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              💡 {question.explicacion}
            </p>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          {!answered ? (
            <Button 
              onClick={handleConfirm}
              disabled={selectedAnswer === null}
              className="flex-1 bg-teal-500 hover:bg-teal-600 text-white"
            >
              Confirmar respuesta
            </Button>
          ) : (
            <Button 
              onClick={handleNext}
              className="flex-1 bg-teal-500 hover:bg-teal-600 text-white"
            >
              {currentQuestion < preguntasQuiz.length - 1 ? 'Siguiente pregunta' : 'Ver resultados'}
              <ChevronRight className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Sensor Simulador Mejorado
function SensorSimulators() {
  const [temperature, setTemperature] = useState(25);
  const [distance, setDistance] = useState(100);
  const [light, setLight] = useState(500);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Temperatura */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-orange-400 to-red-500 p-4 text-white">
          <Thermometer className="h-8 w-8 mb-2" />
          <CardTitle>Temperatura</CardTitle>
          <p className="text-3xl font-bold mt-2">{temperature.toFixed(1)}°C</p>
        </div>
        <CardContent className="p-4">
          <Slider
            value={[temperature]}
            onValueChange={([v]) => setTemperature(v)}
            min={0}
            max={50}
            className="mb-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>0°C</span>
            <span>50°C</span>
          </div>
          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg font-mono text-sm">
            analogRead(A0) = {Math.round(temperature * 20.46)}
          </div>
        </CardContent>
      </Card>

      {/* Ultrasonido */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-blue-400 to-indigo-500 p-4 text-white">
          <Wifi className="h-8 w-8 mb-2" />
          <CardTitle>Ultrasonido</CardTitle>
          <p className="text-3xl font-bold mt-2">{distance.toFixed(0)} cm</p>
        </div>
        <CardContent className="p-4">
          <Slider
            value={[distance]}
            onValueChange={([v]) => setDistance(v)}
            min={2}
            max={400}
            className="mb-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>2cm</span>
            <span>400cm</span>
          </div>
          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg font-mono text-sm">
            Duración: {Math.round(distance * 58)} μs
          </div>
        </CardContent>
      </Card>

      {/* LDR */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-4 text-white">
          <Sun className="h-8 w-8 mb-2" />
          <CardTitle>Luz (LDR)</CardTitle>
          <p className="text-3xl font-bold mt-2">{light}</p>
        </div>
        <CardContent className="p-4">
          <Slider
            value={[light]}
            onValueChange={([v]) => setLight(v)}
            min={0}
            max={1023}
            className="mb-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Oscuro</span>
            <span>Claro</span>
          </div>
          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg font-mono text-sm">
            Voltaje: {((light / 1023) * 5).toFixed(2)}V
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Proyectos Simulados
function ProjectSimulators() {
  const [semaforoPhase, setSemaforoPhase] = useState(0);
  const [semaforoRunning, setSemaforoRunning] = useState(false);
  
  // Estados para Alarma
  const [alarmaActiva, setAlarmaActiva] = useState(false);
  const [alarmaSonando, setAlarmaSonando] = useState(false);
  
  // Estados para Riego
  const [humedad, setHumedad] = useState(45);
  const [riegoActivo, setRiegoActivo] = useState(false);
  const [riegoAutomatico, setRiegoAutomatico] = useState(true);

  useEffect(() => {
    if (!semaforoRunning) return;
    const interval = setInterval(() => {
      setSemaforoPhase(prev => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, [semaforoRunning]);

  // Efecto para la alarma
  useEffect(() => {
    if (!alarmaActiva) return;
    const interval = setInterval(() => {
      setAlarmaSonando(prev => !prev);
    }, 300);
    return () => clearInterval(interval);
  }, [alarmaActiva]);

  // Efecto para riego automático
  useEffect(() => {
    if (riegoAutomatico && humedad < 30) {
      setRiegoActivo(true);
    } else if (humedad >= 60) {
      setRiegoActivo(false);
    }
  }, [humedad, riegoAutomatico]);

  // Simular aumento de humedad cuando riego está activo
  useEffect(() => {
    if (!riegoActivo) return;
    const interval = setInterval(() => {
      setHumedad(prev => Math.min(prev + 2, 100));
    }, 500);
    return () => clearInterval(interval);
  }, [riegoActivo]);

  // Simular disminución natural de humedad
  useEffect(() => {
    const interval = setInterval(() => {
      setHumedad(prev => Math.max(prev - 1, 0));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {/* Semáforo */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-gray-700 to-gray-800 p-4">
          <TrafficCone className="h-6 w-6 text-orange-400 mb-2" />
          <CardTitle className="text-white">Semáforo</CardTitle>
        </div>
        <CardContent className="p-4">
          <div className="flex justify-center mb-4">
            <div className="bg-gray-800 p-3 rounded-xl">
              <div className={`w-12 h-12 rounded-full mb-2 transition-all ${
                semaforoPhase === 2 ? 'bg-red-500 shadow-lg shadow-red-500/50' : 'bg-red-900'
              }`} />
              <div className={`w-12 h-12 rounded-full mb-2 transition-all ${
                semaforoPhase === 1 ? 'bg-yellow-400 shadow-lg shadow-yellow-400/50' : 'bg-yellow-900'
              }`} />
              <div className={`w-12 h-12 rounded-full transition-all ${
                semaforoPhase === 0 ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-green-900'
              }`} />
            </div>
          </div>
          <Button 
            onClick={() => setSemaforoRunning(!semaforoRunning)}
            className="w-full bg-teal-500 hover:bg-teal-600 text-white"
          >
            {semaforoRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
            {semaforoRunning ? 'Pausar' : 'Iniciar'}
          </Button>
        </CardContent>
      </Card>

      {/* Alarma */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-purple-700 to-purple-800 p-4">
          <Bell className={`h-6 w-6 text-purple-300 mb-2 ${alarmaActiva ? 'animate-bounce' : ''}`} />
          <CardTitle className="text-white">Alarma PIR</CardTitle>
        </div>
        <CardContent className="p-4">
          <div className="text-center py-4">
            <div className={`relative inline-block ${alarmaActiva ? 'animate-pulse' : ''}`}>
              <Bell className={`h-16 w-16 mx-auto transition-all ${
                alarmaActiva ? 'text-red-500' : 'text-purple-500 opacity-50'
              }`} />
              {alarmaActiva && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping" />
              )}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Sensor de movimiento: {alarmaActiva ? '🚨 ¡Detectado!' : '✓ Sin actividad'}
            </p>
            {alarmaActiva && (
              <p className="text-xs text-red-500 font-medium mt-1">
                {alarmaSonando ? '🔊 SONANDO' : '🔇 Pausa'}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <Button 
              onClick={() => setAlarmaActiva(!alarmaActiva)}
              className={`flex-1 ${alarmaActiva ? 'bg-red-500 hover:bg-red-600' : 'bg-purple-500 hover:bg-purple-600'} text-white`}
            >
              {alarmaActiva ? <X className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {alarmaActiva ? 'Detener' : 'Simular'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Riego */}
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4">
          <Droplets className={`h-6 w-6 text-blue-300 mb-2 ${riegoActivo ? 'animate-bounce' : ''}`} />
          <CardTitle className="text-white">Riego Automático</CardTitle>
        </div>
        <CardContent className="p-4">
          <div className="text-center py-2">
            {/* Indicador de humedad visual */}
            <div className="relative w-32 h-32 mx-auto mb-3">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-gray-200 dark:text-gray-700"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={humedad < 30 ? '#ef4444' : humedad < 60 ? '#f59e0b' : '#22c55e'}
                  strokeWidth="8"
                  strokeDasharray={`${humedad * 2.83} 283`}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-2xl font-bold">{humedad}%</span>
                  <p className="text-xs text-muted-foreground">Humedad</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-sm">Modo:</span>
              <Badge variant={riegoAutomatico ? 'default' : 'outline'} 
                className={riegoAutomatico ? 'bg-green-500' : ''}>
                {riegoAutomatico ? 'Automático' : 'Manual'}
              </Badge>
              {riegoActivo && (
                <Badge className="bg-blue-500 animate-pulse">
                  💧 Regando
                </Badge>
              )}
            </div>

            {/* Slider de humedad simulada */}
            <div className="mb-3">
              <label className="text-xs text-muted-foreground block mb-1">Simular humedad del suelo:</label>
              <Slider
                value={[humedad]}
                onValueChange={([v]) => setHumedad(v)}
                min={0}
                max={100}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>Seco</span>
                <span>Húmedo</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <span className="text-sm">Auto (activa si &lt;30%)</span>
              <Switch checked={riegoAutomatico} onCheckedChange={setRiegoAutomatico} />
            </div>
            {!riegoAutomatico && (
              <Button 
                onClick={() => setRiegoActivo(!riegoActivo)}
                className={`w-full ${riegoActivo ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'} text-white`}
              >
                {riegoActivo ? <X className="h-4 w-4 mr-2" /> : <Droplets className="h-4 w-4 mr-2" />}
                {riegoActivo ? 'Detener riego' : 'Activar riego'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function Home() {
  const { seccionActual, setSeccionActual, secciones: progresoSecciones, progreso, sidebarAbierto, toggleSidebar } = useApp();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const scrollToSection = useCallback((id: string) => {
    setSeccionActual(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (window.innerWidth < 768) toggleSidebar();
  }, [setSeccionActual, toggleSidebar]);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
      {/* Sidebar - Siempre fixed, contenido tiene margen en desktop */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 shadow-xl transform transition-transform duration-300 ${
        sidebarAbierto ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-800 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shadow-lg shadow-teal-500/30">
                <Cpu className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  Arduino Educativo
                </h1>
                <p className="text-xs text-muted-foreground">Prof. Mussetto</p>
              </div>
            </div>
          </div>

          {/* Progreso */}
          <div className="p-3 mx-3 mt-3 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30 rounded-xl border border-teal-100 dark:border-teal-900 shrink-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium">Tu progreso</span>
              <span className="text-sm font-bold text-teal-500">{progreso}%</span>
            </div>
            <Progress value={progreso} className="h-2 progress-animated" />
          </div>

          {/* Navegación con scroll */}
          <nav className="flex-1 overflow-y-auto p-3">
            <div className="space-y-1">
              {secciones.map((sec, index) => {
                const isCompleted = progresoSecciones.find(s => s.id === sec.id)?.completada;
                const isActive = seccionActual === sec.id;

                return (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-left transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/20' 
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <div className={`p-1.5 rounded-md shrink-0 ${
                      isActive ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-800'
                    }`}>
                      {sectionIcons[sec.id]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`font-medium text-sm block truncate ${isActive ? 'text-white' : ''}`}>{sec.titulo}</span>
                      <p className={`text-xs truncate ${isActive ? 'text-white/70' : 'text-muted-foreground'}`}>{sec.desc}</p>
                    </div>
                    {isCompleted && !isActive && (
                      <Check className="h-4 w-4 text-green-500 shrink-0" />
                    )}
                    {isActive && <ChevronRight className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Dark Mode Toggle */}
          <div className="p-3 border-t border-gray-200 dark:border-gray-800 shrink-0">
            <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center gap-2">
                {darkMode ? <Moon className="h-4 w-4 text-teal-400" /> : <Sun className="h-4 w-4 text-yellow-500" />}
                <span className="text-xs font-medium">Modo oscuro</span>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content - con margen izquierdo en desktop para el sidebar */}
      <main className="flex-1 overflow-auto md:ml-72">
        {/* Mobile Header */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 md:hidden">
          <div className="flex items-center justify-between p-4">
            <button onClick={toggleSidebar} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              {sidebarAbierto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
            <span className="font-bold bg-gradient-to-r from-teal-500 to-cyan-500 bg-clip-text text-transparent">
              Arduino Educativo
            </span>
            <div className="w-10" />
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* INICIO */}
          <section id="inicio" className="min-h-screen py-8">
            <div className="max-w-5xl mx-auto">
              {/* Hero */}
              <div className="text-center mb-16">
                <Badge className="mb-6 bg-gradient-to-r from-teal-500 to-cyan-500 text-white border-0 px-4 py-1">
                  🎓 Plataforma Educativa Interactiva
                </Badge>
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-500 bg-clip-text text-transparent">
                    Aprende Arduino
                  </span>
                  <br />
                  <span className="text-gray-900 dark:text-white">desde Cero</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                  Descubre el mundo de la electrónica y programación con nuestra plataforma 
                  interactiva. Diseñada especialmente para estudiantes de secundaria técnica.
                </p>
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('que-es')}
                  className="btn-arduino text-lg px-10 py-6 rounded-xl"
                >
                  Comenzar Curso
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-16">
                {[
                  { icon: <FlaskConical />, title: 'Laboratorio Virtual', desc: 'Practica con LEDs, resistencias y protoboard de forma segura.', color: 'from-purple-500 to-indigo-500' },
                  { icon: <Monitor />, title: 'Simuladores', desc: 'Simula sensores de temperatura, ultrasonido y luz en tiempo real.', color: 'from-blue-500 to-cyan-500' },
                  { icon: <ClipboardList />, title: 'Ejercicios', desc: 'Pon a prueba tus conocimientos con cuestionarios interactivos.', color: 'from-teal-500 to-green-500' },
                ].map((feature, i) => (
                  <Card key={i} className="card-hover border-0 shadow-lg overflow-hidden">
                    <div className={`h-2 bg-gradient-to-r ${feature.color}`} />
                    <CardContent className="p-6">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-4`}>
                        {feature.icon}
                      </div>
                      <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Arduino Board Preview */}
              <Card className="border-2 border-teal-200 dark:border-teal-800 overflow-hidden shadow-xl">
                <CardContent className="p-8">
                  <ArduinoInteractiveBoard />
                </CardContent>
              </Card>
            </div>
          </section>

          {/* ¿QUÉ ES ARDUINO? */}
          <section id="que-es" className="min-h-screen py-16">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300">Sección 1</Badge>
                <h2 className="text-4xl font-bold mb-4">¿Qué es Arduino?</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto te introduce al mundo de Arduino, una plataforma de electrónica 
                  de código abierto, fácil de usar y perfecta para aprender sobre programación y electrónica.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-teal-100 dark:bg-teal-900">
                        <Cpu className="h-6 w-6 text-teal-500" />
                      </div>
                      ¿Qué es Arduino?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      Arduino es una plataforma de electrónica de código abierto basada en 
                      hardware y software fáciles de usar. Fue creada en 2005 en Italia 
                      para proporcionar una herramienta accesible y económica para estudiantes, 
                      artistas y creadores. El Profesor Mussetto lo considera la mejor herramienta 
                      para iniciar en el mundo de la electrónica.
                    </p>
                  </CardContent>
                </Card>

                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900">
                        <Zap className="h-6 w-6 text-yellow-500" />
                      </div>
                      ¿Para qué sirve Arduino?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {['Controlar LEDs, motores y otros actuadores', 'Leer sensores de temperatura, luz, distancia', 'Crear proyectos de robótica', 'Desarrollar sistemas de domótica'].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
              
              {/* Arduino Board */}
              <div className="mt-12">
                <ArduinoInteractiveBoard />
              </div>
            </div>
          </section>

          {/* TIPOS */}
          <section id="tipos" className="min-h-screen py-16 bg-gray-50/50 dark:bg-gray-900/50">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4">Sección 2</Badge>
                <h2 className="text-4xl font-bold mb-4">Tipos de Arduino</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto te presenta los diferentes modelos de Arduino y sus características principales.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {tiposArduino.map((tipo, i) => (
                  <Card key={tipo.id} className="card-hover overflow-hidden">
                    <div className={`h-32 bg-gradient-to-r ${
                      i === 0 ? 'from-teal-500 to-cyan-500' :
                      i === 1 ? 'from-blue-500 to-indigo-500' :
                      'from-purple-500 to-pink-500'
                    } flex items-center justify-center`}>
                      <Cpu className="h-16 w-16 text-white/50" />
                    </div>
                    <CardHeader>
                      <CardTitle>{tipo.nombre}</CardTitle>
                      <CardDescription>{tipo.descripcion}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-xs text-muted-foreground">Pines Digitales</span>
                          <p className="font-bold">{tipo.especificaciones.pinesDigitales}</p>
                        </div>
                        <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-xs text-muted-foreground">Memoria</span>
                          <p className="font-bold">{tipo.especificaciones.memoria}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <Badge variant="outline">{tipo.dificultad}</Badge>
                        <span className="font-bold text-teal-500">{tipo.precio}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {/* Recomendación */}
              <div className="mt-8 p-6 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30 rounded-xl border border-teal-200 dark:border-teal-800">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal-500 rounded-xl text-white">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Recomendación del Profesor Mussetto</h3>
                    <p className="text-muted-foreground mt-1">
                      "Para comenzar, les recomiendo el Arduino Uno. Es el más documentado, económico y 
                      tiene todo lo necesario para aprender. Una vez que dominen los conceptos básicos, 
                      pueden explorar el Nano para proyectos compactos o el Mega para proyectos más complejos."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* INSTALACIÓN */}
          <section id="instalacion" className="min-h-screen py-16">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Sección 3</Badge>
                <h2 className="text-4xl font-bold mb-4">Instalación del IDE Arduino</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto te guiará paso a paso para instalar el entorno de desarrollo de Arduino.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Paso 1 */}
                <Card className="card-hover border-2 border-teal-200 dark:border-teal-800">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-teal-500 text-white flex items-center justify-center font-bold text-lg">1</div>
                      <CardTitle>Descargar el IDE</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Visita el sitio oficial de Arduino (arduino.cc) y descarga la versión correspondiente a tu sistema operativo:
                    </p>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <Monitor className="h-5 w-5 text-blue-500" />
                        <span>Windows (Windows 10/11)</span>
                      </li>
                      <li className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-2xl">🍎</span>
                        <span>macOS (10.13 o superior)</span>
                      </li>
                      <li className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <span className="text-2xl">🐧</span>
                        <span>Linux (Ubuntu, Debian, Fedora)</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Paso 2 */}
                <Card className="card-hover border-2 border-blue-200 dark:border-blue-800">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-lg">2</div>
                      <CardTitle>Instalar el Software</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Ejecuta el archivo descargado y sigue las instrucciones del instalador:
                    </p>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg border-l-4 border-blue-500">
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Windows</p>
                        <p className="text-xs text-muted-foreground">Ejecuta el .exe y acepta los controladores USB</p>
                      </div>
                      <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg border-l-4 border-gray-400">
                        <p className="text-sm font-medium">macOS</p>
                        <p className="text-xs text-muted-foreground">Arrastra Arduino.app a la carpeta Aplicaciones</p>
                      </div>
                      <div className="p-3 bg-orange-50 dark:bg-orange-950/30 rounded-lg border-l-4 border-orange-500">
                        <p className="text-sm font-medium text-orange-700 dark:text-orange-300">Linux</p>
                        <p className="text-xs text-muted-foreground">Extrae y ejecuta install.sh desde terminal</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Paso 3 */}
              <Card className="card-hover border-2 border-purple-200 dark:border-purple-800 mb-8">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-lg">3</div>
                    <CardTitle>Conectar tu Arduino</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <Usb className="h-12 w-12 mx-auto mb-3 text-teal-500" />
                      <p className="font-medium">Conecta por USB</p>
                      <p className="text-xs text-muted-foreground mt-1">Usa el cable incluido con tu placa</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <Settings className="h-12 w-12 mx-auto mb-3 text-blue-500" />
                      <p className="font-medium">Selecciona el Puerto</p>
                      <p className="text-xs text-muted-foreground mt-1">Herramientas → Puerto → COM/USB</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <Cpu className="h-12 w-12 mx-auto mb-3 text-purple-500" />
                      <p className="font-medium">Elige la Placa</p>
                      <p className="text-xs text-muted-foreground mt-1">Herramientas → Placa → Arduino Uno</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Verificación */}
              <Card className="bg-gradient-to-r from-green-500 to-teal-500 text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-4 bg-white/20 rounded-xl">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">¿Cómo verificar que funciona?</h3>
                      <p className="text-white/90 mt-1">
                        Abre el ejemplo: Archivo → Ejemplos → 01.Basics → Blink y haz clic en el botón ✓ (Verificar) 
                        y luego → (Subir). Si el LED integrado parpadea, ¡todo está correcto!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* SIMULADORES */}
          <section id="simuladores" className="min-h-screen py-16 bg-gray-50/50 dark:bg-gray-900/50">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">Sección 4</Badge>
                <h2 className="text-4xl font-bold mb-4">Simuladores de Arduino</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto recomienda estos simuladores para practicar sin necesidad de hardware físico.
                </p>
              </div>

              {/* Lista de Simuladores */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {/* Tinkercad */}
                <Card className="card-hover overflow-hidden">
                  <div className="h-32 bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center">
                    <div className="text-center text-white">
                      <span className="text-4xl">🔧</span>
                      <h3 className="text-xl font-bold mt-2">Tinkercad Circuits</h3>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Tinkercad (Autodesk)
                      <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Gratis</Badge>
                    </CardTitle>
                    <CardDescription>El más popular para principiantes</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Simulación en tiempo real de circuitos</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Editor de código integrado</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>No requiere instalación (web)</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Ideal para estudiantes del Prof. Mussetto</span>
                      </li>
                    </ul>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                      <Monitor className="h-4 w-4 mr-2" />
                      Abrir Tinkercad
                    </Button>
                  </CardContent>
                </Card>

                {/* Wokwi */}
                <Card className="card-hover overflow-hidden">
                  <div className="h-32 bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center">
                    <div className="text-center text-white">
                      <span className="text-4xl">⚡</span>
                      <h3 className="text-xl font-bold mt-2">Wokwi</h3>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      Wokwi Simulator
                      <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">Gratis</Badge>
                    </CardTitle>
                    <CardDescription>Simulador online moderno y rápido</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-4">
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Soporta ESP32, Raspberry Pi Pico</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Simulación de WiFi y Bluetooth</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Diagramas y código en vivo</span>
                      </li>
                      <li className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-green-500 mt-0.5" />
                        <span>Comparte proyectos con un link</span>
                      </li>
                    </ul>
                    <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                      <Monitor className="h-4 w-4 mr-2" />
                      Abrir Wokwi
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Más simuladores */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Otras Herramientas Recomendadas por el Profesor Mussetto</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-xl hover:border-teal-500 transition-colors">
                      <h4 className="font-bold flex items-center gap-2">
                        <span className="text-2xl">💻</span> Arduino Web Editor
                      </h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        Programa Arduino desde el navegador con tu cuenta de Arduino Cloud.
                      </p>
                      <Badge variant="outline" className="mt-2">Online</Badge>
                    </div>
                    <div className="p-4 border rounded-xl hover:border-teal-500 transition-colors">
                      <h4 className="font-bold flex items-center gap-2">
                        <span className="text-2xl">🖥️</span> Proteus
                      </h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        Simulación profesional con análisis de circuitos avanzado.
                      </p>
                      <Badge variant="outline" className="mt-2">Desktop</Badge>
                    </div>
                    <div className="p-4 border rounded-xl hover:border-teal-500 transition-colors">
                      <h4 className="font-bold flex items-center gap-2">
                        <span className="text-2xl">🔵</span> Fritzing
                      </h4>
                      <p className="text-sm text-muted-foreground mt-2">
                        Diseño de circuitos y PCBs con visualización de protoboard.
                      </p>
                      <Badge variant="outline" className="mt-2">Gratis</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Consejo */}
              <div className="p-6 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-950/30 dark:to-cyan-950/30 rounded-xl border border-teal-200 dark:border-teal-800">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-teal-500 rounded-xl text-white">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Consejo del Profesor Mussetto</h3>
                    <p className="text-muted-foreground mt-1">
                      "Antes de conectar cualquier componente real, siempre prueben su circuito en un simulador. 
                      Esto evita daños en los componentes y les permite experimentar sin miedo. 
                      Tinkercad es ideal para empezar, y Wokwi para proyectos más avanzados."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* PROGRAMACIÓN */}
          <section id="programacion" className="min-h-screen py-16">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4">Sección 5</Badge>
                <h2 className="text-4xl font-bold mb-4">Programación Arduino</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Aprende los fundamentos de la programación Arduino con el Profesor Mussetto.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="text-teal-500" />
                      void setup()
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">Se ejecuta una sola vez al encender el Arduino.</p>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`void setup() {
  pinMode(13, OUTPUT);
}`}
                    </pre>
                  </CardContent>
                </Card>

                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="text-teal-500" />
                      void loop()
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">Se ejecuta continuamente en bucle infinito.</p>
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`void loop() {
  digitalWrite(13, HIGH);
  delay(1000);
  digitalWrite(13, LOW);
  delay(1000);
}`}
                    </pre>
                  </CardContent>
                </Card>
              </div>

              <CodeEditor initialCode={codigoEjemplos.blink} title="Editor de Código Interactivo" />
            </div>
          </section>

          {/* LABORATORIO */}
          <section id="laboratorio" className="min-h-screen py-16 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950/20 dark:to-cyan-950/20">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4 bg-yellow-500 text-black">⭐ Interactivo</Badge>
                <h2 className="text-4xl font-bold mb-4">Laboratorio LED Virtual</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto te invita a practicar conectar un LED de forma segura y aprender sobre circuitos.
                </p>
              </div>

              <InteractiveLEDLab />
            </div>
          </section>

          {/* SENSORES */}
          <section id="sensores" className="min-h-screen py-16">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4">Sección 6</Badge>
                <h2 className="text-4xl font-bold mb-4">Sensores con Arduino</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto te enseña cómo Arduino puede interactuar con el mundo real a través de sensores.
                </p>
              </div>

              <SensorSimulators />
            </div>
          </section>

          {/* EJERCICIOS */}
          <section id="ejercicios" className="min-h-screen py-16 bg-gray-50/50 dark:bg-gray-900/50">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4">Sección 7</Badge>
                <h2 className="text-4xl font-bold mb-4">Ejercicios Interactivos</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto preparó este quiz para poner a prueba tus conocimientos de Arduino.
                </p>
              </div>

              <InteractiveQuiz />
            </div>
          </section>

          {/* PROYECTOS */}
          <section id="proyectos" className="min-h-screen py-16">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4">Sección 8</Badge>
                <h2 className="text-4xl font-bold mb-4">Proyectos Prácticos</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  El Profesor Mussetto te presenta estos proyectos para que pongas en práctica todo lo aprendido.
                </p>
              </div>

              <ProjectSimulators />
            </div>
          </section>

          {/* ERRORES */}
          <section id="errores" className="min-h-screen py-16 bg-gray-50/50 dark:bg-gray-900/50">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4">Sección 9</Badge>
                <h2 className="text-4xl font-bold mb-4">Errores Comunes</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {erroresComunes.map((error) => (
                  <Card key={error.id} className="card-hover">
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-full bg-red-100 dark:bg-red-900">
                          <AlertTriangle className="h-5 w-5 text-red-500" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{error.titulo}</CardTitle>
                          <CardDescription>{error.descripcion}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                        <p className="text-sm font-medium text-green-700 dark:text-green-400">✓ Solución:</p>
                        <pre className="text-sm text-green-600 dark:text-green-400 whitespace-pre-wrap mt-1">{error.solucion}</pre>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* CONSEJOS */}
          <section id="consejos" className="min-h-screen py-16">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <Badge className="mb-4">Sección 10</Badge>
                <h2 className="text-4xl font-bold mb-4">Consejos y Tips</h2>
              </div>

              <div className="grid gap-4 mb-12">
                {consejos.map((consejo) => (
                  <Card key={consejo.id} className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500">
                          <Lightbulb className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg mb-1">{consejo.titulo}</h3>
                          <p className="text-muted-foreground">{consejo.descripcion}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Final Card */}
              <Card className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white overflow-hidden">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">🎉</div>
                  <h3 className="text-2xl font-bold mb-2">¡Felicitaciones!</h3>
                  <p className="text-white/90 text-lg">
                    Has completado el curso de Arduino. Ahora estás listo para crear tus propios proyectos.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarAbierto && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={toggleSidebar} />
      )}
    </div>
  );
}
