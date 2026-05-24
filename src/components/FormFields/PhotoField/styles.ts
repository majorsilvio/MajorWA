import { StyleSheet } from "react-native";
import useTheme from "@hooks/useTheme";

const styles = () => {
  const theme = useTheme();

  return StyleSheet.create({
    fieldContainer: {
      gap: 12,
      alignItems: "center",
    },
    unknownPhoto: {
      width: 140,
      height: 140,
      borderRadius: 70,
      borderWidth: 1.25,
      borderColor: theme.colors.primary[200],
      backgroundColor: theme.colors.secondary[0],
      justifyContent: "center",
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.15,
      shadowRadius: 2,
      elevation: 2,
    },
    photo: {
      width: 140,
      height: 140,
      borderRadius: 70,
      borderWidth: 1,
      borderColor: theme.colors.secondary[100],
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.15,
      shadowRadius: 2,
      elevation: 2,
    },
    disabled: {
      opacity: theme.shape.opacity,
    },
  });
};

export default styles;
