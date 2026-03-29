import React, { useMemo } from "react";
import { HistoryView } from "/src/views/historyView";
import { colors } from "/src/theme/colors";

export function HistoryPresenter(props) {
  // Read history data and selected date from the model
  const history = props.model.history;
  const selectedDate = props.model.selectedHistoryDate;

  // Called when the user presses a day in the calendar
  function dayPressACB(dateString) {
    props.model.setSelectedHistoryDate(dateString);
  }

  // Called when the user wants to show all quests again
  function showAllQuestsACB() {
    props.model.clearSelectedHistoryDate();
  }

  // Builds the list shown in the details section
  // If no date is selected, show all quests
  function computeEntriesCB() {
    if (!selectedDate) {
      return history;
    }

    return history.filter(filterSelectedDateCB);
  }

  // Filter callback used when selecting entries for the current date
  function filterSelectedDateCB(entry) {
    return entry.date === selectedDate;
  }

  // Memoized so it only recalculates when selectedDate or history changes
  const entries = useMemo(computeEntriesCB, [selectedDate, history]);

  // Builds the object used by react-native-calendars to mark dates
  function computeMarkedDatesCB() {
    const marks = {};

    history.forEach(addMarkForEntryCB);

    // Only highlight a date if one is currently selected
    if (selectedDate) {
      marks[selectedDate] = {
        ...(marks[selectedDate] || {}),
        selected: true,
        selectedColor: colors.selectedDay,
      };
    }

    return marks;

    // Adds one history entry into the calendar marking object
    function addMarkForEntryCB(entry) {
      const color = getStatusColorCB(entry.status);
      const existingMark = marks[entry.date];

      if (!existingMark) {
        marks[entry.date] = {
          marked: true,
          dotColor: color,
        };
        return;
      }

      // If a date contains both completed and failed quests,
      // show warning color to indicate mixed results
      if (existingMark.dotColor !== color) {
        marks[entry.date] = {
          ...existingMark,
          dotColor: colors.warning,
        };
      }
    }
  }

  function getStatusColorCB(status) {
    if (status === "completed") {
      return colors.success;
    }

    if (status === "failed") {
      return colors.error;
    }

    return colors.warning;
  }

  // Memoized so it only recalculates when selectedDate or history changes
  const markedDates = useMemo(computeMarkedDatesCB, [selectedDate, history]);

  // Presenter passes prepared data and callbacks down to the main view
  return (
    <HistoryView
      selectedDate={selectedDate}
      markedDates={markedDates}
      entries={entries}
      dayPressACB={dayPressACB}
      showAllQuestsACB={showAllQuestsACB}
    />
  );
}