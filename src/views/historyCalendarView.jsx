import React from "react";
import { View, StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";

export function HistoryCalendarView(props) {
  // Adapts the calendar library's day object to the presenter callback
  function calendarDayPressACB(dayObj) {
    props.dayPressACB(dayObj.dateString);
  }

  return (
    <View style={styles.card}>
      <Calendar
        markedDates={props.markedDates}
        onDayPress={calendarDayPressACB}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});