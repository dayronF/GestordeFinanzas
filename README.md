# FinanzasYa 💰

Aplicación móvil de finanzas personales desarrollada con **React Native + Expo**, como Entregable de Evaluación Final (SENA - ADSO, Desarrollo de Aplicaciones Móviles).

## 1. Definición del problema y justificación

Muchas personas no tienen un control claro de en qué gastan su dinero mes a mes. **FinanzasYa** resuelve esto permitiendo registrar ingresos y gastos de forma rápida, clasificarlos por categoría, ver el saldo disponible en tiempo real y visualizar en qué categorías se concentra el gasto. El alcance se limitó a 5 pantallas para mantener una experiencia simple, rápida y enfocada en lo esencial: registrar, consultar y analizar.

## 2. Funcionalidades principales

- **Inicio**: balance general (ingresos, gastos, saldo) y últimos movimientos.
- **Transacciones**: historial completo con filtro por tipo (todos / ingresos / gastos) y opción de eliminar.
- **Agregar movimiento**: formulario modal para registrar un ingreso o gasto con categoría.
- **Estadísticas**: gasto total agrupado por categoría con barras comparativas.
- **Perfil**: datos básicos del usuario y opción de borrar los datos guardados.

## 3. Arquitectura del proyecto

```
FinanzasYa/
├── App.js
├── app.json
├── babel.config.js
├── package.json
└── src/
    ├── components/        # Componentes atómicos reutilizables
    │   ├── BalanceCard.js
    │   ├── CategoryBadge.js
    │   ├── PrimaryButton.js
    │   └── TransactionItem.js
    ├── context/
    │   └── FinanceContext.js   # Estado global (Context API)
    ├── hooks/
    │   └── useFinance.js       # Hook personalizado con la lógica de negocio
    ├── navigation/
    │   └── AppNavigator.js     # Bottom Tabs + Stack (modal)
    ├── screens/
    │   ├── HomeScreen.js
    │   ├── TransactionsScreen.js
    │   ├── AddTransactionScreen.js
    │   ├── StatsScreen.js
    │   └── SettingsScreen.js
    ├── styles/
    │   └── colors.js           # Paleta de colores centralizada
    └── utils/
        └── format.js           # Funciones puras de formateo
```

### Decisiones técnicas

- **Estado global**: `Context API` + `useState`/`useEffect`, sin librerías externas de estado (Redux/Zustand), suficiente para el alcance del proyecto.
- **Persistencia**: `AsyncStorage`, los datos se guardan automáticamente cada vez que cambian las transacciones.
- **Hook personalizado (`useFinance`)**: separa los cálculos (balance, totales por categoría) de las pantallas, siguiendo el principio de responsabilidad única (SOLID).
- **Navegación**: `React Navigation` con `Bottom Tabs` (4 secciones principales) + `Native Stack` para presentar "Agregar movimiento" como modal.
- **Estilos**: 100% `StyleSheet.create`, sin estilos en línea. Paleta de colores centralizada en `src/styles/colors.js`.

## 4. Requisitos previos

- Node.js `v18` o superior
- npm `v9` o superior
- Expo Go instalado en el celular (App Store / Play Store) **o** un emulador Android/iOS configurado

## 5. Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd FinanzasYa

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm start
```

### Ejecutar en navegador web

```bash
npm run web
```

### Ejecutar en celular físico con Expo Go

1. Ejecuta `npm start`.
2. Se abrirá una terminal con un código QR.
3. Abre la app **Expo Go** en tu celular y escanea el código QR (Android: opción "Scan QR code"; iOS: usa la cámara nativa).
4. La app se compilará y abrirá automáticamente en tu dispositivo.

### Ejecutar en emulador

```bash
npm run android   # Requiere Android Studio / emulador configurado
npm run ios        # Requiere macOS + Xcode
```

## 6. Usabilidad y experiencia de usuario (UX/UI)

- **Jerarquía visual clara**: el saldo disponible es el elemento más prominente de la pantalla de inicio, ya que es la información que el usuario consulta con más frecuencia.
- **Código de color consistente**: verde para ingresos, rojo para gastos, en toda la app (tarjetas, iconos, montos), reforzando el reconocimiento visual inmediato sin depender solo de texto.
- **Navegación predecible**: Bottom Tabs siempre visibles para las 4 secciones principales, siguiendo el patrón estándar de apps móviles (bajo costo de aprendizaje).
- **Feedback inmediato**: validaciones en el formulario (`Alert`) antes de guardar, evitando registros vacíos o inválidos.
- **Accesibilidad táctil**: `hitSlop` en botones pequeños (iconos de eliminar, agregar) para ampliar el área táctil sin afectar el diseño visual.
- **Carga progresiva**: `ActivityIndicator` mientras se recuperan los datos de `AsyncStorage`, evitando pantallas en blanco o sensación de "congelamiento".

## 7. Autor

Proyecto desarrollado por Dayron — Aprendiz ADSO, Desarrollo de Aplicaciones Móviles, SENA Centro de Comercio y Turismo, Regional Quindío.
