'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  ChevronLeft,
  HelpCircle,
  Lightbulb
} from 'lucide-react';
import { preguntasQuiz } from '@/data/arduino-data';

interface QuizState {
  currentQuestion: number;
  selectedAnswer: string | number | null;
  isAnswered: boolean;
  score: number;
  showResults: boolean;
  answers: (string | number | null)[];
}

export default function Quiz() {
  const [state, setState] = useState<QuizState>({
    currentQuestion: 0,
    selectedAnswer: null,
    isAnswered: false,
    score: 0,
    showResults: false,
    answers: [],
  });

  // Mezclar preguntas pero mantener orden consistente
  const questions = useMemo(() => {
    return [...preguntasQuiz].sort((a, b) => a.id - b.id);
  }, []);

  const currentQ = questions[state.currentQuestion];
  const totalQuestions = questions.length;
  const progress = ((state.currentQuestion + 1) / totalQuestions) * 100;

  const handleSelectAnswer = (value: string) => {
    if (state.isAnswered) return;

    const answer = currentQ.tipo === 'multiple' ? parseInt(value) : value;
    setState(prev => ({
      ...prev,
      selectedAnswer: answer,
    }));
  };

  const handleConfirmAnswer = () => {
    if (state.selectedAnswer === null) return;

    const isCorrect = state.selectedAnswer === currentQ.respuestaCorrecta;

    setState(prev => ({
      ...prev,
      isAnswered: true,
      score: isCorrect ? prev.score + 1 : prev.score,
      answers: [...prev.answers, state.selectedAnswer],
    }));
  };

  const handleNextQuestion = () => {
    if (state.currentQuestion < totalQuestions - 1) {
      setState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1,
        selectedAnswer: null,
        isAnswered: false,
      }));
    } else {
      setState(prev => ({
        ...prev,
        showResults: true,
      }));
    }
  };

  const handlePrevQuestion = () => {
    if (state.currentQuestion > 0) {
      setState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion - 1,
        selectedAnswer: prev.answers[prev.currentQuestion - 1] || null,
        isAnswered: prev.answers[prev.currentQuestion - 1] !== null,
      }));
    }
  };

  const handleRestart = () => {
    setState({
      currentQuestion: 0,
      selectedAnswer: null,
      isAnswered: false,
      score: 0,
      showResults: false,
      answers: [],
    });
  };

  const getScoreColor = () => {
    const percentage = (state.score / totalQuestions) * 100;
    if (percentage >= 80) return 'text-green-500';
    if (percentage >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreMessage = () => {
    const percentage = (state.score / totalQuestions) * 100;
    if (percentage === 100) return '¡Perfecto! ¡Eres un experto en Arduino!';
    if (percentage >= 80) return '¡Excelente! Tienes muy buenos conocimientos.';
    if (percentage >= 60) return '¡Bien! Pero puedes mejorar.';
    if (percentage >= 40) return 'Necesitas repasar algunos conceptos.';
    return 'Te recomendamos revisar el material del curso.';
  };

  // Pantalla de resultados
  if (state.showResults) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mb-4">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <CardTitle className="text-2xl">¡Quiz Completado!</CardTitle>
          <CardDescription>
            Has terminado el cuestionario de Arduino
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Puntuación */}
          <div className="text-center p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5">
            <div className={`text-6xl font-bold ${getScoreColor()}`}>
              {state.score}/{totalQuestions}
            </div>
            <div className="text-muted-foreground mt-2">
              {Math.round((state.score / totalQuestions) * 100)}% de aciertos
            </div>
          </div>

          {/* Mensaje */}
          <div className="text-center p-4 rounded-lg bg-muted">
            <p className="text-lg">{getScoreMessage()}</p>
          </div>

          {/* Desglose de respuestas */}
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Resumen de respuestas:
            </h3>
            <div className="grid grid-cols-6 gap-2">
              {questions.map((q, i) => {
                const userAnswer = state.answers[i];
                const isCorrect = userAnswer === q.respuestaCorrecta;
                return (
                  <div
                    key={q.id}
                    className={`h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                      isCorrect
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        : 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
                    }`}
                  >
                    {i + 1}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-4">
            <Button onClick={handleRestart} className="flex-1">
              <RotateCcw className="h-4 w-4 mr-2" />
              Intentar de nuevo
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Barra de progreso */}
      <Card>
        <CardContent className="py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Pregunta {state.currentQuestion + 1} de {totalQuestions}
            </span>
            <Badge variant="outline">
              Puntuación: {state.score}/{state.currentQuestion + (state.isAnswered ? 1 : 0)}
            </Badge>
          </div>
          <Progress value={progress} className="h-2" />
        </CardContent>
      </Card>

      {/* Pregunta actual */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-muted/50">
          <div className="flex items-start gap-3">
            <Badge 
              variant={currentQ.tipo === 'multiple' ? 'default' : 'secondary'}
              className="mt-1"
            >
              {currentQ.tipo === 'multiple' ? 'Opción múltiple' : 'Verdadero/Falso'}
            </Badge>
            <CardTitle className="text-lg leading-relaxed">
              {currentQ.pregunta}
            </CardTitle>
          </div>
          {currentQ.codigo && (
            <pre className="mt-4 p-4 rounded-lg bg-slate-900 text-slate-100 text-sm overflow-x-auto font-mono">
              {currentQ.codigo}
            </pre>
          )}
        </CardHeader>

        <CardContent className="pt-6">
          {/* Opciones de respuesta */}
          <RadioGroup
            value={state.selectedAnswer?.toString()}
            onValueChange={handleSelectAnswer}
            className="space-y-3"
            disabled={state.isAnswered}
          >
            {currentQ.tipo === 'multiple' && currentQ.opciones?.map((opcion, index) => {
              const isSelected = state.selectedAnswer === index;
              const isCorrect = index === currentQ.respuestaCorrecta;
              const showCorrect = state.isAnswered && isCorrect;
              const showWrong = state.isAnswered && isSelected && !isCorrect;

              return (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                    showCorrect
                      ? 'border-green-500 bg-green-50 dark:bg-green-950'
                      : showWrong
                      ? 'border-red-500 bg-red-50 dark:bg-red-950'
                      : isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label
                    htmlFor={`option-${index}`}
                    className={`flex-1 cursor-pointer ${
                      showCorrect ? 'text-green-700 dark:text-green-300' : ''
                    }`}
                  >
                    <span className="font-medium mr-2">{String.fromCharCode(65 + index)})</span>
                    {opcion}
                  </Label>
                  {showCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                  {showWrong && <XCircle className="h-5 w-5 text-red-500" />}
                </div>
              );
            })}

            {currentQ.tipo === 'verdadero-falso' && (
              <>
                {['verdadero', 'falso'].map((opcion) => {
                  const isSelected = state.selectedAnswer === opcion;
                  const isCorrect = opcion === currentQ.respuestaCorrecta;
                  const showCorrect = state.isAnswered && isCorrect;
                  const showWrong = state.isAnswered && isSelected && !isCorrect;

                  return (
                    <div
                      key={opcion}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all ${
                        showCorrect
                          ? 'border-green-500 bg-green-50 dark:bg-green-950'
                          : showWrong
                          ? 'border-red-500 bg-red-50 dark:bg-red-950'
                          : isSelected
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value={opcion} id={`option-${opcion}`} />
                      <Label
                        htmlFor={`option-${opcion}`}
                        className={`flex-1 cursor-pointer capitalize ${
                          showCorrect ? 'text-green-700 dark:text-green-300' : ''
                        }`}
                      >
                        {opcion}
                      </Label>
                      {showCorrect && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                      {showWrong && <XCircle className="h-5 w-5 text-red-500" />}
                    </div>
                  );
                })}
              </>
            )}
          </RadioGroup>

          {/* Explicación después de responder */}
          {state.isAnswered && (
            <div className="mt-6 p-4 rounded-lg bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800">
              <div className="flex items-start gap-2">
                <Lightbulb className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-blue-700 dark:text-blue-300">Explicación:</p>
                  <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
                    {currentQ.explicacion}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>

        {/* Botones de navegación */}
        <div className="flex items-center justify-between p-6 bg-muted/30 border-t">
          <Button
            variant="outline"
            onClick={handlePrevQuestion}
            disabled={state.currentQuestion === 0}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Anterior
          </Button>

          {!state.isAnswered ? (
            <Button
              onClick={handleConfirmAnswer}
              disabled={state.selectedAnswer === null}
              className="bg-[#00979D] hover:bg-[#007a7f]"
            >
              Confirmar respuesta
            </Button>
          ) : (
            <Button onClick={handleNextQuestion} className="bg-[#00979D] hover:bg-[#007a7f]">
              {state.currentQuestion < totalQuestions - 1 ? (
                <>
                  Siguiente
                  <ChevronRight className="h-4 w-4 ml-2" />
                </>
              ) : (
                <>
                  Ver resultados
                  <Trophy className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
