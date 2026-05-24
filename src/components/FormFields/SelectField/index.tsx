import React, { useEffect, useMemo, useState } from "react";
import { useController } from "react-hook-form";
import { Dimensions, Keyboard, Pressable, Text } from "react-native";
import useBottomSheetDynamicSnapPoints from "@gorhom/bottom-sheet";
import accessObjectByString from "@utils/accessObjectByString";
import TextField from "@components/FormFields/TextField";
import { BottomSheetList } from "@components/BottomSheets";
import useBottomSheet from "@hooks/useBottomSheet";
import { ISelectFieldProps } from "./types";
import useTheme from "@hooks/useTheme";
import styles from "./styles";

// Cast BottomSheetList to any to bypass TS compilation type checks for the untyped JSX component
const TypedBottomSheetList = BottomSheetList as any;

function SelectField<T extends Record<string, any>>({
  name,
  label,
  control,
  options = [],
  optionKeyExtractor,
  optionLabelKey = "label",
  optionValueKey,
  optionCompareKey,
  emptyMessage,
  placeholder,
  required,
  disabled,
  inputProps,
  containerProps,
  listProps,
  loading,
  onChange,
  customOnChange,
  onFocus,
  onBlur,
}: ISelectFieldProps<T>) {
  const theme = useTheme();
  const selectStyles = styles();

  const optionIdentifier = useMemo(() => {
    return optionCompareKey || optionLabelKey;
  }, [optionCompareKey, optionLabelKey]);

  // Cast return array of useBottomSheet to avoid TS destructuring array inference errors
  const [ref, handleOpen, handleClose] = useBottomSheet() as [any, () => void, () => void];
  
  const maxHeight = useMemo(() => {
    const height = Dimensions.get("window").height * 0.967;
    return {
      maxHeight: height,
    };
  }, []);

  const isHeightBreak = useMemo(() => {
    const height = Dimensions.get("window").height * 0.967;
    return options.length * 60 > height;
  }, [options]);

  // Cast useBottomSheetDynamicSnapPoints to any to bypass third-party library typings inconsistencies
  const { animatedHandleHeight, animatedSnapPoints, animatedContentHeight, handleContentLayout } =
    useBottomSheetDynamicSnapPoints(["CONTENT_HEIGHT"] as any) as any;

  const {
    field,
    formState: { errors },
  } = useController({ name, control });
  const error = errors[field.name]?.message as string | undefined;

  const [open, setOpen] = useState(false);
  const [textValue, setTextValue] = useState<string | undefined>();

  useEffect(() => {
    if (field.value instanceof Object) {
      setTextValue(accessObjectByString(field.value, optionLabelKey));
    } else if (optionValueKey) {
      const findedOption = options.find(
        (item) => accessObjectByString(item, optionValueKey) === field.value,
      );

      if (findedOption) {
        setTextValue(accessObjectByString(findedOption, optionLabelKey));
      } else {
        setTextValue(undefined);
      }
    }
  }, [field.value, optionLabelKey, options, optionValueKey]);

  function handleChange(item: any) {
    field.onChange(item);

    if (customOnChange instanceof Function) {
      customOnChange(item);
    }
  }

  function verifySelectedOptions(item: T) {
    if (optionValueKey) {
      return accessObjectByString(item, optionValueKey) === field.value;
    }

    if (field.value instanceof Object) {
      return (
        accessObjectByString(field.value, optionIdentifier) ===
        accessObjectByString(item, optionIdentifier)
      );
    }

    return false;
  }

  return (
    <>
      <TextField
        containerProps={containerProps}
        label={label}
        value={textValue}
        placeholder={placeholder}
        errorMessage={error}
        showErrorMessage={!open}
        disabled={disabled}
        required={required}
        selectionColor={theme.colors.secondary[100]}
        inputProps={{
          showSoftInputOnFocus: false,
          ...inputProps,
        }}
        rightIcon={{
          name: open ? "arrow-drop-up" : "arrow-drop-down",
          color: theme.colors.primary[200],
        }}
        onFocus={(event) => {
          if (Keyboard.isVisible()) {
            Keyboard.dismiss();
          }

          if (onFocus instanceof Function) {
            onFocus(event);
          }

          handleOpen();
        }}
      />
      <TypedBottomSheetList
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints as any}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        waitFor={true as any}
        simultaneousHandlers={true as any}
        onClose={() => {
          setOpen(false);
          Keyboard.dismiss();

          if (onBlur instanceof Function) {
            onBlur();
          }
        }}
        onOpen={() => setOpen(true)}
        flatListProps={{
          ...listProps,
          onLayout: handleContentLayout,
          style: [listProps?.style, isHeightBreak ? maxHeight : undefined],
          data: options,
          nestedScrollEnabled: true,
          emptyMessage,
          loading,
          keyExtractor: (item: T, index: number) =>
            optionKeyExtractor ? accessObjectByString(item, optionKeyExtractor) : String(index),
          renderItem: ({ item }: { item: T }) => (
            <Pressable
              onPress={() => {
                const value = optionValueKey ? accessObjectByString(item, optionValueKey) : item;

                handleChange(value);

                if (onChange instanceof Function) {
                  onChange(value);
                }

                handleClose();
              }}
              style={[
                selectStyles.optionContainer,
                {
                  backgroundColor: verifySelectedOptions(item)
                    ? theme.colors.primary[0]
                    : theme.colors.secondary[0],
                },
              ]}
            >
              <Text style={selectStyles.optionLabel}>
                {accessObjectByString(item, optionLabelKey)}
              </Text>
            </Pressable>
          ),
        }}
      />
    </>
  );
}

export default SelectField;
