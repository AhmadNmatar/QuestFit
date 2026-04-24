import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { HistoryCalendarView } from "/src/views/historyCalendarView";
import { HistoryDetailsView } from "/src/views/historyDetailsView";
import { colors } from "/src/theme/colors";
import { spacing } from "/src/theme/metrics";
import { useTheme } from "../theme/ThemeContext"
import { getHistoryStyles } from '../theme/viewStyles';

export function HistoryView(props) {

  const { colors } = useTheme()
  const styles = getHistoryStyles(colors)  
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
