// src/screens/AddTransactionScreen.js
// Pantalla 2: Formulario para registrar un ingreso o gasto.
// Usa useState para los campos controlados y navigation.goBack tras guardar.

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useFinance } from "../hooks/useFinance";
import PrimaryButton from "../components/PrimaryButton";
import colors from "../styles/colors";

const CATEGORIES = [
  "Comida",
  "Transporte",
  "Hogar",
  "Salud",
  "Entretenimiento",
  "Ahorro",
  "Sueldo",
  "Otros",
];

export default function AddTransactionScreen({ navigation, route }) {
  const { addTransaction, updateTransaction } = useFinance();
  const editingTransaction = route?.params?.transaction;
  const isEditing = Boolean(editingTransaction);

  const [title, setTitle] = useState(editingTransaction?.title ?? "");
  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : ""
  );
  const [type, setType] = useState(editingTransaction?.type ?? "expense");
  const [category, setCategory] = useState(
    editingTransaction?.category ?? CATEGORIES[0]
  );

  const handleSave = () => {
    if (!title.trim() || !amount.trim()) {
      Alert.alert("Datos incompletos", "Ingresa un título y un monto válido.");
      return;
    }

    const numericAmount = Number(amount.replace(/[^0-9]/g, ""));
    if (!numericAmount || numericAmount <= 0) {
      Alert.alert("Monto inválido", "El monto debe ser un número mayor a 0.");
      return;
    }

    if (isEditing) {
      updateTransaction(editingTransaction.id, {
        title: title.trim(),
        amount: numericAmount,
        type,
        category,
      });
    } else {
      addTransaction({
        title: title.trim(),
        amount: numericAmount,
        type,
        category,
      });
      setTitle("");
      setAmount("");
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>
            {isEditing ? "Editar movimiento" : "Nuevo movimiento"}
          </Text>

          {/* Selector de tipo */}
          <View style={styles.typeRow}>
            <Pressable
              style={[
                styles.typeButton,
                type === "expense" && styles.typeButtonActiveDanger,
              ]}
              onPress={() => setType("expense")}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  type === "expense" && styles.typeButtonTextActive,
                ]}
              >
                Gasto
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.typeButton,
                type === "income" && styles.typeButtonActivePrimary,
              ]}
              onPress={() => setType("income")}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  type === "income" && styles.typeButtonTextActive,
                ]}
              >
                Ingreso
              </Text>
            </Pressable>
          </View>

          <Text style={styles.label}>Título</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Almuerzo, Sueldo, Internet..."
            placeholderTextColor={colors.textMuted}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Monto (COP)</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: 50000"
            placeholderTextColor={colors.textMuted}
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />

          <Text style={styles.label}>Categoría</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                style={[
                  styles.categoryChip,
                  category === cat && styles.categoryChipActive,
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    category === cat && styles.categoryChipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.saveButtonWrap}>
            <PrimaryButton
              label={isEditing ? "Guardar cambios" : "Guardar movimiento"}
              onPress={handleSave}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 50,
  },
  heading: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
  },
  typeRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  typeButtonActiveDanger: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
  },
  typeButtonActivePrimary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  typeButtonText: {
    color: colors.textMuted,
    fontWeight: "600",
  },
  typeButtonTextActive: {
    color: colors.background,
  },
  label: {
    color: colors.textMuted,
    fontSize: 13,
    marginBottom: 8,
    marginTop: 6,
  },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 6,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 6,
  },
  categoryChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryChipText: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: "600",
  },
  categoryChipTextActive: {
    color: colors.background,
  },
  saveButtonWrap: {
    marginTop: 30,
  },
});
