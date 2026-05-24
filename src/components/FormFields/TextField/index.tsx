import React, { useCallback, useMemo, useState } from 'react';
import { useController } from 'react-hook-form';
import { TextInput, View } from 'react-native-windows';
import { formatWithMask } from '../../../utils/mask';
import styles from './styles';
import { ErrorMessage, Label } from '../FieldUtilitaries';
import useTheme from '../../../hooks/useTheme';

import { TextFieldProps } from './types';
import { useDebounceCallback } from '@/hooks';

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

  const defaultController = {
    field: {
      name: '',
      value: '',
      onChange: () => {},
      onBlur: () => {},
      ref: () => {},
    },
    formState: { errors: {} as Record<string, any> },
  };

  const {
    field,
    formState: { errors },
  } = (
    name && control ? useController({ name, control }) : defaultController
  ) as any;
  const error = errorMessage || errors?.[field?.name]?.message;

  const toggleFocus = useDebounceCallback(() => {
    console.log('toggleFocus');
    setFocused(focused => !focused);
  }, 200);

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
      <View style={{ justifyContent: 'center', height: 64 }}>
        <TextInput
          multiline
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
          value={value || field.value}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.secondary[400]}
          selectionColor={selectionColor || theme.colors.primary[0]}
          // editable={!disabled}
          secureTextEntry={visibility === 'visibility'}
          onEndEditing={onEndEditing}
          onChangeText={value => {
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
          onBlur={event => {
            toggleFocus();

            if (onBlur instanceof Function) {
              onBlur(event);
            }
          }}
          onFocus={event => {
            toggleFocus();

            if (onFocus instanceof Function) {
              onFocus(event);
            }
          }}
        />
      </View>
      <ErrorMessage>{showErrorMessage ? error : null}</ErrorMessage>
    </View>
  );
}

export default TextField;
