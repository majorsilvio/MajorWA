import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useController } from "react-hook-form";
import styles from "./styles";
import { IRatingFieldProps } from "./types";
import { ErrorMessage, Label } from "@components/FormFields/FieldUtilitaries";
import useTheme from "@hooks/useTheme";

function RatingField({
  name,
  control,
  label,
  size = 32,
  required,
  disabled,
  containerProps,
  customOnChange,
}: IRatingFieldProps) {
  const theme = useTheme();
  const {
    field,
    formState: { errors },
  } = useController({ name, control });
  const error = errors[field.name]?.message as string | undefined;

  const value = field.value || 0;

  function handleChange(newValue: number) {
    if (disabled) return;
    const finalValue = newValue === value ? 0 : newValue;
    field.onChange(finalValue);

    if (customOnChange instanceof Function) {
      customOnChange(finalValue);
    }
  }

  return (
    <View style={styles.inputContainer} {...containerProps}>
      <Label error={!!error} disabled={disabled} required={required}>
        {label}
      </Label>
      <View style={styles.ratingContainer}>
        {Array.from({ length: 5 }).map((_, index) => {
          const ratingValue = index + 1;
          const isStarred = value >= ratingValue;

          return (
            <TouchableOpacity
              activeOpacity={theme.shape.opacity}
              key={`star-rating-${index}`}
              onPress={() => handleChange(ratingValue)}
              disabled={disabled}
            >
              {/* High-fidelity unicode stars colored dynamically */}
              <Text
                style={{
                  fontSize: size,
                  color: isStarred ? "#fbbf24" : theme.colors.secondary[300] || "#ccc",
                  fontWeight: "bold",
                }}
              >
                {isStarred ? "★" : "☆"}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <ErrorMessage>{error}</ErrorMessage>
    </View>
  );
}

export default RatingField;
