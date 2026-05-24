import React from "react";
import { View, Text, TouchableOpacity, Image, Alert } from "react-native";
import { useController } from "react-hook-form";
import styles from "./styles";
import { IPhotoFieldProps } from "./types";
import { Label } from "@components/FormFields/FieldUtilitaries";
import useTheme from "@hooks/useTheme";

function PhotoField({
  name,
  label,
  control,
  disabled,
  containerProps,
  customOnChange,
}: IPhotoFieldProps) {
  const theme = useTheme();
  const photoFieldStyles = styles();
  const { field } = useController({ name, control });

  const handleChoosePhoto = (onChange: (file: any) => void) => {
    if (disabled) return;

    Alert.alert(
      "Selecione uma Foto",
      "Escolha uma das opções simuladas abaixo:",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Avatar Masculino",
          onPress: () => {
            const mockPhoto = {
              name: "user_avatar_m.png",
              uri: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80",
              type: "image/png",
            };
            onChange(mockPhoto);
            if (customOnChange instanceof Function) customOnChange(mockPhoto);
          },
        },
        {
          text: "Avatar Feminino",
          onPress: () => {
            const mockPhoto = {
              name: "user_avatar_f.png",
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
              type: "image/png",
            };
            onChange(mockPhoto);
            if (customOnChange instanceof Function) customOnChange(mockPhoto);
          },
        },
      ]
    );
  };

  return (
    <View style={photoFieldStyles.fieldContainer} {...containerProps}>
      <TouchableOpacity
        activeOpacity={theme.shape.opacity}
        onPress={() => handleChoosePhoto(field.onChange)}
        disabled={disabled}
      >
        {field.value ? (
          <Image
            source={{ uri: field.value.uri }}
            style={[
              photoFieldStyles.photo,
              disabled && photoFieldStyles.disabled,
            ]}
          />
        ) : (
          <View
            style={[
              photoFieldStyles.unknownPhoto,
              disabled && photoFieldStyles.disabled,
            ]}
          >
            {/* Visual fallback plus icon inside a text element */}
            <Text style={{ fontSize: 44, color: theme.colors.primary[200], fontWeight: "light" }}>
              +
            </Text>
          </View>
        )}
      </TouchableOpacity>
      <Label>{label}</Label>
    </View>
  );
}

export default PhotoField;
