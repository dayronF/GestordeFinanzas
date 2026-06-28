// src/screens/HomeScreen.js
// Pantalla 1: Dashboard principal. Muestra el balance y las últimas
// transacciones. Usa el hook personalizado useFinance para los cálculos.

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { useFinance } from "../hooks/useFinance";
import BalanceCard from "../components/BalanceCard";
import TransactionItem from "../components/TransactionItem";
import colors from "../styles/colors";

export default function HomeScreen({ navigation }) {
  const { transactions, summary, isLoading } = useFinance();

  const recentTransactions = transactions.slice(0, 4);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>

        <Text style={styles.subtitle}>Este es tu resumen financiero</Text>
      </View>

      <BalanceCard
        balance={summary.balance}
        income={summary.income}
        expense={summary.expense}
      />

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Movimientos recientes</Text>
        <Text
          style={styles.seeAll}
          onPress={() => navigation.navigate("Transacciones")}
        >
          Ver todas
        </Text>
      </View>

      <FlatList
        data={recentTransactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <TransactionItem transaction={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>Aún no tienes movimientos registrados.</Text>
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
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  greeting: {
    color: colors.text,
    fontSize: 22,
    fontWeight: "700",
  },
  subtitle: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  listHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 10,
  },
  listTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  seeAll: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "600",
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
