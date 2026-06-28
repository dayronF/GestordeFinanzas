// src/components/TransactionItem.js
// Componente parametrizado por props: recibe la transacción y un callback
// onDelete. No conoce de dónde viene la data (aislamiento de responsabilidad).

import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../styles/colors";
import { formatCurrency, formatDate } from "../utils/format";
import CategoryBadge from "./CategoryBadge";

export default function TransactionItem({ transaction, onDelete, onEdit }) {
  const isIncome = transaction.type === "income";

  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, { backgroundColor: isIncome ? colors.primary : colors.danger }]}>
        <Ionicons
          name={isIncome ? "trending-up" : "trending-down"}
          size={18}
          color={colors.background}
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.title}>{transaction.title}</Text>
        <View style={styles.metaRow}>
          <CategoryBadge category={transaction.category} />
          <Text style={styles.date}>{formatDate(transaction.date)}</Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={[styles.amount, { color: isIncome ? colors.primary : colors.danger }]}>
          {isIncome ? "+" : "-"} {formatCurrency(transaction.amount)}
        </Text>
        <View style={styles.actionsRow}>
          {onEdit && (
            <Pressable onPress={() => onEdit(transaction)} hitSlop={10}>
              <Ionicons name="pencil-outline" size={16} color={colors.textMuted} />
            </Pressable>
          )}
          {onDelete && (
            <Pressable onPress={() => onDelete(transaction.id)} hitSlop={10}>
              <Ionicons name="trash-outline" size={16} color={colors.textMuted} />
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  info: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  date: {
    color: colors.textMuted,
    fontSize: 11,
  },
  right: {
    alignItems: "flex-end",
    gap: 8,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 2,
  },
  amount: {
    fontSize: 13,
    fontWeight: "700",
  },
});
