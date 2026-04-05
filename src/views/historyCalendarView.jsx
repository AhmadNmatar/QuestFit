import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Calendar } from "react-native-calendars";
import { colors } from "/src/theme/colors";
import { spacing, fontSize, fontWeight, font } from "/src/theme/metrics";
import { cardStyle } from "/src/theme/components";

const calendarTheme = {
  calendarBackground: colors.card,
  backgroundColor: colors.card,

  monthTextColor: colors.accent,
  textMonthFontWeight: fontWeight.bold,
  textMonthFontSize: fontSize.xl,

  dayTextColor: colors.textPrimary,
  textDisabledColor: colors.textDisabled,

  todayTextColor: colors.accent,
  selectedDayBackgroundColor: colors.selectedDay,
  selectedDayTextColor: colors.selectedDayText,

  arrowColor: colors.accent,
  textSectionTitleColor: colors.textSecondary,

  textDayFontFamily: font.text,
  textMonthFontFamily: font.text,
  textDayHeaderFontFamily: font.text,
};

export function HistoryCalendarView(props) {
  // Adapts the calendar library's day object to the presenter callback
  function calendarDayPressACB(dayObj) {
    props.dayPressACB(dayObj.dateString);
  }

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>📅 Quest Calendar</Text>

      <Calendar
        markedDates={props.markedDates}
        onDayPress={calendarDayPressACB}
        theme={calendarTheme}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...cardStyle,
  },
  heading: {
    color: colors.accent,
    fontFamily: font.text,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.sm,
  },
});