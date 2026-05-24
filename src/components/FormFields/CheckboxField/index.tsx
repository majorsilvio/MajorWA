import React, { useMemo } from "react";
import { useController } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import accessObjectByString from "@utils/accessObjectByString";
import styles from "./styles";
import { ErrorMessage, Label } from "@components/FormFields/FieldUtilitaries";
import useTheme from "@hooks/useTheme";

import { CheckboxFieldProps, CheckboxOption } from "./types";

function CheckboxField({
  name,
  value,
  label,
  control,
  direction = "column",
  options,
  optionLabelKey = "label",
  optionValueKey,
  optionCompareKey,
  optionKeyExtractor,
  required,
  disabled,
  containerProps,
  onChange,
  customOnChange,
}: CheckboxFieldProps) {
  const theme = useTheme() as any;
  const checkboxFieldStyles = styles();
  const optionIdentifier = useMemo(() => {
    return optionCompareKey || optionLabelKey;
  }, [optionCompareKey, optionLabelKey]);

  const defaultController = {
    field: { name: "", value: [], onChange: () => {} },
    formState: { errors: {} as Record<string, any> },
  };

  const {
    field,
    formState: { errors },
  } = (name && control ? useController({ name, control }) : defaultController) as any;
  const error = errors?.[field?.name]?.message;

  const fieldValue = value !== undefined ? value : field.value;

  function handleChange(item: CheckboxOption) {
    let optionsValue = [optionValueKey ? accessObjectByString(item, optionValueKey) : item];

    if (Array.isArray(fieldValue)) {
      optionsValue = [...fieldValue, ...optionsValue];

      const optionToRemove = fieldValue.findIndex((option) => {
        if (optionValueKey) {
          return accessObjectByString(item, optionValueKey) === option;
        }

        return (
          accessObjectByString(option, optionIdentifier) ===
          accessObjectByString(item, optionIdentifier)
        );
      });

      if (optionToRemove !== -1) {
        optionsValue = fieldValue.filter((option) => {
          if (optionValueKey) {
            return accessObjectByString(item, optionValueKey) !== option;
          }

          return (
            accessObjectByString(option, optionIdentifier) !==
            accessObjectByString(item, optionIdentifier)
          );
        });
      }
    }

    field.onChange(optionsValue);

    if (customOnChange instanceof Function) {
      customOnChange(optionsValue);
    }
  }

  function verifySelectedOptions(item: CheckboxOption) {
    return fieldValue?.some((option: any) => {
      if (optionValueKey) {
        return accessObjectByString(item, optionValueKey) === option;
      }

      return (
        accessObjectByString(option, optionIdentifier) ===
        accessObjectByString(item, optionIdentifier)
      );
    });
  }

  return (
    <View {...containerProps} style={[checkboxFieldStyles.container, containerProps?.style]}>
      <Label disabled={disabled} required={required} error={error}>
        {label}
      </Label>
      <View style={[checkboxFieldStyles.list, { flexDirection: direction as any }]}>
        {options?.map((item, index) => {
          const selected = verifySelectedOptions(item);

          return (
            <View
              style={[
                checkboxFieldStyles.option,
                (item.disabled || disabled) && checkboxFieldStyles.disableOption,
              ]}
              key={optionKeyExtractor ? accessObjectByString(item, optionKeyExtractor) : index}
            >
              <TouchableOpacity
                style={[
                  checkboxFieldStyles.optionInput,
                  selected && checkboxFieldStyles.selectedOptionInput,
                  error && checkboxFieldStyles.errorOptionInput,
                ]}
                disabled={item.disabled || disabled}
                onPress={() => (onChange instanceof Function ? onChange(item) : handleChange(item))}
              >
                <Text>X</Text>
              </TouchableOpacity>
              <Text style={checkboxFieldStyles.optionText}>
                {accessObjectByString(item, optionLabelKey)}
              </Text>
            </View>
          );
        })}
      </View>
      <ErrorMessage>{error}</ErrorMessage>
    </View>
  );
}

export default CheckboxField;
