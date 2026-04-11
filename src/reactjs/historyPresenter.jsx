import React, { useMemo } from "react";
import { observer } from "mobx-react-lite";
import { HistoryView } from "/src/views/historyView";
import { colors } from "/src/theme/colors";

export const HistoryPresenter = observer(function HistoryPresenter(props) {
  const history = props.model.history;
  const selectedDate = props.model.selectedHistoryDate;

  function dayPressACB(dateString) {
    props.model.setSelectedHistoryDate(dateString);
  }

  function showAllQuestsACB() {
    props.model.clearSelectedHistoryDate();
  }

  function filterSelectedDateCB(entry) {
    return entry.date === selectedDate;
  }

  const entries = useMemo(function computeEntriesCB() {
    if (!selectedDate) {
      return history;
    }

    return history.filter(filterSelectedDateCB);
  }, [selectedDate, history]);

  function getStatusColorCB(status) {
    if (status === "completed") {
      return colors.success;
    }

    if (status === "failed") {
      return colors.error;
    }

    return colors.warning;
  }

  const markedDates = useMemo(function computeMarkedDatesCB() {
    const marks = {};

    history.forEach(function addMarkForEntryCB(entry) {
      const color = getStatusColorCB(entry.status);
      const existingMark = marks[entry.date];

      if (!existingMark) {
        marks[entry.date] = {
          marked: true,
          dotColor: color,
        };
        return;
      }

      if (existingMark.dotColor !== color) {
        marks[entry.date] = {
          ...existingMark,
          dotColor: colors.warning,
        };
      }
    });

    if (selectedDate) {
      marks[selectedDate] = {
        ...(marks[selectedDate] || {}),
        selected: true,
        selectedColor: colors.selectedDay,
      };
    }

    return marks;
  }, [selectedDate, history]);

  return (
    <HistoryView
      selectedDate={selectedDate}
      markedDates={markedDates}
      entries={entries}
      dayPressACB={dayPressACB}
      showAllQuestsACB={showAllQuestsACB}
    />
  );
});