import { StyleSheet } from "react-native";
import useTheme from "@hooks/useTheme";

const styles = (size: "xs" | "sm" = "sm") => {
  const theme = useTheme();

  const sizes = {
    xs: {
      trackHeight: 4,
      slideSize: 12,
      slideTop: -4,
    },
    sm: {
      trackHeight: 8,
      slideSize: 20,
      slideTop: -6,
    },
  };

  const currentSize = sizes[size];

  return StyleSheet.create({
    sliderContainer: {
      rowGap: 10,
    },
    slideTrack: {
      position: "relative",
      height: currentSize.trackHeight,
      borderRadius: 100,
      backgroundColor: theme.colors.secondary[200] || "#e5e5e5",
      width: "100%",
    },
    fillTrack: {
      position: "absolute",
      top: 0,
      left: 0,
      height: currentSize.trackHeight,
      borderRadius: 100,
      backgroundColor: theme.colors.primary[200] || "#6a57ee",
    },
    sliderLabel: {
      position: "absolute",
      top: -40,
      minWidth: 38,
      borderRadius: 8,
      paddingVertical: 1,
      paddingHorizontal: 8,
      textAlign: "center",
      backgroundColor: theme.colors.secondary[0] || "#ffffff",
      borderWidth: 1,
      borderColor: theme.colors.secondary[300] || "#d4d4d8",
      fontSize: 10,
      color: theme.colors.text[700] || "#52525b",
      fontWeight: "500",
    },
    slide: {
      position: "absolute",
      top: currentSize.slideTop,
      width: currentSize.slideSize,
      height: currentSize.slideSize,
      borderRadius: 100,
      backgroundColor: theme.colors.primary[200] || "#6a57ee",
    },
  });
};

export default styles;
