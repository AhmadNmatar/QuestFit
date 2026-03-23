import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { HistoryCalendarView } from "/src/views/historyCalendarView";
import { HistoryDetailsView } from "/src/views/historyDetailsView";
import { colors } from "/src/theme/colors";
import { spacing } from "/src/theme/metrics";

export function HistoryView(props) {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.page}
    >
      <HistoryCalendarView
        markedDates={props.markedDates}
        dayPressACB={props.dayPressACB}
      />

      <HistoryDetailsView
        selectedDate={props.selectedDate}
        entries={props.entries}
        showAllQuestsACB={props.showAllQuestsACB}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
  },
  page: {
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.background,
    minHeight: "100%",
  },
});