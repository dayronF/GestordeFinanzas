// src/components/CategoryBadge.js
// Componente atómico: solo muestra una categoría con su color. Reutilizado
// en TransactionItem y en la pantalla de Estadísticas.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { categoryColors, colors } from "../styles/colors";

export default function CategoryBadge({ category }) {
  const dotColor = categoryColors[category] || categoryColors.Otros;

  return (
    <View style={styles.badge}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <Text style={styles.text}>{category}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceLight,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: "flex-start",
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  text: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "500",
  },
});
