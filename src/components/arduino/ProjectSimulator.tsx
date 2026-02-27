'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, RotateCcw, Lightbulb, Droplets, Bell, TrafficCone } from 'lucide-react';

// Proyecto 1: Semáforo
function SemaforoProject() {
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState(0); // 0: verde, 1: amarillo, 2: rojo
  const [speed, setSpeed] = useState(1);

  const phaseDurations = [3000, 1000, 4000]; // verde, amarillo, rojo

  useEffect(() => {
    if (!isRunning) return;

    const timer = setTimeout(() => {
      setPhase((prev) => (prev + 1) % 3);
    }, phaseDurations[phase] / speed);

    return () => clearTimeout(timer);
  }, [isRunning, phase, speed]);

  const toggleSimulation = () => setIsRunning(!isRunning);
  const resetSimulation = () => {
    setIsRunning(false);
    setPhase(0);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrafficCone className="h-5 w-5 text-orange-500" />
            Proyecto: Semáforo Automático
          </CardTitle>
          <CardDescription>
            Simula un semáforo con secuencia automática de luces
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Controles */}
          <div className="flex gap-2">
            <Button onClick={toggleSimulation} className="flex-1">
              {isRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isRunning ? 'Pausar' : 'Iniciar'}
            </Button>
            <Button onClick={resetSimulation} variant="outline">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          {/* Velocidad */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Velocidad: {speed}x</label>
            <Slider value={[speed]} onValueChange={([v]) => setSpeed(v)} min={0.5} max={3} step={0.5} />
          </div>

          {/* Semáforo visual */}
          <div className="flex justify-center">
            <div className="bg-gray-800 p-4 rounded-2xl shadow-xl">
              <div className="flex flex-col gap-3">
                {/* Luz roja */}
                <div
                  className={`w-20 h-20 rounded-full transition-all duration-300 ${
                    phase === 2
                      ? 'bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.8)]'
                      : 'bg-red-900'
                  }`}
                />
                {/* Luz amarilla */}
                <div
                  className={`w-20 h-20 rounded-full transition-all duration-300 ${
                    phase === 1
                      ? 'bg-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.8)]'
                      : 'bg-yellow-900'
                  }`}
                />
                {/* Luz verde */}
                <div
                  className={`w-20 h-20 rounded-full transition-all duration-300 ${
                    phase === 0
                      ? 'bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.8)]'
                      : 'bg-green-900'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Estado actual */}
          <div className="flex justify-center gap-2">
            <Badge variant={phase === 2 ? 'destructive' : 'outline'}>ROJO</Badge>
            <Badge variant={phase === 1 ? 'default' : 'outline'} className={phase === 1 ? 'bg-yellow-500' : ''}>AMARILLO</Badge>
            <Badge variant={phase === 0 ? 'default' : 'outline'} className={phase === 0 ? 'bg-green-500' : ''}>VERDE</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Diagrama y código */}
      <Card>
        <CardHeader>
          <CardTitle>Diagrama y Código</CardTitle>
        </CardHeader>
        <CardContent>
          <svg viewBox="0 0 300 350" className="w-full h-auto">
            {/* Arduino */}
            <g transform="translate(10, 20)">
              <rect x="0" y="0" width="100" height="120" rx="8" fill="#00979D" />
              <text x="50" y="100" textAnchor="middle" fill="white" fontSize="10">ARDUINO</text>

              {/* Pines */}
              <circle cx="20" cy="20" r="5" fill="#f59e0b" />
              <text x="20" y="35" textAnchor="middle" fill="white" fontSize="7">10</text>
              <circle cx="50" cy="20" r="5" fill="#f59e0b" />
              <text x="50" y="35" textAnchor="middle" fill="white" fontSize="7">11</text>
              <circle cx="80" cy="20" r="5" fill="#f59e0b" />
              <text x="80" y="35" textAnchor="middle" fill="white" fontSize="7">12</text>
            </g>

            {/* LEDs */}
            <g transform="translate(150, 20)">
              {/* LED Rojo */}
              <circle cx="50" cy="30" r="15" fill={phase === 2 ? '#ef4444' : '#7f1d1d'} className={phase === 2 ? 'animate-pulse' : ''} />
              <text x="50" y="55" textAnchor="middle" fill="currentColor" fontSize="8">Rojo (Pin 10)</text>

              {/* LED Amarillo */}
              <circle cx="50" cy="90" r="15" fill={phase === 1 ? '#facc15' : '#713f12'} className={phase === 1 ? 'animate-pulse' : ''} />
              <text x="50" y="115" textAnchor="middle" fill="currentColor" fontSize="8">Amarillo (Pin 11)</text>

              {/* LED Verde */}
              <circle cx="50" cy="150" r="15" fill={phase === 0 ? '#22c55e' : '#14532d'} className={phase === 0 ? 'animate-pulse' : ''} />
              <text x="50" y="175" textAnchor="middle" fill="currentColor" fontSize="8">Verde (Pin 12)</text>
            </g>

            {/* Cables */}
            <path d="M30 45 L130 50" stroke="red" strokeWidth="2" fill="none" />
            <path d="M60 45 L130 110" stroke="yellow" strokeWidth="2" fill="none" />
            <path d="M90 45 L130 170" stroke="green" strokeWidth="2" fill="none" />

            {/* Resistencias */}
            <g transform="translate(160, 190)">
              <text x="40" y="0" textAnchor="middle" fill="currentColor" fontSize="8">Resistencias 220Ω</text>
              {[0, 50, 100].map((y, i) => (
                <rect key={i} x="30" y={10 + y} width="20" height="8" fill="#d4a574" />
              ))}
            </g>

            {/* GND */}
            <path d="M200 200 L200 250 L60 250 L60 140" stroke="black" strokeWidth="2" fill="none" />
            <text x="130" y="270" textAnchor="middle" fill="currentColor" fontSize="8">Conexión a GND</text>

            {/* Código */}
            <g transform="translate(10, 280)">
              <rect x="0" y="0" width="280" height="65" rx="5" fill="#1a1a1a" />
              <text x="10" y="12" fill="#569cd6" fontSize="6" fontFamily="monospace">{'if (state == 0) {'}</text>
              <text x="20" y="22" fill="#569cd6" fontSize="6" fontFamily="monospace">  digitalWrite(12, HIGH); delay(3000);</text>
              <text x="10" y="32" fill="#569cd6" fontSize="6" fontFamily="monospace">{'} else if (state == 1) {'}</text>
              <text x="20" y="42" fill="#569cd6" fontSize="6" fontFamily="monospace">  digitalWrite(11, HIGH); delay(1000);</text>
              <text x="10" y="52" fill="#569cd6" fontSize="6" fontFamily="monospace">{'} else { digitalWrite(10, HIGH); }'}</text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}

// Proyecto 2: Alarma
function AlarmaProject() {
  const [isRunning, setIsRunning] = useState(false);
  const [distance, setDistance] = useState(100);
  const [waterLevel, setWaterLevel] = useState(80);
  const [beepPhase, setBeepPhase] = useState(false);

  const THRESHOLD = 30;

  // Derivar valores computados
  const alarmTriggered = distance < THRESHOLD;
  const pumpActive = isRunning && distance < THRESHOLD;

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setDistance(prev => {
        const variation = (Math.random() - 0.5) * 20;
        return Math.max(5, Math.min(200, prev + variation));
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Efecto para el beep de la alarma
  useEffect(() => {
    let beepInterval: NodeJS.Timeout | null = null;
    
    if (isRunning && alarmTriggered) {
      beepInterval = setInterval(() => {
        setBeepPhase(prev => !prev);
      }, 200);
    }
    
    return () => {
      if (beepInterval) clearInterval(beepInterval);
    };
  }, [isRunning, alarmTriggered]);

  // Reset beepPhase cuando la alarma no está activa - usando un efecto separado con cleanup
  useEffect(() => {
    if (!isRunning || !alarmTriggered) {
      // Usar setTimeout para evitar setState síncrono
      const timeout = setTimeout(() => {
        setBeepPhase(false);
      }, 0);
      return () => clearTimeout(timeout);
    }
  }, [isRunning, alarmTriggered]);

  const resetSimulation = () => {
    setIsRunning(false);
    setDistance(100);
    setWaterLevel(80);
    setBeepPhase(false);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-purple-500" />
            Proyecto: Alarma con Sensor
          </CardTitle>
          <CardDescription>
            Alarma que se activa cuando detecta un objeto cercano
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Controles */}
          <div className="flex gap-2">
            <Button onClick={() => setIsRunning(!isRunning)} className="flex-1">
              {isRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isRunning ? 'Pausar' : 'Iniciar'}
            </Button>
            <Button onClick={resetSimulation} variant="outline">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          {/* Simulación de distancia */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Simular distancia: {distance.toFixed(0)} cm</label>
            <Slider
              value={[distance]}
              onValueChange={([v]) => setDistance(v)}
              min={5}
              max={200}
              className="w-full"
            />
          </div>

          {/* Visualización */}
          <div className="relative h-32 bg-muted rounded-lg overflow-hidden">
            {/* Objeto */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-12 h-20 bg-gray-500 rounded transition-all duration-300"
              style={{ left: `${Math.min(85, (distance / 200) * 100)}%` }}
            />
            {/* Sensor */}
            <div className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-12 bg-blue-500 rounded" />
            {/* Ondas */}
            {isRunning && (
              <div className="absolute left-12 top-1/2 -translate-y-1/2">
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className="absolute w-4 h-8 border-l-2 border-blue-400 animate-ping"
                    style={{ left: i * 20, animationDelay: `${i * 0.3}s` }}
                  />
                ))}
              </div>
            )}
            {/* Umbral */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-red-500"
              style={{ left: `${(THRESHOLD / 200) * 100}%` }}
            />
            <text className="absolute bottom-1 text-xs" style={{ left: `${(THRESHOLD / 200) * 100}%` }} fill="currentColor">
              Umbral
            </text>
          </div>

          {/* Estado de alarma */}
          <div className={`p-6 rounded-xl text-center transition-all ${
            alarmTriggered
              ? 'bg-red-500 text-white animate-pulse'
              : 'bg-green-500 text-white'
          }`}>
            <Bell className={`h-10 w-10 mx-auto mb-2 ${alarmTriggered && beepPhase ? 'animate-bounce' : ''}`} />
            <p className="font-bold text-lg">
              {alarmTriggered ? '¡ALARMA ACTIVADA!' : 'Sistema Seguro'}
            </p>
            <p className="text-sm opacity-80">
              Distancia: {distance.toFixed(0)} cm | Umbral: {THRESHOLD} cm
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Diagrama */}
      <Card>
        <CardHeader>
          <CardTitle>Diagrama y Código</CardTitle>
        </CardHeader>
        <CardContent>
          <svg viewBox="0 0 300 350" className="w-full h-auto">
            {/* Arduino */}
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="100" height="130" rx="8" fill="#00979D" />
              <text x="50" y="115" textAnchor="middle" fill="white" fontSize="10">ARDUINO</text>

              <circle cx="20" cy="25" r="5" fill="#f59e0b" />
              <text x="20" y="42" textAnchor="middle" fill="white" fontSize="7">9</text>
              <circle cx="50" cy="25" r="5" fill="#f59e0b" />
              <text x="50" y="42" textAnchor="middle" fill="white" fontSize="7">10</text>
              <circle cx="80" cy="25" r="5" fill="#f59e0b" />
              <text x="80" y="42" textAnchor="middle" fill="white" fontSize="7">13</text>
            </g>

            {/* HC-SR04 */}
            <g transform="translate(130, 20)">
              <rect x="0" y="0" width="80" height="40" fill="#1a1a1a" rx="5" />
              <circle cx="20" cy="20" r="12" fill="#4a4a4a" />
              <circle cx="60" cy="20" r="12" fill="#4a4a4a" />
              <text x="40" y="55" textAnchor="middle" fill="currentColor" fontSize="8">HC-SR04</text>
            </g>

            {/* Buzzer */}
            <g transform="translate(130, 90)">
              <circle cx="40" cy="20" r="20" fill="#1a1a1a" />
              <circle cx="40" cy="20" r="15" fill="#333" />
              <circle cx="40" cy="20" r="10" fill={alarmTriggered && beepPhase ? '#00ff00' : '#444'} />
              <text x="40" y="55" textAnchor="middle" fill="currentColor" fontSize="8">Buzzer</text>
            </g>

            {/* LED indicador */}
            <g transform="translate(130, 160)">
              <circle cx="40" cy="10" r="10" fill={alarmTriggered ? '#ff0000' : '#7f1d1d'} className={alarmTriggered ? 'animate-pulse' : ''} />
              <text x="40" y="30" textAnchor="middle" fill="currentColor" fontSize="8">LED Alarma</text>
            </g>

            {/* Código */}
            <g transform="translate(10, 210)">
              <rect x="0" y="0" width="280" height="80" rx="5" fill="#1a1a1a" />
              <text x="10" y="12" fill="#ce9178" fontSize="6" fontFamily="monospace">{"// Leer distancia"}</text>
              <text x="10" y="24" fill="#569cd6" fontSize="6" fontFamily="monospace">distancia = medirDistancia();</text>
              <text x="10" y="36" fill="#569cd6" fontSize="6" fontFamily="monospace">{'if (distancia < 30) {'}</text>
              <text x="10" y="48" fill="#569cd6" fontSize="6" fontFamily="monospace">  digitalWrite(13, HIGH);  {"// LED on"}</text>
              <text x="10" y="60" fill="#569cd6" fontSize="6" fontFamily="monospace">  tone(buzzerPin, 1000);   {"// Alarma on"}</text>
              <text x="10" y="72" fill="#569cd6" fontSize="6" fontFamily="monospace">{'} else { noTone(buzzerPin); }'}</text>
            </g>

            {/* Componentes */}
            <g transform="translate(10, 300)">
              <rect x="0" y="0" width="280" height="40" rx="5" fill="hsl(var(--muted))" />
              <text x="140" y="15" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="bold">Componentes:</text>
              <text x="10" y="30" fill="currentColor" fontSize="8">• Arduino UNO</text>
              <text x="90" y="30" fill="currentColor" fontSize="8">• HC-SR04</text>
              <text x="160" y="30" fill="currentColor" fontSize="8">• Buzzer</text>
              <text x="220" y="30" fill="currentColor" fontSize="8">• LED + R</text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}

// Proyecto 3: Riego Automático
function RiegoProject() {
  const [isRunning, setIsRunning] = useState(false);
  const [humidity, setHumidity] = useState(50);
  const [waterLevel, setWaterLevel] = useState(80);

  const MIN_HUMIDITY = 30;

  // Calcular si la bomba debe estar activa (derivado del estado)
  const pumpActive = isRunning && humidity < MIN_HUMIDITY && waterLevel > 0;

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setHumidity(prev => {
        let newHumidity = prev;
        if (pumpActive && waterLevel > 0) {
          newHumidity = Math.min(100, prev + 2);
        } else {
          newHumidity = Math.max(0, prev - 0.5);
        }
        return newHumidity;
      });

      if (pumpActive) {
        setWaterLevel(prev => Math.max(0, prev - 0.5));
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isRunning, pumpActive, waterLevel]);

  const resetSimulation = () => {
    setIsRunning(false);
    setHumidity(50);
    setWaterLevel(80);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="h-5 w-5 text-blue-500" />
            Proyecto: Riego Automático
          </CardTitle>
          <CardDescription>
            Sistema que riega automáticamente cuando el suelo está seco
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Controles */}
          <div className="flex gap-2">
            <Button onClick={() => setIsRunning(!isRunning)} className="flex-1">
              {isRunning ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isRunning ? 'Pausar' : 'Iniciar'}
            </Button>
            <Button onClick={resetSimulation} variant="outline">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          {/* Control de humedad */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Simular humedad del suelo: {humidity.toFixed(0)}%</label>
            <Slider
              value={[humidity]}
              onValueChange={([v]) => setHumidity(v)}
              min={0}
              max={100}
              className="w-full"
            />
          </div>

          {/* Visualización */}
          <div className="grid grid-cols-2 gap-4">
            {/* Planta */}
            <div className="relative p-4 rounded-lg bg-muted text-center">
              <div className="text-6xl mb-2">{humidity < 30 ? '🥀' : humidity < 60 ? '🌱' : '🌿'}</div>
              <p className="text-sm font-medium">
                {humidity < 30 ? 'Necesita agua!' : humidity < 60 ? 'Sana' : 'Bien hidratada'}
              </p>
              <p className="text-2xl font-bold mt-2">{humidity.toFixed(0)}%</p>
            </div>

            {/* Bomba */}
            <div className={`p-4 rounded-lg text-center transition-all ${
              pumpActive
                ? 'bg-blue-500 text-white animate-pulse'
                : 'bg-muted'
            }`}>
              <Droplets className={`h-12 w-12 mx-auto mb-2 ${pumpActive ? 'animate-bounce' : ''}`} />
              <p className="text-sm font-medium">
                {pumpActive ? 'BOMBA ACTIVA' : 'Bomba Inactiva'}
              </p>
              <p className="text-sm mt-1">
                Tanque: {waterLevel.toFixed(0)}%
              </p>
            </div>
          </div>

          {/* Indicadores */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">Humedad del suelo:</span>
              <Badge variant={humidity < MIN_HUMIDITY ? 'destructive' : 'default'} className={humidity >= MIN_HUMIDITY ? 'bg-green-500' : ''}>
                {humidity.toFixed(0)}%
              </Badge>
            </div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  humidity < MIN_HUMIDITY ? 'bg-red-500' : 'bg-green-500'
                }`}
                style={{ width: `${humidity}%` }}
              />
            </div>

            <div className="flex items-center justify-between mt-4">
              <span className="text-sm">Nivel del tanque:</span>
              <Badge variant={waterLevel < 20 ? 'destructive' : 'outline'}>
                {waterLevel.toFixed(0)}%
              </Badge>
            </div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${waterLevel}%` }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Diagrama */}
      <Card>
        <CardHeader>
          <CardTitle>Diagrama y Código</CardTitle>
        </CardHeader>
        <CardContent>
          <svg viewBox="0 0 300 350" className="w-full h-auto">
            {/* Arduino */}
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="100" height="130" rx="8" fill="#00979D" />
              <text x="50" y="115" textAnchor="middle" fill="white" fontSize="10">ARDUINO</text>

              <circle cx="20" cy="25" r="5" fill="#3b82f6" />
              <text x="20" y="42" textAnchor="middle" fill="white" fontSize="7">A0</text>
              <circle cx="50" cy="25" r="5" fill="#f59e0b" />
              <text x="50" y="42" textAnchor="middle" fill="white" fontSize="7">7</text>
              <circle cx="80" cy="25" r="5" fill="#1a1a1a" />
              <text x="80" y="42" textAnchor="middle" fill="white" fontSize="7">GND</text>
            </g>

            {/* Sensor humedad */}
            <g transform="translate(130, 20)">
              <rect x="0" y="0" width="60" height="50" rx="5" fill="#8B4513" />
              <rect x="25" y="50" width="10" height="30" fill="#silver" />
              <text x="30" y="90" textAnchor="middle" fill="currentColor" fontSize="8">Sensor</text>
              <text x="30" y="100" textAnchor="middle" fill="currentColor" fontSize="8">Humedad</text>
            </g>

            {/* Bomba de agua */}
            <g transform="translate(130, 120)">
              <rect x="0" y="0" width="60" height="40" rx="5" fill="#1a1a1a" />
              <circle cx="30" cy="20" r="15" fill={pumpActive ? '#3b82f6' : '#333'} className={pumpActive ? 'animate-pulse' : ''} />
              <text x="30" y="55" textAnchor="middle" fill="currentColor" fontSize="8">Bomba</text>
              {pumpActive && (
                <>
                  <line x1="30" y1="40" x2="30" y2="80" stroke="#3b82f6" strokeWidth="3" className="animate-pulse" />
                  <text x="30" y="95" textAnchor="middle" fill="#3b82f6" fontSize="6">💧</text>
                </>
              )}
            </g>

            {/* Relé */}
            <g transform="translate(220, 60)">
              <rect x="0" y="0" width="50" height="40" rx="3" fill="#00979D" />
              <text x="25" y="25" textAnchor="middle" fill="white" fontSize="7">RELÉ</text>
              <text x="25" y="55" textAnchor="middle" fill="currentColor" fontSize="7">Módulo</text>
            </g>

            {/* Planta */}
            <g transform="translate(130, 220)">
              <text x="40" y="0" textAnchor="middle" fontSize="30">
                {humidity < 30 ? '🥀' : '🌿'}
              </text>
              <rect x="20" y="35" width="40" height="30" rx="3" fill="#8B4513" />
              <text x="40" y="80" textAnchor="middle" fill="currentColor" fontSize="8">Maceta</text>
            </g>

            {/* Código */}
            <g transform="translate(10, 270)">
              <rect x="0" y="0" width="280" height="70" rx="5" fill="#1a1a1a" />
              <text x="10" y="12" fill="#569cd6" fontSize="6" fontFamily="monospace">int humedad = analogRead(A0);</text>
              <text x="10" y="24" fill="#569cd6" fontSize="6" fontFamily="monospace">{'if (humedad < 300) {'}</text>
              <text x="10" y="36" fill="#ce9178" fontSize="6" fontFamily="monospace">  {"// Suelo seco - activar bomba"}</text>
              <text x="10" y="48" fill="#569cd6" fontSize="6" fontFamily="monospace">  digitalWrite(7, HIGH);</text>
              <text x="10" y="60" fill="#569cd6" fontSize="6" fontFamily="monospace">{'} else { digitalWrite(7, LOW); }'}</text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ProjectSimulator() {
  return (
    <Tabs defaultValue="semaforo" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="semaforo" className="flex items-center gap-2">
          <TrafficCone className="h-4 w-4" />
          <span className="hidden sm:inline">Semáforo</span>
        </TabsTrigger>
        <TabsTrigger value="alarma" className="flex items-center gap-2">
          <Bell className="h-4 w-4" />
          <span className="hidden sm:inline">Alarma</span>
        </TabsTrigger>
        <TabsTrigger value="riego" className="flex items-center gap-2">
          <Droplets className="h-4 w-4" />
          <span className="hidden sm:inline">Riego</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="semaforo" className="mt-6">
        <SemaforoProject />
      </TabsContent>
      <TabsContent value="alarma" className="mt-6">
        <AlarmaProject />
      </TabsContent>
      <TabsContent value="riego" className="mt-6">
        <RiegoProject />
      </TabsContent>
    </Tabs>
  );
}
