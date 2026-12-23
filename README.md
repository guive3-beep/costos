# GME Costos y Presupuestos

Aplicación web inicial para gestión de presupuestos de obra, inspirada en el flujo de trabajo de S10.

## Estado actual

- Interfaz de escritorio con navegación por módulos.
- Proyecto y presupuesto de demostración.
- Estructura jerárquica de títulos, subtítulos y partidas.
- Vista inicial de análisis de costos unitarios.
- Diseño adaptable a pantallas pequeñas.
- **Sin Supabase y sin autenticación en esta etapa.** Los datos son ilustrativos y están definidos localmente.

## Requisitos

- Node.js 20 o superior
- npm

## Ejecutar en desarrollo

```bash
npm install
npm run dev
```

## Compilar

```bash
npm run build
```

## Estructura

```
src/
  App.tsx       Interfaz principal y datos locales de demostración
  main.tsx      Punto de entrada React
  styles.css    Estilos de la aplicación
index.html
package.json
tsconfig.json
```

## Próximas etapas

1. Separar módulos, componentes y tipos de dominio.
2. Implementar edición local de proyectos, presupuestos, partidas y APU.
3. Incorporar metrados, procesamiento, gastos generales y fórmula polinómica.
4. Añadir planeamiento, cronogramas y valorizaciones.
5. Diseñar la capa de persistencia para conectar Supabase posteriormente.

Los importes y recursos incluidos en la pantalla inicial son datos de muestra, no presupuestos reales.
