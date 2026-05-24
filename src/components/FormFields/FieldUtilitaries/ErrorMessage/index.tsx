import React from "react";
import { Text } from "react-native";
import styles from "./styles";

import { ErrorMessageProps } from "./types";

export default function ErrorMessage({ children }: ErrorMessageProps) {
  const errorMessageStyles = styles();

  if (!children) return null;

  return <Text style={errorMessageStyles.message}>{children}</Text>;
}
