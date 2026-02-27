'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Thermometer, Waves, Sun, Activity, RotateCcw, Play, Pause } from 'lucide-react';

interface SensorSimulatorProps {
  type: 'temperature' | 'ultrasonic' | 'ldr';
}

export function TemperatureSensor() {
  const [temperature, setTemperature] = useState(25);
  const [isReading, setIsReading] = useState(true);
  const [history, setHistory] = useState<number[]>([25]);

  useEffect(() => {
    if (!isReading) return;

    const interval = setInterval(() => {
      setTemperature(prev => {
        const variation = (Math.random() - 0.5) * 2;
        const newTemp = Math.max(0, Math.min(50, prev + variation));
        setHistory(h => [...h.slice(-19), newTemp]);
        return newTemp;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isReading]);

  const getTempColor = (temp: number) => {
    if (temp < 15) return 'text-blue-500';
    if (temp < 25) return 'text-green-500';
    if (temp < 35) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Thermometer className="h-5 w-5 text-red-500" />
            Sensor de Temperatura LM35
          </CardTitle>
          <CardDescription>
            Simulación del sensor LM35 que mide temperatura ambiente
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Control de temperatura simulada */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Simular temperatura:</label>
            <Slider
              value={[temperature]}
              onValueChange={([v]) => {
                setTemperature(v);
                setHistory(h => [...h.slice(-19), v]);
              }}
              min={0}
              max={50}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0°C</span>
              <span>25°C</span>
              <span>50°C</span>
            </div>
          </div>

          {/* Controles */}
          <div className="flex gap-2">
            <Button
              onClick={() => setIsReading(!isReading)}
              variant={isReading ? 'destructive' : 'default'}
              className="flex-1"
            >
              {isReading ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isReading ? 'Pausar' : 'Continuar'}
            </Button>
            <Button
              onClick={() => {
                setTemperature(25);
                setHistory([25]);
              }}
              variant="outline"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          {/* Lectura actual */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-red-50 dark:from-blue-950 dark:to-red-950 text-center">
            <div className={`text-6xl font-bold ${getTempColor(temperature)}`}>
              {temperature.toFixed(1)}°C
            </div>
            <div className="text-sm text-muted-foreground mt-2">
              Valor analógico: {Math.round(temperature * 20.46)}
            </div>
            <Badge variant="outline" className="mt-2">
              Pin A0: {Math.round(temperature * 20.46)}
            </Badge>
          </div>

          {/* Historial gráfico simple */}
          <div className="h-24 flex items-end gap-1 p-2 bg-muted rounded-lg">
            {history.map((temp, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-blue-500 to-red-500 rounded-t transition-all duration-300"
                style={{ height: `${(temp / 50) * 100}%` }}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Diagrama de conexión */}
      <Card>
        <CardHeader>
          <CardTitle>Diagrama de Conexión</CardTitle>
        </CardHeader>
        <CardContent>
          <svg viewBox="0 0 300 350" className="w-full h-auto">
            {/* Arduino */}
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="120" height="180" rx="8" fill="#00979D" />
              <text x="60" y="160" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">ARDUINO</text>

              {/* Pines */}
              <circle cx="20" cy="25" r="6" fill="#f59e0b" />
              <text x="20" y="45" textAnchor="middle" fill="white" fontSize="8">5V</text>

              <circle cx="50" cy="25" r="6" fill="#1a1a1a" />
              <text x="50" y="45" textAnchor="middle" fill="white" fontSize="8">GND</text>

              <circle cx="80" cy="25" r="6" fill="#3b82f6" />
              <text x="80" y="45" textAnchor="middle" fill="white" fontSize="8">A0</text>

              {/* LED indicador */}
              <circle cx="60" cy="130" r="8" fill={temperature > 30 ? '#ff0000' : '#333'} className={temperature > 30 ? 'animate-pulse' : ''} />
            </g>

            {/* Sensor LM35 */}
            <g transform="translate(180, 50)">
              <rect x="0" y="0" width="80" height="100" rx="5" fill="#1a1a1a" />
              <text x="40" y="50" textAnchor="middle" fill="white" fontSize="10">LM35</text>

              {/* Pines del sensor */}
              <rect x="15" y="100" width="10" height="30" fill="#silver" />
              <rect x="35" y="100" width="10" height="30" fill="#silver" />
              <rect x="55" y="100" width="10" height="30" fill="#silver" />

              <text x="20" y="145" textAnchor="middle" fill="currentColor" fontSize="7">VCC</text>
              <text x="40" y="145" textAnchor="middle" fill="currentColor" fontSize="7">OUT</text>
              <text x="60" y="145" textAnchor="middle" fill="currentColor" fontSize="7">GND</text>
            </g>

            {/* Cables */}
            {/* VCC */}
            <path d="M30 35 L100 35 L100 60 L195 60" stroke="red" strokeWidth="3" fill="none" />
            {/* GND */}
            <path d="M60 35 L110 35 L110 70 L195 70" stroke="black" strokeWidth="3" fill="none" />
            {/* OUT */}
            <path d="M90 35 L120 35 L120 90 L215 90 L215 150" stroke="blue" strokeWidth="3" fill="none" />

            {/* Etiquetas de cables */}
            <g transform="translate(150, 200)">
              <rect x="0" y="0" width="130" height="80" rx="5" fill="hsl(var(--muted))" />
              <text x="65" y="20" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">Conexiones:</text>
              <circle cx="15" cy="35" r="5" fill="red" />
              <text x="25" y="38" fill="currentColor" fontSize="9">VCC → 5V</text>
              <circle cx="15" cy="50" r="5" fill="blue" />
              <text x="25" y="53" fill="currentColor" fontSize="9">OUT → A0</text>
              <circle cx="15" cy="65" r="5" fill="black" stroke="white" />
              <text x="25" y="68" fill="currentColor" fontSize="9">GND → GND</text>
            </g>

            {/* Lectura en tiempo real */}
            <g transform="translate(10, 220)">
              <rect x="0" y="0" width="120" height="60" rx="5" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
              <text x="60" y="20" textAnchor="middle" fill="currentColor" fontSize="10">Lectura Serial:</text>
              <text x="60" y="40" textAnchor="middle" fill="hsl(var(--primary))" fontSize="12" fontWeight="bold">
                {temperature.toFixed(1)}°C
              </text>
              <text x="60" y="55" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="8">
                analogRead(A0)
              </text>
            </g>

            {/* Código de ejemplo */}
            <g transform="translate(10, 290)">
              <rect x="0" y="0" width="280" height="50" rx="5" fill="#1a1a1a" />
              <text x="10" y="15" fill="#888" fontSize="7" fontFamily="monospace">
                int valor = analogRead(A0);
              </text>
              <text x="10" y="27" fill="#888" fontSize="7" fontFamily="monospace">
                float temp = valor * 0.488;
              </text>
              <text x="10" y="39" fill="#888" fontSize="7" fontFamily="monospace">
                Serial.println(temp);
              </text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}

export function UltrasonicSensor() {
  const [distance, setDistance] = useState(50);
  const [isReading, setIsReading] = useState(true);
  const [waves, setWaves] = useState<{ id: number; x: number; opacity: number }[]>([]);

  useEffect(() => {
    if (!isReading) return;

    const interval = setInterval(() => {
      setDistance(prev => {
        const variation = (Math.random() - 0.5) * 5;
        return Math.max(2, Math.min(400, prev + variation));
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isReading]);

  useEffect(() => {
    if (!isReading) return;

    const waveInterval = setInterval(() => {
      const newWave = { id: Date.now(), x: 0, opacity: 1 };
      setWaves(prev => [...prev.slice(-3), newWave]);
    }, 500);

    return () => clearInterval(waveInterval);
  }, [isReading]);

  const getDistanceColor = (dist: number) => {
    if (dist < 20) return 'text-red-500';
    if (dist < 50) return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Waves className="h-5 w-5 text-blue-500" />
            Sensor Ultrasonido HC-SR04
          </CardTitle>
          <CardDescription>
            Mide distancia usando ondas ultrasónicas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Control de distancia simulada */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Simular distancia (cm):</label>
            <Slider
              value={[distance]}
              onValueChange={([v]) => setDistance(v)}
              min={2}
              max={400}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>2cm</span>
              <span>200cm</span>
              <span>400cm</span>
            </div>
          </div>

          {/* Controles */}
          <div className="flex gap-2">
            <Button
              onClick={() => setIsReading(!isReading)}
              variant={isReading ? 'destructive' : 'default'}
              className="flex-1"
            >
              {isReading ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isReading ? 'Pausar' : 'Continuar'}
            </Button>
            <Button onClick={() => setDistance(50)} variant="outline">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          {/* Lectura actual */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 text-center">
            <div className={`text-5xl font-bold ${getDistanceColor(distance)}`}>
              {distance.toFixed(0)} cm
            </div>
            <div className="text-sm text-muted-foreground mt-2">
              Tiempo de eco: {((distance * 2) / 34300 * 1000000).toFixed(0)} μs
            </div>
            <Badge variant="outline" className="mt-2">
              Rango: 2cm - 400cm
            </Badge>
          </div>

          {/* Indicador visual de distancia */}
          <div className="relative h-20 bg-muted rounded-lg overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 transition-all duration-300"
              style={{ width: `${Math.min(100, (distance / 400) * 100)}%` }}
            />
            <div
              className="absolute top-0 bottom-0 w-1 bg-black dark:bg-white transition-all duration-300"
              style={{ left: `${Math.min(100, (distance / 400) * 100)}%` }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm font-bold bg-background/80 px-2 rounded">
                {distance.toFixed(0)} cm
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Diagrama de conexión */}
      <Card>
        <CardHeader>
          <CardTitle>Diagrama de Conexión</CardTitle>
        </CardHeader>
        <CardContent>
          <svg viewBox="0 0 300 350" className="w-full h-auto">
            {/* Arduino */}
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="100" height="150" rx="8" fill="#00979D" />
              <text x="50" y="130" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">ARDUINO</text>

              {/* Pines */}
              <circle cx="20" cy="25" r="5" fill="#f59e0b" />
              <text x="20" y="42" textAnchor="middle" fill="white" fontSize="7">5V</text>

              <circle cx="50" cy="25" r="5" fill="#1a1a1a" />
              <text x="50" y="42" textAnchor="middle" fill="white" fontSize="7">GND</text>

              <circle cx="80" cy="25" r="5" fill="#f59e0b" />
              <text x="80" y="42" textAnchor="middle" fill="white" fontSize="7">9</text>

              <circle cx="20" cy="55" r="5" fill="#f59e0b" />
              <text x="20" y="72" textAnchor="middle" fill="white" fontSize="7">10</text>
            </g>

            {/* Sensor HC-SR04 */}
            <g transform="translate(160, 20)">
              <rect x="0" y="0" width="100" height="45" rx="5" fill="#1a1a1a" />

              {/* Cilindros ultrasónicos */}
              <circle cx="25" cy="22" r="15" fill="#4a4a4a" stroke="#666" />
              <circle cx="75" cy="22" r="15" fill="#4a4a4a" stroke="#666" />

              {/* Pines */}
              <rect x="15" y="45" width="8" height="20" fill="#silver" />
              <rect x="35" y="45" width="8" height="20" fill="#silver" />
              <rect x="55" y="45" width="8" height="20" fill="#silver" />
              <rect x="75" y="45" width="8" height="20" fill="#silver" />

              <text x="19" y="78" textAnchor="middle" fill="currentColor" fontSize="6">VCC</text>
              <text x="39" y="78" textAnchor="middle" fill="currentColor" fontSize="6">TRIG</text>
              <text x="59" y="78" textAnchor="middle" fill="currentColor" fontSize="6">ECHO</text>
              <text x="79" y="78" textAnchor="middle" fill="currentColor" fontSize="6">GND</text>

              <text x="50" y="-5" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">HC-SR04</text>
            </g>

            {/* Ondas ultrasónicas animadas */}
            <g transform="translate(210, 42)">
              {isReading && waves.map(wave => (
                <circle
                  key={wave.id}
                  cx="0"
                  cy="0"
                  r={10 + (Date.now() - wave.id) % 100}
                  stroke="#3b82f6"
                  strokeWidth="2"
                  fill="none"
                  opacity={1 - ((Date.now() - wave.id) % 100) / 100}
                  className="animate-ping"
                />
              ))}
            </g>

            {/* Objeto detectado */}
            <g transform="translate(160 + Math.min(120, distance / 3), 100)">
              <rect x="0" y="0" width="30" height="50" rx="3" fill="#666" />
              <text x="15" y="65" textAnchor="middle" fill="currentColor" fontSize="8">Objeto</text>
            </g>

            {/* Cables */}
            <path d="M30 35 L140 35 L140 65 L175 65" stroke="red" strokeWidth="2" fill="none" />
            <path d="M60 35 L130 35 L130 55 L175 55" stroke="orange" strokeWidth="2" fill="none" />
            <path d="M90 35 L120 35 L120 75 L215 75" stroke="blue" strokeWidth="2" fill="none" />
            <path d="M30 65 L110 65 L110 85 L235 85" stroke="black" strokeWidth="2" fill="none" />

            {/* Conexiones */}
            <g transform="translate(10, 180)">
              <rect x="0" y="0" width="130" height="70" rx="5" fill="hsl(var(--muted))" />
              <text x="65" y="18" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">Conexiones:</text>
              <text x="10" y="32" fill="currentColor" fontSize="8">VCC → 5V</text>
              <text x="10" y="44" fill="currentColor" fontSize="8">TRIG → Pin 9</text>
              <text x="10" y="56" fill="currentColor" fontSize="8">ECHO → Pin 10</text>
              <text x="10" y="68" fill="currentColor" fontSize="8">GND → GND</text>
            </g>

            {/* Código */}
            <g transform="translate(150, 200)">
              <rect x="0" y="0" width="140" height="90" rx="5" fill="#1a1a1a" />
              <text x="10" y="15" fill="#569cd6" fontSize="7" fontFamily="monospace">digitalWrite(trig, HIGH);</text>
              <text x="10" y="27" fill="#569cd6" fontSize="7" fontFamily="monospace">delayMicroseconds(10);</text>
              <text x="10" y="39" fill="#569cd6" fontSize="7" fontFamily="monospace">digitalWrite(trig, LOW);</text>
              <text x="10" y="55" fill="#ce9178" fontSize="7" fontFamily="monospace">{"// Medir tiempo"}</text>
              <text x="10" y="67" fill="#569cd6" fontSize="7" fontFamily="monospace">duration = pulseIn(echo, HIGH);</text>
              <text x="10" y="79" fill="#569cd6" fontSize="7" fontFamily="monospace">distance = duration * 0.034/2;</text>
            </g>

            {/* Lectura */}
            <g transform="translate(10, 260)">
              <rect x="0" y="0" width="120" height="50" rx="5" fill="hsl(var(--card))" stroke="hsl(var(--border))" />
              <text x="60" y="18" textAnchor="middle" fill="currentColor" fontSize="9">Distancia:</text>
              <text x="60" y="38" textAnchor="middle" fill={getDistanceColor(distance)} fontSize="16" fontWeight="bold">
                {distance.toFixed(0)} cm
              </text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}

export function LDRSensor() {
  const [lightLevel, setLightLevel] = useState(500);
  const [isReading, setIsReading] = useState(true);
  const [ledOn, setLedOn] = useState(false);

  useEffect(() => {
    if (!isReading) return;

    const interval = setInterval(() => {
      setLightLevel(prev => {
        const variation = (Math.random() - 0.5) * 50;
        return Math.max(0, Math.min(1023, prev + variation));
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isReading]);

  useEffect(() => {
    setLedOn(lightLevel < 400);
  }, [lightLevel]);

  const getLightColor = (level: number) => {
    if (level < 200) return 'text-gray-400';
    if (level < 400) return 'text-yellow-300';
    if (level < 600) return 'text-yellow-400';
    if (level < 800) return 'text-orange-400';
    return 'text-orange-500';
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-yellow-500" />
            Sensor de Luz LDR
          </CardTitle>
          <CardDescription>
            Fotoresistencia que detecta el nivel de luz ambiente
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Control de luz simulada */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Simular nivel de luz:</label>
            <Slider
              value={[lightLevel]}
              onValueChange={([v]) => setLightLevel(v)}
              min={0}
              max={1023}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>🌑 Oscuro (0)</span>
              <span>☀️ Claro (1023)</span>
            </div>
          </div>

          {/* Controles */}
          <div className="flex gap-2">
            <Button
              onClick={() => setIsReading(!isReading)}
              variant={isReading ? 'destructive' : 'default'}
              className="flex-1"
            >
              {isReading ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
              {isReading ? 'Pausar' : 'Continuar'}
            </Button>
            <Button onClick={() => setLightLevel(500)} variant="outline">
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>

          {/* Lectura actual */}
          <div className={`p-6 rounded-xl text-center transition-colors duration-500 ${
            lightLevel < 400
              ? 'bg-gradient-to-br from-gray-800 to-gray-900 text-white'
              : 'bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950'
          }`}>
            <div className={`text-5xl font-bold ${getLightColor(lightLevel)}`}>
              {lightLevel}
            </div>
            <div className="text-sm text-muted-foreground mt-2">
              Valor analógico (0-1023)
            </div>
            <Badge variant="outline" className="mt-2">
              Voltaje: {((lightLevel / 1023) * 5).toFixed(2)}V
            </Badge>
          </div>

          {/* Estado del LED automático */}
          <div className="p-4 rounded-lg bg-muted flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">LED automático:</p>
              <p className="text-xs text-muted-foreground">
                Se enciende cuando luz &lt; 400
              </p>
            </div>
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
              ledOn ? 'bg-yellow-400 shadow-lg shadow-yellow-400/50' : 'bg-gray-300 dark:bg-gray-700'
            }`}>
              <Sun className={`h-6 w-6 ${ledOn ? 'text-yellow-900' : 'text-gray-500'}`} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Diagrama de conexión */}
      <Card>
        <CardHeader>
          <CardTitle>Diagrama de Conexión</CardTitle>
        </CardHeader>
        <CardContent>
          <svg viewBox="0 0 300 350" className="w-full h-auto">
            {/* Arduino */}
            <g transform="translate(10, 10)">
              <rect x="0" y="0" width="100" height="150" rx="8" fill="#00979D" />
              <text x="50" y="130" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">ARDUINO</text>

              {/* Pines */}
              <circle cx="20" cy="25" r="5" fill="#f59e0b" />
              <text x="20" y="42" textAnchor="middle" fill="white" fontSize="7">5V</text>

              <circle cx="50" cy="25" r="5" fill="#1a1a1a" />
              <text x="50" y="42" textAnchor="middle" fill="white" fontSize="7">GND</text>

              <circle cx="80" cy="25" r="5" fill="#3b82f6" />
              <text x="80" y="42" textAnchor="middle" fill="white" fontSize="7">A0</text>

              <circle cx="20" cy="55" r="5" fill="#f59e0b" />
              <text x="20" y="72" textAnchor="middle" fill="white" fontSize="7">13</text>
            </g>

            {/* LDR (fotoresistencia) */}
            <g transform="translate(160, 30)">
              <circle cx="40" cy="30" r="25" fill="#8B4513" stroke="#654321" strokeWidth="3" />
              <path d="M25 20 Q40 35, 55 20" stroke="#silver" strokeWidth="2" fill="none" />
              <path d="M25 40 Q40 25, 55 40" stroke="#silver" strokeWidth="2" fill="none" />

              {/* Símbolo de luz */}
              <g transform="translate(40, -20)">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1="0"
                    x2={15 * Math.cos(angle * Math.PI / 180)}
                    y2={15 * Math.sin(angle * Math.PI / 180)}
                    stroke={lightLevel > 500 ? '#FFD700' : '#888'}
                    strokeWidth="2"
                    opacity={lightLevel / 1023}
                  />
                ))}
              </g>

              <text x="40" y="70" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">LDR</text>
            </g>

            {/* Resistencia fija 10k */}
            <g transform="translate(160, 100)">
              <rect x="20" y="0" width="40" height="12" rx="2" fill="#d4a574" />
              <rect x="25" y="2" width="5" height="8" fill="#8b4513" />
              <rect x="32" y="2" width="5" height="8" fill="#1a1a1a" />
              <rect x="39" y="2" width="5" height="8" fill="#ff8c00" />
              <rect x="46" y="2" width="5" height="8" fill="#ffd700" />
              <text x="40" y="25" textAnchor="middle" fill="currentColor" fontSize="8">10kΩ</text>
            </g>

            {/* LED */}
            <g transform="translate(200, 150)">
              <ellipse cx="20" cy="0" rx="15" ry="10" fill={ledOn ? '#ff0000' : '#aa0000'} style={{ filter: ledOn ? 'drop-shadow(0 0 10px #ff0000)' : 'none' }} />
              <rect x="10" y="8" width="20" height="25" fill="#888" />
              <text x="20" y="-15" textAnchor="middle" fill="currentColor" fontSize="10">LED</text>
            </g>

            {/* Cables */}
            {/* LDR a 5V */}
            <path d="M30 35 L140 35 L140 55 L160 55" stroke="red" strokeWidth="2" fill="none" />
            {/* LDR a A0 y resistencia */}
            <path d="M90 35 L130 35 L130 80 L160 80 L160 60" stroke="blue" strokeWidth="2" fill="none" />
            <path d="M200 106 L220 106 L220 130 L160 130 L160 80" stroke="blue" strokeWidth="2" fill="none" />
            {/* Resistencia a GND */}
            <path d="M200 106 L240 106 L240 160 L60 35" stroke="black" strokeWidth="2" fill="none" />
            {/* LED a pin 13 */}
            <path d="M30 65 L50 65 L50 100 L120 100 L120 160 L210 160" stroke="orange" strokeWidth="2" fill="none" />
            {/* LED a GND */}
            <path d="M220 183 L220 200 L60 200 L60 35" stroke="black" strokeWidth="2" fill="none" />

            {/* Conexiones */}
            <g transform="translate(10, 220)">
              <rect x="0" y="0" width="280" height="60" rx="5" fill="hsl(var(--muted))" />
              <text x="140" y="18" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="bold">Divisor de Voltaje:</text>
              <text x="10" y="35" fill="currentColor" fontSize="8">• LDR conectada entre 5V y A0</text>
              <text x="10" y="50" fill="currentColor" fontSize="8">• Resistencia 10kΩ entre A0 y GND</text>
            </g>

            {/* Código */}
            <g transform="translate(10, 290)">
              <rect x="0" y="0" width="280" height="55" rx="5" fill="#1a1a1a" />
              <text x="10" y="15" fill="#569cd6" fontSize="7" fontFamily="monospace">int luz = analogRead(A0);</text>
              <text x="10" y="27" fill="#569cd6" fontSize="7" fontFamily="monospace">if(luz &lt; 400) {'{'}</text>
              <text x="10" y="39" fill="#569cd6" fontSize="7" fontFamily="monospace">  digitalWrite(13, HIGH);  // LED on</text>
              <text x="10" y="51" fill="#569cd6" fontSize="7" fontFamily="monospace">{'}'} else {'{'} digitalWrite(13, LOW); {'}'}</text>
            </g>
          </svg>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SensorSimulator() {
  return (
    <Tabs defaultValue="temperature" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="temperature" className="flex items-center gap-2">
          <Thermometer className="h-4 w-4" />
          <span className="hidden sm:inline">Temperatura</span>
        </TabsTrigger>
        <TabsTrigger value="ultrasonic" className="flex items-center gap-2">
          <Waves className="h-4 w-4" />
          <span className="hidden sm:inline">Ultrasonido</span>
        </TabsTrigger>
        <TabsTrigger value="ldr" className="flex items-center gap-2">
          <Sun className="h-4 w-4" />
          <span className="hidden sm:inline">Luz (LDR)</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="temperature" className="mt-6">
        <TemperatureSensor />
      </TabsContent>
      <TabsContent value="ultrasonic" className="mt-6">
        <UltrasonicSensor />
      </TabsContent>
      <TabsContent value="ldr" className="mt-6">
        <LDRSensor />
      </TabsContent>
    </Tabs>
  );
}
