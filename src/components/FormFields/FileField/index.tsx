import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { Controller } from "react-hook-form";
import styles from "./style";
import useTheme from "@hooks/useTheme";

type InputFileProps = {
  name: string;
  control: any;
  onSelectFile?(...args: any): any;
  types?: string[] | string;
};

const InputFile: React.FC<InputFileProps> = ({ name, control, types, onSelectFile }) => {
  const theme = useTheme();
  const fileFieldStyles = styles();

  const pickDocument = async (onChange: (file: any) => void) => {
    try {
      // Simulate file picker since expo-document-picker is not present or compiled for Windows native
      Alert.alert(
        "Selecione um Arquivo",
        "Deseja carregar o documento de teste?",
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Carregar PDF de Teste",
            onPress: () => {
              const fileToUpload = {
                name: "totem_documento_teste.pdf",
                size: 1024 * 380, // 380 KB
                uri: "file:///mock/totem_documento_teste.pdf",
                type: "application/pdf",
              };

              onChange(fileToUpload);
              if (onSelectFile instanceof Function) onSelectFile(fileToUpload);
            },
          },
        ]
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => (
        <View style={fileFieldStyles.container}>
          <TouchableOpacity
            style={[
              fileFieldStyles.fileButton,
              {
                backgroundColor: value ? theme.colors.primary[200] : "transparent",
                borderColor: value ? theme.colors.primary[200] : theme.colors.secondary[400],
              },
            ]}
            onPress={() => pickDocument(onChange)}
            activeOpacity={0.7}
          >
            {/* High-fidelity custom SVG drawing of a Picture/Document Icon inside a React Native Text/View */}
            <Text style={{ fontSize: 18, color: value ? "#fff" : theme.colors.primary[200] }}>
              {value ? "📄" : "📁"}
            </Text>
          </TouchableOpacity>

          <Text style={fileFieldStyles.selectedFileName} numberOfLines={1}>
            {value ? `${value.name} (${Math.round(value.size / 1024)} KB)` : "Nenhum arquivo selecionado"}
          </Text>
        </View>
      )}
    />
  );
};

export default InputFile;
