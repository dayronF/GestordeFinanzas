// src/context/FinanceContext.js
// Maneja el estado global de las transacciones (ingresos y gastos).
// Se usa Context + useState/useEffect para evitar "prop drilling" entre pantallas.

import React, { createContext, useState, useEffect, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const FinanceContext = createContext(null);

const STORAGE_KEY = "@finanzasya_transactions";

// La app inicia sin transacciones; el usuario registra sus propios movimientos.

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar datos guardados al iniciar la app.
  useEffect(() => {
    const loadData = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setTransactions(JSON.parse(stored));
        } else {
          setTransactions([]);
        }
      } catch (error) {
        console.warn("No se pudo cargar el almacenamiento local:", error);
        setTransactions([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Persistir cada vez que la lista cambia (después de la carga inicial).
  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions)).catch(
        (error) => console.warn("No se pudo guardar:", error)
      );
    }
  }, [transactions, isLoading]);

  const addTransaction = useCallback((transaction) => {
    const newTransaction = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...transaction,
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateTransaction = useCallback((id, updatedFields) => {
    setTransactions((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updatedFields } : item
      )
    );
  }, []);

  const value = {
    transactions,
    isLoading,
    addTransaction,
    deleteTransaction,
    updateTransaction,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}
