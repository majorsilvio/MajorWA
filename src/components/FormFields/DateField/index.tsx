import React, { useState } from "react";
import { View, Text, TouchableOpacity, Modal, StyleSheet, Platform } from "react-native";
import { useController } from "react-hook-form";
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from "date-fns";
import TextField from "@components/FormFields/TextField";
import { IDateFieldProps } from "./types";
import useTheme from "@hooks/useTheme";

function DateField({
  name,
  control,
  mode = "date",
  dateFormat,
  maximumDate,
  minimumDate,
  label,
  placeholder = "dd/mm/yyyy",
  required,
  disabled,
  customOnChange,
  inputProps,
  containerProps,
}: IDateFieldProps) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [pickerDate, setPickerDate] = useState<Date>(new Date());

  const {
    field,
    formState: { errors },
  } = useController({ name, control });
  const error = errors[field.name]?.message as string | undefined;

  const formats = {
    date: "dd/MM/yyyy",
    time: "HH:mm",
  };

  const togleOpen = () => {
    if (disabled) return;
    setOpen((prev) => !prev);
    if (field.value) {
      setPickerDate(new Date(field.value));
    } else {
      setPickerDate(new Date());
    }
  };

  const handleSelectDate = (date: Date) => {
    // Check range bounds
    if (minimumDate && date < minimumDate) return;
    if (maximumDate && date > maximumDate) return;

    field.onChange(date);
    if (customOnChange instanceof Function) customOnChange(date);
    setOpen(false);
  };

  const handleSelectTime = (hours: number, minutes: number) => {
    const newDate = new Date(pickerDate);
    newDate.setHours(hours);
    newDate.setMinutes(minutes);
    newDate.setSeconds(0);

    field.onChange(newDate);
    if (customOnChange instanceof Function) customOnChange(newDate);
    setOpen(false);
  };

  // Pure React Native inline Calendar for Date mode
  const renderCalendar = () => {
    const monthStart = startOfMonth(pickerDate);
    const monthEnd = endOfMonth(monthStart);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Pad days to start on correct day of week
    const startDayOfWeek = monthStart.getDay();
    const paddingDays = Array.from({ length: startDayOfWeek }).map((_, i) => null);

    const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"];

    return (
      <View style={styles.calendarContainer}>
        {/* Month Navigation */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setPickerDate(subMonths(pickerDate, 1))}>
            <Text style={[styles.navButton, { color: theme.colors.primary[200] }]}>{"<"}</Text>
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.colors.text[800] }]}>
            {format(pickerDate, "MMMM yyyy")}
          </Text>
          <TouchableOpacity onPress={() => setPickerDate(addMonths(pickerDate, 1))}>
            <Text style={[styles.navButton, { color: theme.colors.primary[200] }]}>{">"}</Text>
          </TouchableOpacity>
        </View>

        {/* Week Day Labels */}
        <View style={styles.weekDaysRow}>
          {weekDays.map((wd, i) => (
            <Text key={i} style={[styles.weekDayText, { color: theme.colors.text[400] }]}>
              {wd}
            </Text>
          ))}
        </View>

        {/* Days Grid */}
        <View style={styles.daysGrid}>
          {[...paddingDays, ...days].map((day, idx) => {
            if (!day) {
              return <View key={`pad-${idx}`} style={styles.dayCell} />;
            }

            const isSelected = field.value && isSameDay(day, new Date(field.value));
            const isOutOfRange =
              (minimumDate && day < minimumDate) || (maximumDate && day > maximumDate);

            return (
              <TouchableOpacity
                key={day.toISOString()}
                style={[
                  styles.dayCell,
                  isSelected && { backgroundColor: theme.colors.primary[200] },
                ]}
                disabled={isOutOfRange}
                onPress={() => handleSelectDate(day)}
              >
                <Text
                  style={[
                    styles.dayText,
                    { color: isSelected ? "#fff" : theme.colors.text[700] },
                    isOutOfRange && { color: theme.colors.secondary[300] },
                  ]}
                >
                  {day.getDate()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  // Pure React Native Time Picker for Time mode
  const renderTimePicker = () => {
    const hours = Array.from({ length: 24 }).map((_, i) => i);
    const minutes = [0, 15, 30, 45];
    const currentHours = pickerDate.getHours();
    const currentMinutes = pickerDate.getMinutes();

    return (
      <View style={styles.timeContainer}>
        <Text style={[styles.headerTitle, { color: theme.colors.text[800], marginBottom: 12 }]}>
          Selecione a Hora
        </Text>
        <View style={styles.timeSelectRow}>
          {/* Hours column */}
          <View style={styles.timeColumn}>
            <Text style={[styles.timeColumnHeader, { color: theme.colors.text[400] }]}>Hora</Text>
            {hours.slice(currentHours - 2 > 0 ? currentHours - 2 : 0, currentHours + 3).map((h) => (
              <TouchableOpacity
                key={h}
                style={[
                  styles.timeItem,
                  currentHours === h && { backgroundColor: theme.colors.primary[200] },
                ]}
                onPress={() => {
                  const d = new Date(pickerDate);
                  d.setHours(h);
                  setPickerDate(d);
                }}
              >
                <Text style={{ color: currentHours === h ? "#fff" : theme.colors.text[700] }}>
                  {h.toString().padStart(2, "0")}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {/* Minutes column */}
          <View style={styles.timeColumn}>
            <Text style={[styles.timeColumnHeader, { color: theme.colors.text[400] }]}>Minuto</Text>
            {minutes.map((m) => (
              <TouchableOpacity
                key={m}
                style={[
                  styles.timeItem,
                  Math.abs(currentMinutes - m) < 15 && { backgroundColor: theme.colors.primary[200] },
                ]}
                onPress={() => {
                  const d = new Date(pickerDate);
                  d.setMinutes(m);
                  setPickerDate(d);
                }}
              >
                <Text style={{ color: Math.abs(currentMinutes - m) < 15 ? "#fff" : theme.colors.text[700] }}>
                  {m.toString().padStart(2, "0")}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.confirmButton, { backgroundColor: theme.colors.primary[200] }]}
          onPress={() => handleSelectTime(pickerDate.getHours(), pickerDate.getMinutes())}
        >
          <Text style={styles.confirmButtonText}>Confirmar</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View {...containerProps}>
      <TouchableOpacity activeOpacity={1} onPress={togleOpen}>
        <View pointerEvents="none">
          <TextField
            label={label}
            value={field.value ? format(new Date(field.value), dateFormat || formats[mode]) : ""}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            errorMessage={error}
            selectionColor={theme.colors.secondary[100]}
            inputProps={{
              ...inputProps,
              editable: false,
            }}
          />
        </View>
        <Text style={[styles.iconText, { color: theme.colors.primary[200] }]}>
          {mode === "date" ? "📅" : "🕒"}
        </Text>
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setOpen(false)}>
          <View style={styles.modalContent} onStartShouldSetResponder={() => true}>
            {mode === "date" ? renderCalendar() : renderTimePicker()}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  iconText: {
    position: "absolute",
    right: 16,
    top: 36,
    fontSize: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    width: 320,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  calendarContainer: {
    width: "100%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  navButton: {
    fontSize: 22,
    fontWeight: "bold",
    paddingHorizontal: 12,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  weekDaysRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 8,
  },
  weekDayText: {
    width: 36,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 12,
  },
  daysGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  dayCell: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 2,
    borderRadius: 20,
  },
  dayText: {
    fontSize: 14,
  },
  timeContainer: {
    width: "100%",
    alignItems: "center",
  },
  timeSelectRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 20,
  },
  timeColumn: {
    alignItems: "center",
    width: 100,
  },
  timeColumnHeader: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  timeItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginVertical: 2,
    width: "100%",
    alignItems: "center",
  },
  confirmButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  confirmButtonText: {
    color: "#white",
    fontWeight: "bold",
  },
});

export default DateField;
