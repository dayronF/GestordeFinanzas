// src/screens/TransactionsScreen.js
// Pantalla 3: Historial completo con filtro por tipo (todos/ingresos/gastos).
// useState controla el filtro local; useFinance entrega la data global.

import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  Pressable,
} from "react-native";
import { useFinance } from "../hooks/useFinance";
import TransactionItem from "../components/TransactionItem";
import colors from "../styles/colors";

const FILTERS = [
  { key: "all", label: "Todos" },
  { key: "income", label: "Ingresos" },
  { key: "expense", label: "Gastos" },
];

export default function TransactionsScreen({ navigation }) {
  const { transactions, deleteTransaction } = useFinance();
  const [filter, setFilter] = useState("all");

  const handleEdit = (transaction) => {
    navigation.navigate("AgregarTransaccion", { transaction });
  };

  const filteredTransactions = useMemo(() => {
    if (filter === "all") return transactions;
    return transactions.filter((t) => t.type === filter);
  }, [transactions, filter]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Historial</Text>

      <View style={styles.filterRow}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.key}
            style={[
              styles.filterChip,
              filter === f.key && styles.filterChipActive,
            ]}
            onPress={() => setFilter(f.key)}
          >
            <Text
              style={[
                styles.filterText,
                filter === f.key && styles.filterTextActive,
              ]}
            >
              {f.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filteredTransactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TransactionItem
            transaction={item}
            onDelete={deleteTransaction}
            onEdit={handleEdit}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No hay movimientos en este filtro.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    paddingHorizontal: 20,
    paddingTop: 12,
    marginBottom: 14,
  },
  filterRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "600",
  },
  filterTextActive: {
    color: colors.background,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  empty: {
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 30,
  },
});
