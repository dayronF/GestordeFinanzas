// src/utils/format.js
// Funciones puras de formateo. Sin estado, sin dependencias de React.

export function formatCurrency(value) {
  const number = Number(value) || 0;
  return number.toLocaleString("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  });
}

export function formatDate(isoString) {
  const date = new Date(isoString);
  return date.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
