import { StyleSheet } from "react-native";
import useTheme from "@hooks/useTheme";

const styles = () => {
  const theme = useTheme();

  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    fileButton: {
      height: 44,
      width: 70,
      margin: 0,
      justifyContent: "center",
      alignItems: "center",
      borderRadius: theme.shape.borderRadius,
      borderWidth: 1,
    },
    selectedFileName: {
      flex: 1,
      marginLeft: 10,
      fontSize: 14,
      color: theme.colors.text[700] || "#333",
    },
  });
};

export default styles;
