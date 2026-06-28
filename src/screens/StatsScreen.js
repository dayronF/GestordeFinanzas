// src/screens/StatsScreen.js
// Pantalla 4: Estadísticas de gasto por categoría usando barras simples
// (sin librerías de gráficos externas, para mantener el proyecto liviano).

import React from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { useFinance } from "../hooks/useFinance";
import { categoryColors, colors } from "../styles/colors";
import { formatCurrency } from "../utils/format";

export default function StatsScreen() {
  const { byCategory, summary } = useFinance();

  const maxValue = byCategory.length > 0 ? byCategory[0].total : 1;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Estadísticas</Text>
        <Text style={styles.subtitle}>Gastos totales por categoría</Text>

        <Text style={styles.totalExpense}>
          {formatCurrency(summary.expense)}
        </Text>

        {byCategory.length === 0 ? (
          <Text style={styles.empty}>
            Aún no tienes gastos registrados para mostrar estadísticas.
          </Text>
        ) : (
          byCategory.map((item) => {
            const barWidth = `${Math.max((item.total / maxValue) * 100, 6)}%`;
            const barColor = categoryColors[item.category] || categoryColors.Otros;

            return (
              <View key={item.category} style={styles.row}>
                <View style={styles.rowHeader}>
                  <Text style={styles.category}>{item.category}</Text>
                  <Text style={styles.amount}>{formatCurrency(item.total)}</Text>
                </View>
                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.barFill,
                      { width: barWidth, backgroundColor: barColor },
                    ]}
                  />
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
  totalExpense: {
    color: colors.text,
    fontSize: 40,
    fontWeight: "700",
    marginTop: 14,
    marginBottom: 24,
  },
  row: {
    marginBottom: 18,
  },
  rowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  category: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "600",
  },
  amount: {
    color: colors.textMuted,
    fontSize: 12,
  },
  barBackground: {
    height: 10,
    backgroundColor: colors.surface,
    borderRadius: 6,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 6,
  },
  empty: {
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 40,
  },
});
