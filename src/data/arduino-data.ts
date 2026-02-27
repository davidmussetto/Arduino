import { TipoArduino, Pregunta, ErrorComun, Consejo } from '@/types/arduino';

export const tiposArduino: TipoArduino[] = [
  {
    id: 'uno',
    nombre: 'Arduino UNO',
    imagen: '/arduino-uno.svg',
    especificaciones: {
      microcontrolador: 'ATmega328P',
      voltaje: '5V',
      pinesDigitales: 14,
      pinesAnalogicos: 6,
      memoria: '32 KB',
      clock: '16 MHz'
    },
    descripcion: 'La placa más popular y recomendada para principiantes. Perfecta para aprender y prototipar proyectos.',
    precio: '$25-35 USD',
    dificultad: 'Principiante',
    uso: 'Ideal para aprender, proyectos educativos y prototipado rápido.'
  },
  {
    id: 'nano',
    nombre: 'Arduino Nano',
    imagen: '/arduino-nano.svg',
    especificaciones: {
      microcontrolador: 'ATmega328P',
      voltaje: '5V',
      pinesDigitales: 14,
      pinesAnalogicos: 8,
      memoria: '32 KB',
      clock: '16 MHz'
    },
    descripcion: 'Versión compacta del Arduino UNO. Perfecta para proyectos con espacio limitado.',
    precio: '$15-25 USD',
    dificultad: 'Principiante',
    uso: 'Proyectos compactos, wearables, integración en sistemas pequeños.'
  },
  {
    id: 'mega',
    nombre: 'Arduino Mega',
    imagen: '/arduino-mega.svg',
    especificaciones: {
      microcontrolador: 'ATmega2560',
      voltaje: '5V',
      pinesDigitales: 54,
      pinesAnalogicos: 16,
      memoria: '256 KB',
      clock: '16 MHz'
    },
    descripcion: 'La placa más potente de la familia. Ideal para proyectos complejos que requieren muchos pines.',
    precio: '$40-60 USD',
    dificultad: 'Intermedio',
    uso: 'Proyectos complejos, impresoras 3D, sistemas de automatización.'
  }
];

export const preguntasQuiz: Pregunta[] = [
  {
    id: 1,
    tipo: 'multiple',
    pregunta: '¿Cuál es el microcontrolador utilizado en el Arduino UNO?',
    opciones: ['ATmega2560', 'ATmega328P', 'ATmega32U4', 'ESP32'],
    respuestaCorrecta: 1,
    explicacion: 'El Arduino UNO utiliza el microcontrolador ATmega328P, que es un microcontrolador de 8 bits con 32KB de memoria Flash.'
  },
  {
    id: 2,
    tipo: 'verdadero-falso',
    pregunta: 'La función setup() en Arduino se ejecuta una sola vez al iniciar el programa.',
    respuestaCorrecta: 'verdadero',
    explicacion: 'Correcto, setup() se ejecuta únicamente una vez cuando el Arduino se enciende o se presiona el botón reset.'
  },
  {
    id: 3,
    tipo: 'multiple',
    pregunta: '¿Cuántos pines analógicos tiene el Arduino UNO?',
    opciones: ['4', '6', '8', '14'],
    respuestaCorrecta: 1,
    explicacion: 'El Arduino UNO tiene 6 pines analógicos (A0 a A5) que pueden leer valores de voltaje entre 0 y 5V.'
  },
  {
    id: 4,
    tipo: 'multiple',
    pregunta: '¿Qué función se utiliza para configurar un pin como entrada o salida?',
    opciones: ['digitalWrite()', 'digitalRead()', 'pinMode()', 'analogRead()'],
    respuestaCorrecta: 2,
    explicacion: 'pinMode(pin, modo) se usa para configurar un pin. Los modos pueden ser INPUT, OUTPUT o INPUT_PULLUP.'
  },
  {
    id: 5,
    tipo: 'verdadero-falso',
    pregunta: 'El Arduino puede suministrar 5V a través de su pin de 5V.',
    respuestaCorrecta: 'verdadero',
    explicacion: 'Correcto, el pin de 5V puede suministrar voltaje regulado de 5V para alimentar componentes externos.'
  },
  {
    id: 6,
    tipo: 'multiple',
    pregunta: '¿Cuál es la frecuencia de reloj del Arduino UNO?',
    opciones: ['8 MHz', '16 MHz', '32 MHz', '48 MHz'],
    respuestaCorrecta: 1,
    explicacion: 'El Arduino UNO opera a 16 MHz (16 millones de ciclos por segundo), lo que determina la velocidad de ejecución.'
  },
  {
    id: 7,
    tipo: 'multiple',
    pregunta: '¿Qué función se usa para encender un LED conectado a un pin digital?',
    opciones: ['pinMode()', 'digitalWrite()', 'analogWrite()', 'ledOn()'],
    respuestaCorrecta: 1,
    explicacion: 'digitalWrite(pin, HIGH) pone el pin en estado alto (5V), encendiendo el LED. digitalWrite(pin, LOW) lo apaga.'
  },
  {
    id: 8,
    tipo: 'verdadero-falso',
    pregunta: 'La función loop() se repite continuamente mientras el Arduino esté encendido.',
    respuestaCorrecta: 'verdadero',
    explicacion: 'Exacto, loop() se ejecuta en bucle infinito después de setup(), permitiendo que el programa funcione continuamente.'
  },
  {
    id: 9,
    tipo: 'multiple',
    pregunta: '¿Qué valor de resistencia se recomienda típicamente para proteger un LED con Arduino?',
    opciones: ['100Ω', '220Ω', '1kΩ', '10kΩ'],
    respuestaCorrecta: 1,
    explicacion: '220Ω es el valor más común para LEDs estándar con Arduino. Limita la corriente a aproximadamente 20mA, que es seguro para el LED.'
  },
  {
    id: 10,
    tipo: 'multiple',
    pregunta: '¿Cuál es el voltaje de operación del Arduino UNO?',
    opciones: ['3.3V', '5V', '9V', '12V'],
    respuestaCorrecta: 1,
    explicacion: 'El Arduino UNO opera a 5V. Aunque puede alimentarse con 7-12V a través del conector de corriente, internamente trabaja a 5V.'
  },
  {
    id: 11,
    tipo: 'verdadero-falso',
    pregunta: 'Un pin analógico puede leer valores de voltaje entre 0 y 5V y convertirlos a números entre 0 y 1023.',
    respuestaCorrecta: 'verdadero',
    explicacion: 'Correcto, el convertidor analógico-digital (ADC) de 10 bits convierte el voltaje en un valor digital de 0 a 1023.'
  },
  {
    id: 12,
    tipo: 'multiple',
    pregunta: '¿Qué sensor se utiliza para medir distancia?',
    opciones: ['DHT11', 'LDR', 'HC-SR04', 'PIR'],
    respuestaCorrecta: 2,
    explicacion: 'El HC-SR04 es un sensor ultrasónico que mide distancia enviando ondas sonoras y calculando el tiempo de retorno.'
  }
];

export const erroresComunes: ErrorComun[] = [
  {
    id: '1',
    titulo: 'Error: "Arduino no encontrado"',
    descripcion: 'El IDE no detecta la placa Arduino conectada.',
    causa: 'El cable USB está dañado, el driver no está instalado, o se seleccionó el puerto incorrecto.',
    solucion: '1. Verifica el cable USB\n2. Instala los drivers CH340 o FTDI según tu placa\n3. En el IDE, ve a Herramientas > Puerto y selecciona el correcto'
  },
  {
    id: '2',
    titulo: 'Error: "Error de compilación"',
    descripcion: 'El código no se puede compilar y muestra errores de sintaxis.',
    causa: 'Errores de sintaxis como falta de punto y coma, llaves sin cerrar, o funciones mal escritas.',
    solucion: '1. Revisa el mensaje de error que indica la línea\n2. Verifica que todas las llaves {} estén cerradas\n3. Asegúrate de que cada línea termine con ;'
  },
  {
    id: '3',
    titulo: 'El LED no enciende',
    descripcion: 'El código se carga correctamente pero el LED no se enciende.',
    causa: 'El LED está conectado al revés, el pin está mal configurado, o la resistencia es muy alta.',
    solucion: '1. Verifica que el ánodo (+) del LED esté conectado al pin\n2. Confirma que pinMode() esté en OUTPUT\n3. Usa una resistencia de 220Ω'
  },
  {
    id: '4',
    titulo: 'Error: "Puerto serie ocupado"',
    descripcion: 'No se puede subir el código porque el puerto está siendo usado.',
    causa: 'Otro programa está usando el puerto serie o hay una comunicación en curso.',
    solucion: '1. Cierra otros programas que usen el puerto\n2. Desconecta y reconecta el Arduino\n3. Reinicia el IDE de Arduino'
  },
  {
    id: '5',
    titulo: 'Lecturas analógicas inestables',
    descripcion: 'Los valores del sensor analógico fluctúan erráticamente.',
    causa: 'Interferencia electromagnética o falta de conexión a tierra estable.',
    solucion: '1. Usa cables más cortos\n2. Añade un condensador de 0.1µF entre la señal y GND\n3. Usa promedio de múltiples lecturas'
  },
  {
    id: '6',
    titulo: 'El Arduino se reinicia solo',
    descripcion: 'La placa se reinicia inesperadamente durante la ejecución.',
    causa: 'Consumo excesivo de corriente o cortocircuito en los pines.',
    solucion: '1. Verifica que no excedas 40mA por pin\n2. Revisa las conexiones en busca de cortocircuitos\n3. Usa una fuente de alimentación externa si es necesario'
  }
];

export const consejos: Consejo[] = [
  {
    id: '1',
    titulo: 'Empieza con lo básico',
    descripcion: 'No intentes hacer proyectos complejos de inmediato. Comienza con el clásico "Blink" (LED parpadeante) y ve avanzando gradualmente.',
    categoria: 'principiante'
  },
  {
    id: '2',
    titulo: 'Usa protoboard para prototipar',
    descripcion: 'Siempre prueba tus circuitos en protoboard antes de soldar. Te ahorrará tiempo y evitará dañar componentes.',
    categoria: 'principiante'
  },
  {
    id: '3',
    titulo: 'Comenta tu código',
    descripcion: 'Añade comentarios explicativos en tu código. Te ayudará a entenderlo después y facilitará que otros aprendan de él.',
    categoria: 'buenas-practicas'
  },
  {
    id: '4',
    titulo: 'Verifica conexiones antes de encender',
    descripcion: 'Siempre revisa dos veces tus conexiones antes de alimentar el circuito. Un error puede dañar componentes.',
    categoria: 'buenas-practicas'
  },
  {
    id: '5',
    titulo: 'Usa resistencias para proteger LEDs',
    descripcion: 'Nunca conectes un LED directamente a un pin de Arduino. Siempre usa una resistencia de al menos 220Ω.',
    categoria: 'buenas-practicas'
  },
  {
    id: '6',
    titulo: 'Documenta tus proyectos',
    descripcion: 'Guarda diagramas, fotos y código de tus proyectos. Te servirá de referencia para futuros desarrollos.',
    categoria: 'buenas-practicas'
  },
  {
    id: '7',
    titulo: 'Explora la comunidad Arduino',
    descripcion: 'El foro oficial de Arduino (forum.arduino.cc) es un excelente recurso para resolver dudas y encontrar inspiración.',
    categoria: 'recursos'
  },
  {
    id: '8',
    titulo: 'Practica con simuladores',
    descripcion: 'Usa Tinkercad o Wokwi para simular proyectos antes de construirlos. Es gratuito y te permite experimentar sin riesgo.',
    categoria: 'recursos'
  }
];

export const codigoEjemplos = {
  blink: `// Ejemplo básico: LED parpadeante
void setup() {
  pinMode(13, OUTPUT);  // Configura el pin 13 como salida
}

void loop() {
  digitalWrite(13, HIGH);  // Enciende el LED
  delay(1000);             // Espera 1 segundo
  digitalWrite(13, LOW);   // Apaga el LED
  delay(1000);             // Espera 1 segundo
}`,
  
  pwmLed: `// Control de brillo con PWM
int ledPin = 9;  // Pin con capacidad PWM (~)
int brillo = 0;  // Variable para el brillo

void setup() {
  pinMode(ledPin, OUTPUT);
}

void loop() {
  // Aumenta el brillo gradualmente
  for (brillo = 0; brillo <= 255; brillo++) {
    analogWrite(ledPin, brillo);
    delay(10);
  }
  // Disminuye el brillo gradualmente
  for (brillo = 255; brillo >= 0; brillo--) {
    analogWrite(ledPin, brillo);
    delay(10);
  }
}`,

  sensorTemperatura: `// Lectura de sensor de temperatura LM35
const int sensorPin = A0;

void setup() {
  Serial.begin(9600);  // Inicia comunicación serial
}

void loop() {
  int lectura = analogRead(sensorPin);
  float voltaje = lectura * (5.0 / 1023.0);
  float temperatura = voltaje * 100;  // LM35: 10mV por °C
  
  Serial.print("Temperatura: ");
  Serial.print(temperatura);
  Serial.println(" °C");
  
  delay(1000);  // Lee cada segundo
}`,

  sensorUltrasonido: `// Sensor de distancia HC-SR04
const int trigPin = 9;
const int echoPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
}

void loop() {
  // Envía pulso ultrasónico
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  
  // Mide el tiempo de retorno
  long duracion = pulseIn(echoPin, HIGH);
  
  // Calcula distancia en cm
  float distancia = duracion * 0.034 / 2;
  
  Serial.print("Distancia: ");
  Serial.print(distancia);
  Serial.println(" cm");
  
  delay(100);
}`,

  sensorLDR: `// Sensor de luz con LDR
const int ldrPin = A0;
const int ledPin = 13;

void setup() {
  Serial.begin(9600);
  pinMode(ledPin, OUTPUT);
}

void loop() {
  int luz = analogRead(ldrPin);
  
  Serial.print("Nivel de luz: ");
  Serial.println(luz);
  
  // Enciende LED si está oscuro
  if (luz < 500) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
  
  delay(100);
}`
};
