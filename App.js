// App.js
// Punto de entrada. Envuelve toda la app con el FinanceProvider para que
// cualquier pantalla pueda acceder al estado global vía useFinance().

import React from "react";
import { StatusBar } from "expo-status-bar";
import { FinanceProvider } from "./src/context/FinanceContext";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <FinanceProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </FinanceProvider>
  );
}
