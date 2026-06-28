// src/hooks/useFinance.js
// Hook personalizado: desacopla los CÁLCULOS (lógica de negocio) del Context
// y de las pantallas. Las pantallas solo consumen valores ya procesados.

import { useContext, useMemo } from "react";
import { FinanceContext } from "../context/FinanceContext";

export function useFinance() {
  const context = useContext(FinanceContext);

  if (!context) {
    throw new Error("useFinance debe usarse dentro de un FinanceProvider");
  }

  const { transactions, isLoading, addTransaction, deleteTransaction, updateTransaction } =
    context;

  // useMemo evita recalcular en cada render si "transactions" no cambió.
  const summary = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((acc, t) => acc + Number(t.amount), 0);

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((acc, t) => acc + Number(t.amount), 0);

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [transactions]);

  const byCategory = useMemo(() => {
    const grouped = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        grouped[t.category] = (grouped[t.category] || 0) + Number(t.amount);
      });
    return Object.entries(grouped)
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  return {
    transactions,
    isLoading,
    summary,
    byCategory,
    addTransaction,
    deleteTransaction,
    updateTransaction,
  };
}

export default useFinance;
