# Solitario 2026 (o 2048 Solitario)

Juego web basado en las mecánicas de 2048, pero adaptado a un formato de solitario en 4 columnas. 

## Reglas del Juego
1. Recibirás una carta a la vez en la parte superior.
2. Haz clic en una de las 4 columnas para colocar la carta.
3. Si la carta cae sobre otra del mismo valor, se fusionarán sumando sus valores.
4. Si la fusión crea un valor igual a la carta de abajo, habrá una fusión en cadena de forma recursiva.
5. El objetivo es llegar a 2048. Al alcanzar 2048 en una columna, esta se limpiará por completo para darte más espacio.
6. Pierdes si ninguna de las columnas tiene espacio disponible (máximo 8 cartas) y la carta actual no se puede fusionar con la superior de ninguna columna llena.

## Tecnologías Utilizadas
Este proyecto ha sido desarrollado utilizando exclusivamente tecnologías web estándar, sin el uso de frameworks o librerías externas (solo Google Fonts para la tipografía).
- **HTML5**: Estructura semántica.
- **CSS3 Puro**: Maquetación, estilos, dark mode, colores personalizados para las cartas (basados en las imágenes de referencia), y animaciones suaves.
- **JavaScript**: Lógica de interacción, estado del juego, generación de cartas y sistema recursivo de fusión.

## Uso de Inteligencia Artificial Generativa
Tal como lo permiten las pautas del proyecto (Actividad 1 - Universidad Católica Andrés Bello), se utilizaron herramientas de IA Generativa para agilizar el desarrollo del proyecto.

**¿Cómo y para qué se utilizó?**
- **Planificación Inicial**: Se utilizó la IA para desglosar el PDF de requerimientos y generar un plan estructurado de desarrollo (arquitectura del DOM y estructura de estado en JS).
- **Generación de Código Base**: Se usó la IA para redactar la estructura principal de `index.html` y los estilos CSS base, ahorrando tiempo en el boilerplate y garantizando que se cumpliera la restricción de usar **CSS puro** en lugar de librerías como Tailwind o Bootstrap.
- **Lógica Recursiva**: La IA asistió en la creación de la función `processMerge()` en JavaScript, garantizando que las fusiones en cadena ocurrieran correctamente (manejo del estado del array y retardos asíncronos para visualizar animaciones sin bloquear el hilo principal).

## Ejecución
Para jugar, simplemente abre el archivo `index.html` en tu navegador web moderno preferido o súbelo a un servidor estático como GitHub Pages.
