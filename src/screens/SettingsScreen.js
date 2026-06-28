// src/screens/SettingsScreen.js
// Pantalla 5: Perfil y configuración. Incluye acción para borrar todos los
// datos guardados (demuestra manejo de AsyncStorage desde la UI).

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import colors from "../styles/colors";

const OPTIONS = [
  {
    icon: "person-outline",
    label: "Editar perfil",
    message: "Próximamente podrás editar tu nombre, foto y correo desde aquí.",
  },
  {
    icon: "notifications-outline",
    label: "Notificaciones",
    message: "Próximamente podrás activar recordatorios de gastos diarios.",
  },
  {
    icon: "lock-closed-outline",
    label: "Seguridad",
    message: "Próximamente podrás proteger la app con PIN o huella digital.",
  },
  {
    icon: "help-circle-outline",
    label: "Ayuda y soporte",
    message: "¿Tienes dudas? Escríbenos a soporte@finanzasya.com",
  },
];

export default function SettingsScreen() {
  const handleOptionPress = (option) => {
    Alert.alert(option.label, option.message);
  };

  const handleClearData = () => {
    Alert.alert(
      "Borrar todos los datos",
      "Esta acción eliminará todas tus transacciones guardadas. ¿Deseas continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Borrar",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.clear();
            Alert.alert("Listo", "Vuelve a abrir la app para ver los cambios.");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={32} color={colors.background} />
        </View>
        <Text style={styles.name}>Aprendiz SENA</Text>
        <Text style={styles.email}>aprendiz@sena.edu.co</Text>
      </View>

      <View style={styles.optionsList}>
        {OPTIONS.map((opt) => (
          <Pressable
            key={opt.label}
            style={styles.optionRow}
            onPress={() => handleOptionPress(opt)}
          >
            <Ionicons name={opt.icon} size={20} color={colors.textMuted} />
            <Text style={styles.optionLabel}>{opt.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.dangerButton} onPress={handleClearData}>
        <Ionicons name="trash-outline" size={18} color={colors.danger} />
        <Text style={styles.dangerLabel}>Borrar todos los datos</Text>
      </Pressable>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginTop: 30,
    marginBottom: 30,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
  },
  email: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 2,
  },
  optionsList: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 30,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  optionLabel: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    fontWeight: "500",
  },
  dangerButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 14,
    paddingVertical: 14,
  },
  dangerLabel: {
    color: colors.danger,
    fontWeight: "700",
  },
  version: {
    color: colors.textMuted,
    textAlign: "center",
    fontSize: 11,
    marginTop: 24,
  },
});
