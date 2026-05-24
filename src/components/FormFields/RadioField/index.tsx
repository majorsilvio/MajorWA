import React, { useMemo } from "react";
import { useController } from "react-hook-form";
import { Text, TouchableOpacity, View } from "react-native";
import accessObjectByString from "@utils/accessObjectByString";
import styles from "./styles";
import { ErrorMessage, Label } from "@components/FormFields/FieldUtilitaries";

import { RadioFieldProps } from "./types";

function RadioField({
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
}: RadioFieldProps) {
  const radioFieldStyles = styles();
  const optionIdentifier = useMemo(() => {
    return optionCompareKey || optionLabelKey;
  }, [optionCompareKey, optionLabelKey]);

  const defaultController = {
    field: { name: "", value: "", onChange: () => {} },
    formState: { errors: {} as Record<string, any> },
  };

  const {
    field,
    formState: { errors },
  } = (name && control ? useController({ name, control }) : defaultController) as any;
  const error = errors?.[field?.name]?.message;

  const fieldValue = value !== undefined ? value : field.value;

  function handleChange(item: any) {
    let newValue = null;

    if (optionValueKey) {
      const value = accessObjectByString(item, optionValueKey);
      newValue = value === fieldValue ? newValue : value;
    } else {
      const optionValue = accessObjectByString(item, optionIdentifier);
      const newFieldValue = accessObjectByString(fieldValue, optionIdentifier);
      newValue = optionValue === newFieldValue ? newValue : item;
    }

    field.onChange(newValue);

    if (customOnChange instanceof Function) customOnChange(newValue);
  }

  function verifySelectedOptions(item: any) {
    if (optionValueKey) {
      return accessObjectByString(item, optionValueKey) === fieldValue;
    }

    return (
      accessObjectByString(fieldValue, optionIdentifier) ===
      accessObjectByString(item, optionIdentifier)
    );
  }

  return (
    <View {...containerProps} style={[radioFieldStyles.container, containerProps?.style]}>
      <Label disabled={disabled} required={required} error={error}>
        {label}
      </Label>
      <View style={[radioFieldStyles.list, { flexDirection: direction as any }]}>
        {options?.map((item, index) => {
          const selected = verifySelectedOptions(item);

          return (
            <View
              style={[
                radioFieldStyles.option,
                (item.disabled || disabled) && radioFieldStyles.disableOption,
              ]}
              key={optionKeyExtractor ? accessObjectByString(item, optionKeyExtractor) : index}
            >
              <TouchableOpacity
                style={[
                  radioFieldStyles.optionInput,
                  selected && radioFieldStyles.selectedOptionInput,
                  error && radioFieldStyles.errorOptionInput,
                ]}
                disabled={item.disabled || disabled}
                onPress={() => (onChange instanceof Function ? onChange(item) : handleChange(item))}
              >
                <View
                  style={[
                    radioFieldStyles.optionInputSelection,
                    selected && radioFieldStyles.selectedOptionInputSelection,
                  ]}
                />
              </TouchableOpacity>
              <Text style={[radioFieldStyles.optionText]}>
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

export default RadioField;
