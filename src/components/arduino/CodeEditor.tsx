'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Copy, Check, RotateCcw, AlertCircle, CheckCircle } from 'lucide-react';

interface CodeEditorProps {
  initialCode?: string;
  onExecute?: (code: string) => void;
  title?: string;
}

export default function CodeEditor({ 
  initialCode = '', 
  onExecute,
  title = 'Editor de Código Arduino'
}: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [copied, setCopied] = useState(false);
  const [executing, setExecuting] = useState(false);
  const [result, setResult] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode(initialCode);
    setResult(null);
  };

  const handleExecute = async () => {
    setExecuting(true);
    setResult(null);

    // Simular ejecución
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Análisis básico del código
    const hasSetup = code.includes('void setup()');
    const hasLoop = code.includes('void loop()');
    const hasPinMode = code.includes('pinMode');
    const hasDigitalWrite = code.includes('digitalWrite') || code.includes('analogWrite');

    if (!hasSetup || !hasLoop) {
      setResult({
        type: 'error',
        message: 'Error: El código debe tener las funciones setup() y loop()'
      });
    } else if (code.includes('pinMode(13, OUTPUT)') && code.includes('digitalWrite(13, HIGH)')) {
      setResult({
        type: 'success',
        message: '✓ Compilación exitosa!\n✓ LED del pin 13 encenderá\n✓ Código listo para cargar al Arduino'
      });
    } else if (hasPinMode || hasDigitalWrite) {
      setResult({
        type: 'success',
        message: '✓ Compilación exitosa!\n✓ Código listo para cargar al Arduino'
      });
    } else {
      setResult({
        type: 'info',
        message: 'Código compilado. Agrega más funcionalidad para ver resultados.'
      });
    }

    setExecuting(false);
    onExecute?.(code);
  };

  // Syntax highlighting básico
  const highlightSyntax = (text: string) => {
    const keywords = ['void', 'int', 'float', 'double', 'char', 'boolean', 'byte', 'long', 'short', 'unsigned', 'const', 'static'];
    const functions = ['setup', 'loop', 'pinMode', 'digitalWrite', 'digitalRead', 'analogWrite', 'analogRead', 'delay', 'delayMicroseconds', 'millis', 'micros', 'Serial', 'print', 'println', 'begin', 'HIGH', 'LOW', 'OUTPUT', 'INPUT', 'INPUT_PULLUP', 'true', 'false'];
    const numbers = /\b\d+\.?\d*\b/g;
    
    let highlighted = text;

    // Comentarios
    highlighted = highlighted.replace(/(\/\/.*$)/gm, '<span class="text-gray-500 italic">$1</span>');
    highlighted = highlighted.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-gray-500 italic">$1</span>');
    
    // Strings
    highlighted = highlighted.replace(/(".*?")/g, '<span class="text-amber-600">$1</span>');
    
    // Keywords
    keywords.forEach(kw => {
      const regex = new RegExp(`\\b(${kw})\\b`, 'g');
      highlighted = highlighted.replace(regex, '<span class="text-purple-600 dark:text-purple-400 font-semibold">$1</span>');
    });

    // Functions
    functions.forEach(fn => {
      const regex = new RegExp(`\\b(${fn})\\b`, 'g');
      highlighted = highlighted.replace(regex, '<span class="text-blue-600 dark:text-blue-400">$1</span>');
    });

    // Numbers
    highlighted = highlighted.replace(numbers, '<span class="text-green-600 dark:text-green-400">$&</span>');

    return highlighted;
  };

  return (
    <Card className="w-full overflow-hidden border-2 border-muted">
      <CardHeader className="bg-muted/50 pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            {title}
          </CardTitle>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={handleCopy}>
              {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative">
          {/* Line numbers */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-muted/30 text-right pr-2 pt-4 text-xs text-muted-foreground select-none font-mono overflow-hidden">
            {code.split('\n').map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>
          
          {/* Code area */}
          <div className="relative ml-12">
            {/* Highlighted code display */}
            <pre 
              className="absolute inset-0 p-4 text-sm font-mono leading-6 whitespace-pre-wrap pointer-events-none overflow-auto"
              dangerouslySetInnerHTML={{ __html: highlightSyntax(code) }}
            />
            {/* Editable textarea */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="relative w-full min-h-[250px] p-4 bg-transparent text-sm font-mono leading-6 resize-y focus:outline-none caret-black dark:caret-white text-transparent"
              spellCheck={false}
            />
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between p-3 bg-muted/30 border-t">
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs">.ino</Badge>
            <Badge variant="outline" className="text-xs">Arduino</Badge>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setResult({ type: 'info', message: 'Verificando código...' })}
            >
              Verificar
            </Button>
            <Button 
              size="sm"
              onClick={handleExecute}
              disabled={executing}
              className="bg-[#00979D] hover:bg-[#007a7f] text-white"
            >
              {executing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Ejecutando...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-2" />
                  Ejecutar
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Result area */}
        {result && (
          <div className={`p-4 border-t ${
            result.type === 'success' ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' :
            result.type === 'error' ? 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800' :
            'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800'
          }`}>
            <div className="flex items-start gap-2">
              {result.type === 'success' && <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />}
              {result.type === 'error' && <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />}
              {result.type === 'info' && <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />}
              <pre className={`text-sm whitespace-pre-wrap font-mono ${
                result.type === 'success' ? 'text-green-700 dark:text-green-300' :
                result.type === 'error' ? 'text-red-700 dark:text-red-300' :
                'text-blue-700 dark:text-blue-300'
              }`}>
                {result.message}
              </pre>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
