import React, { useCallback, useMemo, useState, useRef } from 'react';
import { useController } from 'react-hook-form';
import { TextInput, View, TouchableOpacity, Text } from 'react-native';
import { formatWithMask } from '@utils/mask';
import VisibilityIcon from '@assets/visibility.svg';
import VisibilityOffIcon from '@assets/visibility_off.svg';
import styles from './styles';
import { ErrorMessage, Label } from '@components/FormFields/FieldUtilitaries';
import useTheme from '@hooks/useTheme';
import { TextFieldProps } from './types';

const defaultController: any = {
  field: {
    name: '',
    value: '',
    onChange: () => { },
    onBlur: () => { },
    ref: () => { },
  },
  formState: { errors: {} },
};

function TextField({
  name,
  value,
  control,
  label,
  textArea,
  numberOfLines = 10,
  mask,
  password = false,
  errorMessage,
  showErrorMessage = true,
  selectionColor,
  leftIcon,
  rightIcon,
  placeholder,
  required,
  disabled,
  customOnChange,
  containerProps,
  inputProps,
  onChangeText,
  onBlur,
  onEndEditing,
  onFocus,
}: TextFieldProps) {
  const theme = useTheme();
  const textFieldStyles = styles();
  const [focused, setFocused] = useState(false);
  const [visibility, setVisibility] = useState(() =>
    password ? 'visibility' : 'visibility-off',
  );

  const {
    field,
    formState: { errors },
  } = name && control ? useController({ name, control }) : defaultController;
  const error = errorMessage || errors?.[field?.name]?.message;

  const onFocusRef = useRef(onFocus);
  const onBlurRef = useRef(onBlur);
  onFocusRef.current = onFocus;
  onBlurRef.current = onBlur;

  const handleFocus = useCallback((event: any) => {
    setFocused(true);
    if (onFocusRef.current instanceof Function) {
      onFocusRef.current(event);
    }
  }, []);

  const handleBlur = useCallback((event: any) => {
    setFocused(false);
    if (onBlurRef.current instanceof Function) {
      onBlurRef.current(event);
    }
  }, []);

  const toggleVisibility = useCallback(() => {
    setVisibility(visibility =>
      visibility === 'visibility' ? 'visibility-off' : 'visibility',
    );
  }, []);

  const textAreaStyles = useMemo(() => {
    if (!textArea) return;

    const initialHeight = 20;
    const height = numberOfLines
      ? numberOfLines * initialHeight
      : 10 * initialHeight;

    return {
      ...textFieldStyles.textArea,
      height,
    };
  }, [textArea, numberOfLines]);

  return (
    <View
      {...containerProps}
      style={[textFieldStyles.container, containerProps?.style]}
    >
      <Label error={error} disabled={disabled} required={required}>
        {label}
      </Label>
      <View style={{ justifyContent: 'center', position: 'relative' }}>
        <TextInput
          multiline={textArea}
          {...inputProps}
          numberOfLines={textArea ? 10 : undefined}
          style={[
            textFieldStyles.input,
            focused && textFieldStyles.focus,
            textAreaStyles,
            inputProps?.style,
            leftIcon && textFieldStyles.inputWithLeftIcon,
            (rightIcon || password) && textFieldStyles.inputWithRightIcon,
            disabled && textFieldStyles.disabled,
            error && textFieldStyles.error,
          ]}
          value={value !== undefined ? (value === null ? "" : String(value)) : field.value}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.secondary[400]}
          selectionColor={selectionColor || theme.colors.primary[0]}
          editable={!disabled}
          secureTextEntry={visibility === 'visibility'}
          onEndEditing={onEndEditing}
          onChangeText={(value: any) => {
            let newValue = value;

            if (mask) {
              newValue = formatWithMask({
                mask,
                text: value,
              }).masked;
            }

            if (onChangeText instanceof Function) {
              onChangeText(newValue);

              if (customOnChange instanceof Function) {
                customOnChange(newValue);
              }
            } else {
              field.onChange(newValue);

              if (customOnChange instanceof Function) {
                customOnChange(newValue);
              }
            }
          }}
          onBlur={handleBlur}
          onFocus={handleFocus}
        />

        {/* Left Icon Render */}
        {leftIcon && (
          <TouchableOpacity
            style={textFieldStyles.leftIcon}
            onPress={leftIcon.onPress}
            activeOpacity={leftIcon.onPress ? 0.7 : 1}
          >
            {leftIcon.icon ? (
              <leftIcon.icon name={leftIcon.name} size={24} color={leftIcon.color ?? theme.colors.primary[200]} />
            ) : (
              <Text style={{ fontSize: 16, color: leftIcon.color ?? theme.colors.primary[200] }}>
                {leftIcon.name}
              </Text>
            )}
          </TouchableOpacity>
        )}

        {/* Right Icon / Password Eye Render */}
        {(rightIcon || password) && (
          <TouchableOpacity
            style={textFieldStyles.rightIcon}
            onPress={password ? toggleVisibility : rightIcon?.onPress}
            activeOpacity={(password || rightIcon?.onPress) ? 0.7 : 1}
          >
            {password ? (
              visibility === 'visibility' ? (
                <VisibilityIcon
                  width={24}
                  height={24}
                  fill={theme.colors.primary[200] || '#6254e3'}
                />
              ) : (
                <VisibilityOffIcon
                  width={24}
                  height={24}
                  fill={theme.colors.primary[200] || '#6254e3'}
                />
              )
            ) : rightIcon?.icon ? (
              <rightIcon.icon name={rightIcon.name} size={24} color={rightIcon.color ?? theme.colors.primary[200]} />
            ) : (
              <Text style={{ fontSize: 16, color: rightIcon?.color ?? theme.colors.primary[200] }}>
                {rightIcon?.name}
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>
      <ErrorMessage>{showErrorMessage ? error : null}</ErrorMessage>
    </View>
  );
}

export default TextField;
