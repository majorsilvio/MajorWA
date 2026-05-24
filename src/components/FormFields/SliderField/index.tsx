import React, { useState, useRef } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useController } from "react-hook-form";
import styles from "./styles";
import { ISliderFieldProps } from "./types";
import { Label, ErrorMessage } from "@components/FormFields/FieldUtilitaries";

export default function SliderField({
  name,
  control,
  value,
  label,
  min = 0,
  max = 100,
  step = 1,
  size = "sm",
  disabled,
  required,
  customOnChange,
  containerProps,
}: ISliderFieldProps) {
  const {
    field,
    formState: { errors },
  } = useController({ name, control });
  const error = errors[field.name]?.message as string | undefined;

  const fieldValue: number = value !== undefined ? value : field.value || min;

  const [trackWidth, setTrackWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sliderStyles = styles(size);

  const updateSliderValue = (locationX: number) => {
    if (disabled || trackWidth === 0) return;

    // Calculate percentage along track
    const pct = Math.max(0, Math.min(1, locationX / trackWidth));

    // Convert percentage to value within range
    const rawVal = min + pct * (max - min);

    // Snap to steps
    const stepVal = min + Math.round((rawVal - min) / step) * step;
    const finalVal = Math.max(min, Math.min(max, stepVal));

    field.onChange(finalVal);
    if (customOnChange instanceof Function) {
      customOnChange(finalVal);
    }
  };

  // Convert current value back to width percentage for visual display
  const valuePct = (fieldValue - min) / (max - min) || 0;
  const fillWidth = trackWidth * valuePct;

  return (
    <View style={sliderStyles.sliderContainer} {...containerProps}>
      <Label error={!!error} required={required} disabled={disabled}>
        {label}
      </Label>
      <View
        style={sliderStyles.slideTrack}
        onLayout={(event) => {
          const { width } = event.nativeEvent.layout;
          setTrackWidth(width);
        }}
        // Pure React Native Gesture Responder system
        onStartShouldSetResponder={() => !disabled}
        onMoveShouldSetResponder={() => !disabled}
        onResponderGrant={(evt) => {
          setIsDragging(true);
          updateSliderValue(evt.nativeEvent.locationX);
        }}
        onResponderMove={(evt) => {
          updateSliderValue(evt.nativeEvent.locationX);
        }}
        onResponderRelease={() => {
          setIsDragging(false);
        }}
      >
        {/* Filled Track Visual */}
        <View style={[sliderStyles.fillTrack, { width: fillWidth }]} />

        {/* Dynamic Hover Slider Value Label */}
        {isDragging && (
          <Text
            style={[
              sliderStyles.sliderLabel,
              {
                left: Math.max(0, Math.min(trackWidth - 38, fillWidth - 19)),
              },
            ]}
          >
            {fieldValue}
          </Text>
        )}

        {/* Drag handle */}
        <View
          style={[
            sliderStyles.slide,
            {
              left: Math.max(0, Math.min(trackWidth - (size === "sm" ? 20 : 12), fillWidth - (size === "sm" ? 10 : 6))),
            },
          ]}
        />
      </View>
      <ErrorMessage>{error}</ErrorMessage>
    </View>
  );
}
