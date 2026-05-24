import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import styles from "./styles";
import useTheme from "../../../hooks/useTheme";

import { MenuButtonProps } from "./types";

function MenuButton({ text, icon, iconName, onPress, disabled, style, ...props }: MenuButtonProps) {
  const styled = styles();
  const theme = useTheme();

  return (
    <TouchableOpacity
      style={{
        ...styled.container,
        opacity: disabled ? 0.5 : 1,
        ...styled,
        ...style,
      }}
      onPress={onPress}
      disabled={disabled}
    >
      <View style={styled.icon_container}>
        <Text>{iconName}</Text>
      </View>
      <View style={styled.secondaryContainer}>
        <View style={styled.titleContainer}>
          <Text style={styled.title}>{text}</Text>
        </View>
        <View style={styled.rowContainer}>
          <Text>{iconName}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default MenuButton;
