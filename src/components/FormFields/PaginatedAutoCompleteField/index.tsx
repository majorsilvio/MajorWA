import React, { useEffect, useState } from "react";
import { useController } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import accessObjectByString from "@/utils/accessObjectByString";
import AutoCompleteField from "../AutoCompleteField";
import { useDebounceCallback } from "@/hooks";
import { PaginatedAutoCompleteFieldProps } from "./types";

function PaginatedAutoCompleteField({
  name,
  control,
  multiple,
  optionKeyExtractor,
  optionLabelKey = "label",
  optionValueKey,
  optionCompareKey,
  emptyMessage,
  label,
  placeholder,
  required,
  disabled,
  service,
  refetchService = [],
  limit = 10,
  filterKey,
  queryKey,
  inputProps,
  containerProps,
  customOnChange,
  onChange,
  onChangeText,
  onFocus,
  onBlur,
}: PaginatedAutoCompleteFieldProps) {
  const defaultController = {
    field: { name: "", value: undefined, onChange: () => {} }
  };

  const { field } = (name && control ? useController({ name, control }) : defaultController) as any;

  const [options, setOptions] = useState<any[]>([]);
  const [textValue, setTextValue] = useState(() => {
    return field.value ? accessObjectByString(field.value, optionLabelKey) : field.value;
  });
  const [debouncedTextValue, setDebouncedTextValue] = useState<any>(null);

  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(0);

  const serviceQuery = useQuery({
    queryKey: [queryKey, page, limit, debouncedTextValue, ...refetchService],
    queryFn: () => {
      if (filterKey) return service({ page, limit, [filterKey]: debouncedTextValue });
      return service({ page, limit });
    },
    retry: false,
    refetchOnWindowFocus: false,
    enabled: !!queryKey,
  });

  useEffect(() => {
    if (serviceQuery.data) {
      const response = serviceQuery.data as any;
      if (response && response.items !== undefined) {
        setTotalPage(response.total || 0);
        setOptions((prev) => [...prev, ...response.items]);
      } else if (Array.isArray(response)) {
        setOptions((prev) => [...prev, ...response]);
      }
    }
  }, [serviceQuery.data]);

  useEffect(() => {
    if (serviceQuery.isError) {
      setOptions([]);
    }
  }, [serviceQuery.isError]);

  useEffect(() => {
    if (field.value instanceof Object && !multiple) {
      setTextValue(accessObjectByString(field.value, optionLabelKey));
    } else if (optionValueKey && !multiple) {
      const findedOption = options.find(
        (item) => accessObjectByString(item, optionValueKey) === field.value
      );
      setTextValue(accessObjectByString(findedOption, optionLabelKey));
    } else if (!field.value && textValue) {
      setTextValue(null);
    }
  }, [field.value, optionLabelKey]);

  function handleFilter(value: any) {
    if (queryKey) {
      if (page !== 0 || value !== debouncedTextValue) {
        setOptions([]);
        setPage(0);
        setDebouncedTextValue(value);
      }
    }
  }

  const safeDebounce = useDebounceCallback || ((fn: any) => fn);
  const debouncedHandleFilter = safeDebounce(handleFilter);

  return (
    <AutoCompleteField
      name={name}
      label={label}
      value={textValue}
      control={control}
      multiple={multiple}
      placeholder={placeholder}
      inputProps={inputProps}
      containerProps={containerProps}
      disabled={disabled}
      required={required}
      emptyMessage={emptyMessage}
      optionKeyExtractor={optionKeyExtractor}
      optionLabelKey={optionLabelKey}
      optionValueKey={optionValueKey}
      optionCompareKey={optionCompareKey}
      options={options}
      loading={serviceQuery.isFetching}
      listProps={{
        onEndReached: () => {
          if (
            totalPage > page &&
            !serviceQuery.isFetching &&
            !serviceQuery.isError &&
            options.length
          ) {
            setPage((page) => page + 1);
          }
        },
      }}
      onChange={onChange}
      customOnChange={customOnChange}
      onChangeText={(value: any) => {
        const hasValue = field.value instanceof Object;
        const newValue = hasValue && textValue !== value ? null : value;

        setTextValue(newValue);
        if (hasValue) field.onChange(null);
        debouncedHandleFilter(newValue);

        if (onChangeText instanceof Function) {
          onChangeText(newValue);
        }
      }}
      onFocus={onFocus}
      onBlur={(event: any) => {
        if (!(field.value instanceof Object) && textValue && !optionValueKey) {
          setTextValue(null);
          handleFilter(null);
        }

        if (onBlur instanceof Function) {
          onBlur(event);
        }
      }}
    />
  );
}

export default PaginatedAutoCompleteField;
