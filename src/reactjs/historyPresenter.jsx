import React, { useMemo, useState } from "react";
import { HistoryView } from "/src/views/historyView";

export function HistoryPresenter() {
  // Keeps track of which date is currently selected in the calendar
  // null means "no date selected", so all quests are shown
  const [selectedDate, setSelectedDate] = useState(null);

  // Temporary mock data (we don't have a model)
    const mockHistory = [
    {
        id: "1",
        date: "2026-03-18",
        title: "Morning Walk",
        status: "completed",
        rewardText: "Gained Leather Boots",
    },
    {
        id: "2",
        date: "2026-03-19",
        title: "5000 Steps Quest",
        status: "failed",
        rewardText: "Gained Bronze Sword",
    },
    {
        id: "3",
        date: "2026-03-20",
        title: "Upper Body Training",
        status: "failed",
        rewardText: "Lost Oak Wand",
    },
    {
        id: "4",
        date: "2026-03-20",
        title: "Core Workout",
        status: "completed",
        rewardText: "Gained Iron Chestplate",
    },
    {
        id: "5",
        date: "2026-03-21",
        title: "3 km Run",
        status: "failed",
        rewardText: "Lost 10 Gold Coins",
    },
    {
        id: "6",
        date: "2026-03-21",
        title: "Evening Walk",
        status: "completed",
        rewardText: "Gained 15 Gold Coins",
    },
    {
        id: "7",
        date: "2026-03-22",
        title: "5 km Endurance Run",
        status: "completed",
        rewardText: "Gained Silver Sword",
    },
    {
        id: "8",
        date: "2026-03-22",
        title: "Leg Day Workout",
        status: "completed",
        rewardText: "Gained Steel Greaves",
    },
    {
        id: "9",
        date: "2026-03-22",
        title: "Stretching Routine",
        status: "completed",
        rewardText: "Gained Healing Potion",
    },
    {
        id: "10",
        date: "2026-03-23",
        title: "Quick Home Workout",
        status: "failed",
        rewardText: "Lost 5 Gold Coins",
    },
    {
        id: "11",
        date: "2026-03-23",
        title: "2 km Recovery Run",
        status: "completed",
        rewardText: "Gained Ring of Stamina",
    },
    {
        id: "12",
        date: "2026-03-23",
        title: "Mobility Session",
        status: "completed",
        rewardText: "Gained 20 XP Scroll",
    },
    ];

  // Called when the user presses a day in the calendar
  function dayPressACB(dateString) {
    setSelectedDate(dateString);
  }

  // Called when the user wants to show all quests again
  function showAllQuestsACB() {
    setSelectedDate(null);
  }

  // Builds the list shown in the details section
  // If no date is selected, show all quests
  function computeEntriesCB() {
    if (!selectedDate) {
      return mockHistory;
    }

    return mockHistory.filter(filterSelectedDateCB);
  }

  // Filter callback used when selecting entries for the current date
  function filterSelectedDateCB(entry) {
    return entry.date === selectedDate;
  }

  // Memoized so it only recalculates when selectedDate changes
  const entries = useMemo(computeEntriesCB, [selectedDate]);

  // Builds the object used by react-native-calendars to mark dates
  function computeMarkedDatesCB() {
    const marks = {};

    mockHistory.forEach(addMarkForEntryCB);

    // Only highlight a date if one is currently selected
    if (selectedDate) {
      marks[selectedDate] = {
        ...(marks[selectedDate] || {}),
        selected: true,
        selectedColor: "#4F46E5",
      };
    }

    return marks;

    // Adds one history entry into the calendar marking object
    function addMarkForEntryCB(entry) {
      const color = entry.status === "completed" ? "green" : "red";
      const existingMark = marks[entry.date];

      if (!existingMark) {
        marks[entry.date] = {
          marked: true,
          dotColor: color,
        };
        return;
      }

      // If a date contains both completed and failed quests,
      // show orange to indicate mixed results
      if (existingMark.dotColor !== color) {
        marks[entry.date] = {
          ...existingMark,
          dotColor: "orange",
        };
      }
    }
  }

  // Memoized so it only recalculates when selectedDate changes
  const markedDates = useMemo(computeMarkedDatesCB, [selectedDate]);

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