### Stack de Tecnologías
- Frontend: React Native + Expo con con Expo Router para una navegación basada en archivos (muy intuitivo).
- Estilos: NativeWind (Tailwind CSS) para un diseño rápido y consistente.
- Base de Datos: expo-sqlite para persistencia local robusta.
- Gráficos: react-native-gifted-charts o victory-native para las métricas.
- Archivos: expo-file-system y expo-sharing para importar/exportar CSV/Excel.

#### 📂 Estructura de Carpetas Propuesta
Esta organización sigue las convenciones de Expo Router y separa la lógica de datos de la interfaz de usuario.
Plaintext
```/
├── app/                  # Routing (Expo Router - File-based)
│   ├── (tabs)/           # Pantallas con navegación por tabs (Home, Stats, Cuentas)
│   ├── (modals)/         # Pantallas modales (Nuevo Gasto, Ajuste de Tasa)
│   └── _layout.tsx       # Root Layout (Providers, Temas, Fonts)
├── src/
│   ├── components/       # Componentes UI reutilizables
│   │   ├── ui/           # Componentes base (Botones, Inputs, Cards)
│   │   └── shared/       # Componentes complejos (Selector de Moneda, Gráficos)
│   ├── db/               # Todo lo relacionado con SQLite & Drizzle
│   │   ├── schema.ts     # Definición de tablas (Entidad-Relación)
│   │   ├── client.ts     # Inicialización de la base de datos
│   │   └── queries/      # Funciones CRUD (getTransactions, addIncome, etc.)
│   ├── hooks/            # Lógica extraída (useExchangeRate, useBalance)
│   ├── store/            # Estado global liviano (Zustand) para la tasa del día
|	  ├── services/         # Logica de servicios de externos
│   ├── utils/            # Formateadores de moneda y validadores
| 	├── theme/            #	Configuración de fuentes y tamaños
| 	└── utils/            # Funciones de formateo de monedas y fechas
├── assets/               # Fuentes, iconos y splash screen
└── drizzle/              # Migraciones generadas automáticamente
```