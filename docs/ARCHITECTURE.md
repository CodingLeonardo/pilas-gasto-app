# Estructura de Carpetas

Esta estructura está diseñada para organizar eficientemente el proyecto Pilas Gasto, siguiendo una arquitectura adecuada para aplicaciones móviles. La organización propuesta asegura claridad, modularidad y escalabilidad.

```
├── src/
│   ├── features/            # Funcionalidades principales de la aplicación
│   │   ├── expenses/        # Funcionalidad de gestión de gastos
│   │   │   ├── components/  # Componentes específicos de gastos
│   │   │   ├── screens/     # Pantallas relacionadas con gastos
│   │   │   ├── hooks/       # Hooks específicos de gastos
│   │   │   ├── services/    # Servicios relacionados con gastos
│   │   │   └── ...
│   │   ├── budgets/         # Funcionalidad de presupuestos
│   │   │   ├── components/  # Componentes específicos de presupuestos
│   │   │   ├── screens/     # Pantallas relacionadas con presupuestos
│   │   │   ├── hooks/       # Hooks específicos de presupuestos
│   │   │   ├── services/    # Servicios relacionados con presupuestos
│   │   │   └── ...
│   │   └── ...
│   ├── navigation/          # Configuración de la navegación
│   │   ├── AppNavigator.ts  # Navegador principal
│   │   └── ...
│   ├── components/          # Componentes reutilizables globales
│   │   ├── Button.tsx       # Botón reutilizable
│   │   ├── Header.tsx       # Encabezado reutilizable
│   │   └── ...
│   ├── hooks/               # Hooks globales reutilizables
│   │   ├── useAuth.ts       # Hook para autenticación
│   │   ├── useTheme.ts      # Hook para temas
│   │   └── ...
│   ├── context/             # Contextos globales
│   │   ├── AuthContext.tsx  # Contexto para autenticación
│   │   ├── ThemeContext.tsx # Contexto para temas
│   │   └── ...
│   ├── utils/               # Funciones utilitarias y helpers
│   │   ├── formatDate.ts    # Formateo de fechas
│   │   ├── calculateStats.ts# Cálculo de métricas
│   │   └── ...
│   ├── assets/              # Recursos estáticos como imágenes y estilos
│   │   ├── images/          # Imágenes utilizadas en la aplicación
│   │   ├── icons/           # Íconos SVG o PNG
│   │   ├── fonts/           # Fuentes personalizadas
│   │   └── styles/          # Archivos CSS o SCSS globales
│   ├── api/                 # Configuración y clientes de API
│   │   ├── apiClient.ts     # Cliente HTTP principal
│   │   ├── endpoints.ts     # Endpoints de la API
│   │   └── ...
│   ├── App.tsx              # Componente raíz de la aplicación
│   ├── index.tsx            # Punto de entrada de la aplicación
│   └── rspeedy-env.d.ts     # Tipos globales
├── tests/                   # Pruebas unitarias e integración
│   ├── features/            # Pruebas para funcionalidades
│   ├── components/          # Pruebas para componentes globales
│   ├── hooks/               # Pruebas para hooks globales
│   └── ...
├── docs/                    # Documentación del proyecto
│   ├── journal/             # Diario de desarrollo
│   ├── ARCHITECTURE.md      # Documentación de la arquitectura
│   ├── DEVELOPMENT_JOURNAL_TEMPLATE.md # Plantilla para el diario de desarrollo
│   └── ...
├── scripts/                 # Scripts para tareas automatizadas
│   ├── seedDatabase.ts      # Script para inicializar la base de datos
│   └── ...
├── .github/                 # Configuración para GitHub
│   ├── workflows/           # Workflows de CI/CD
│   └── ISSUE_TEMPLATE.md    # Plantillas para issues
├── .vscode/                 # Configuración específica de VS Code
│   ├── settings.json        # Configuración del editor
│   └── launch.json          # Configuración para depuración
└── README.md                # Descripción general del proyecto
```

## Descripción de Carpetas

### `features/`

Contiene las funcionalidades principales de la aplicación, organizadas por dominio (gastos, presupuestos, etc.). Cada funcionalidad tiene sus propios componentes, pantallas, hooks y servicios.

### `navigation/`

Incluye la configuración de la navegación de la aplicación, como navegadores y rutas.

### `components/`

Componentes reutilizables globales que pueden ser utilizados en diferentes partes de la aplicación.

### `hooks/`

Hooks globales reutilizables que encapsulan lógica común.

### `context/`

Contextos globales para manejar estados compartidos en toda la aplicación.

### `utils/`

Funciones utilitarias y helpers que encapsulan lógica común y reutilizable.

### `assets/`

Recursos estáticos como imágenes, íconos, fuentes y estilos globales.

### `api/`

Configuración y clientes para interactuar con APIs externas.

### `tests/`

Pruebas unitarias e integración organizadas por dominio o funcionalidad.

Esta estructura asegura una separación clara de responsabilidades, facilitando el desarrollo, la escalabilidad y el mantenimiento de la aplicación móvil.
