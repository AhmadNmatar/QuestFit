import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { Calendar } from "react-native-calendars";
import { spacing, fontSize, fontWeight, font } from "/src/theme/metrics";
import { cardStyle } from "/src/theme/components";
import { useTheme } from "../theme/ThemeContext"
import { getCalendarTheme, getHistoryCalendarStyles } from '../theme/viewStyles';

export function HistoryCalendarView(props) {
  const { colors } = useTheme()
  const styles = getHistoryCalendarStyles(colors)
  
  const calendarTheme = getCalendarTheme(colors);
  function calendarDayPressACB(dayObj) {
    props.dayPressACB(dayObj.dateString);
  }

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>📅 Quest Calendar</Text>

      <Calendar
        key={colors.background}
        markedDates={props.markedDates}
        onDayPress={calendarDayPressACB}
        theme={calendarTheme}
      />
    </View>
  );
}
