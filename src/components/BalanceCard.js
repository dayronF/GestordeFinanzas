// src/components/BalanceCard.js
// Componente puro, parametrizado por props. No conoce el Context ni la API.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../styles/colors";
import { formatCurrency } from "../utils/format";

export default function BalanceCard({ balance, income, expense }) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Saldo disponible</Text>
      <Text style={styles.balance}>{formatCurrency(balance)}</Text>

      <View style={styles.row}>
        <View style={styles.item}>
          <View style={[styles.iconCircle, { backgroundColor: colors.primary }]}>
            <Ionicons name="arrow-down" size={16} color={colors.background} />
          </View>
          <View>
            <Text style={styles.itemLabel}>Ingresos</Text>
            <Text style={styles.itemValue}>{formatCurrency(income)}</Text>
          </View>
        </View>

        <View style={styles.item}>
          <View style={[styles.iconCircle, { backgroundColor: colors.danger }]}>
            <Ionicons name="arrow-up" size={16} color={colors.background} />
          </View>
          <View>
            <Text style={styles.itemLabel}>Gastos</Text>
            <Text style={styles.itemValue}>{formatCurrency(expense)}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 22,
    marginHorizontal: 20,
    marginTop: 16,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
  },
  balance: {
    color: colors.text,
    fontSize: 32,
    fontWeight: "700",
    marginTop: 4,
    marginBottom: 18,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  itemLabel: {
    color: colors.textMuted,
    fontSize: 12,
  },
  itemValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },
});
