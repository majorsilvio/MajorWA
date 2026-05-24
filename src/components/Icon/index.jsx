import React from "react";
import { Text } from "react-native-windows";

export default function Icon({ icon, name, color, size = 24, ...props }) {
  const Icon = icon;

  if (!icon) return null;

  return <Text>{name}</Text>;
}
