import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { HistoryCalendarView } from "/src/views/historyCalendarView";
import { HistoryDetailsView } from "/src/views/historyDetailsView";

export function HistoryView(props) {
  return (
    <ScrollView contentContainerStyle={styles.page}>
      {/* Calendar section */}
      <HistoryCalendarView
        markedDates={props.markedDates}
        dayPressACB={props.dayPressACB}
      />

      {/* Details/list section for the selected date or all dates */}
      <HistoryDetailsView
        selectedDate={props.selectedDate}
        entries={props.entries}
        showAllQuestsACB={props.showAllQuestsACB}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    padding: 12,
    gap: 12,
  },
});