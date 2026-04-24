import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { colors } from "/src/theme/colors";
import { spacing, fontSize, fontWeight, font } from "/src/theme/metrics";
import { useTheme } from "../theme/ThemeContext"
import { getHistoryDetailsStyles } from '../theme/viewStyles';

export function HistoryDetailsView(props) {
  const { colors } = useTheme()
  const styles = getHistoryDetailsStyles(colors)

  function historyEntryMapCB(entry) {
    const statusColor = getStatusColorCB(entry.status);
    const statusIcon = getStatusIconCB(entry.status);

    return (
      <View key={entry.id} style={styles.entryCard}>
        <View style={styles.row}>
          <FontAwesome5 name="scroll" size={16} color={colors.accent} />
          <Text style={styles.entryTitle}>{entry.title}</Text>
        </View>

        <Text style={styles.dateText}>{entry.date}</Text>

        <View style={styles.row}>
          <MaterialIcons name={statusIcon} size={16} color={statusColor} />
          <Text style={[styles.statusText, { color: statusColor }]}>
            {entry.status.toUpperCase()}
          </Text>
        </View>

        {entry.rewardText ? (
          <View style={styles.row}>
            <FontAwesome5 name="coins" size={14} color={colors.accent} />
            <Text style={styles.rewardText}>{entry.rewardText}</Text>
          </View>
        ) : null}
      </View>
    );
  }

  function getStatusColorCB(status) {
    if (status === "completed") return colors.success;
    if (status === "failed") return colors.error;
    return colors.warning;
  }

  function getStatusIconCB(status) {
    if (status === "completed") return "check-circle";
    if (status === "failed") return "cancel";
    return "warning";
  }

  function hasEntriesCB() {
    return props.entries && props.entries.length > 0;
  }

  function getHeadingTextCB() {
    if (!props.selectedDate) {
      return "📜 All Quests";
    }

    return "📜 Quests for " + props.selectedDate;
  }

  return (
    <View style={styles.card}>
      <Pressable
        role="button"
        onPress={props.showAllQuestsACB}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Show All Quests</Text>
      </Pressable>

      <Text style={styles.heading}>{getHeadingTextCB()}</Text>

      {hasEntriesCB() ? (
        <View>
          {props.entries.map(historyEntryMapCB)}
        </View>
      ) : (
        <Text style={styles.emptyText}>No quests completed.</Text>
      )}
    </View>
  );
}
