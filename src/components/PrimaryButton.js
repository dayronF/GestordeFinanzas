// src/components/PrimaryButton.js
// Botón reutilizable parametrizado: label, onPress, y variante de color.

import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import colors from "../styles/colors";

export default function PrimaryButton({ label, onPress, variant = "primary", icon }) {
  const isDanger = variant === "danger";

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: isDanger ? colors.danger : colors.primary },
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      {icon}
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    borderRadius: 14,
    paddingVertical: 14,
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    color: colors.background,
    fontWeight: "700",
    fontSize: 15,
  },
});
