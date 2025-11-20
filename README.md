## Pilas Gasto

Pilas Gasto es una aplicación para registrar y analizar gastos personales de forma sencilla, confiable y enfocada en privacidad. Permite anotar cada gasto (fecha y hora, monto, categoría, método de pago, descripción y ubicación opcional), agruparlos por categorías como comida, transporte, ocio o servicios, y obtener métricas y alertas que ayudan a tomar mejores decisiones financieras.

### Características principales

- Registro detallado de gastos: fecha/hora, monto, categoría, método de pago, descripción y ubicación opcional.
- Agrupación y filtros: por categoría, rango de fechas y método de pago.
- Métricas y análisis: resúmenes semanal, mensual y anual; total gastado; comparación con período anterior; promedio diario; presupuesto vs realidad.
- Análisis por categoría: distribución porcentual, categorías con mayor gasto y evolución temporal.
- Tendencias y alertas: detección de gastos recurrentes y notificaciones al superar presupuestos.
- Presupuestos: definir presupuestos semanales o mensuales y comparar con el gasto real.
- Importar/Exportar: soporte para `.csv` y `.xlsx` para respaldos y migraciones.
- Moneda configurable: propuesta de visualización en dólares.

### Stack tecnológico

- Frontend: Lynx (Mobile‑First).
- Backend: Firebase (opcional) o Node.js + Express (opción autoalojada).
- Almacenamiento: SQLite para persistencia local (Local‑First) y Firebase para sincronización/cloud opcional.

### Filosofía de diseño

Pilas Gasto sigue una filosofía **Local‑First** y **Mobile‑First**:

- Local‑First: los datos funcionan y persisten localmente por defecto, permitiendo uso offline, mejor privacidad y rendimiento; la sincronización con la nube (Firebase) es opcional.
- Mobile‑First: la interfaz se diseña pensando primero en dispositivos móviles, con posibilidad de ser empaquetada como aplicación nativa o PWA.

### Objetivos del proyecto

- Documentar el diario de desarrollo con decisiones, aprendizajes y pasos realizados.
- Construir un MVP funcional que permita probar monetización en tiendas de apps móviles.
- Fomentar disciplina y constancia mediante planificación simple y registro diario de avances.

### Autor

Leonardo Rivero
