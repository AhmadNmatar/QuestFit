import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { colors } from "/src/theme/colors";
import { spacing, fontSize, fontWeight, font } from "/src/theme/metrics";
import { cardStyle, innerCardStyle, buttonStyle } from "/src/theme/components";

export function HistoryDetailsView(props) {
  // Maps one history entry into one card in the details section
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

  // Returns color based on quest status
  function getStatusColorCB(status) {
    if (status === "completed") return colors.success;
    if (status === "failed") return colors.error;
    return colors.warning;
  }

  // Returns icon name based on quest status
  function getStatusIconCB(status) {
    if (status === "completed") return "check-circle";
    if (status === "failed") return "cancel";
    return "warning";
  }

  // Checks whether there are entries to display
  function hasEntriesCB() {
    return props.entries && props.entries.length > 0;
  }

  // Builds the heading text depending on whether a date is selected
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

const styles = StyleSheet.create({
  card: {
    ...cardStyle,
  },

  heading: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    fontFamily: font.text,
    color: colors.accent,
    marginBottom: spacing.lg,
  },

  button: {
    ...buttonStyle,
    marginBottom: spacing.md,
  },

  buttonText: {
    color: colors.accent,
    fontWeight: fontWeight.medium,
    fontFamily: font.text,
  },

  emptyText: {
    color: colors.textSecondary,
    fontSize: fontSize.md,
    fontFamily: font.text,
  },

  entryCard: {
    ...innerCardStyle,
    marginBottom: spacing.md,
  },

  entryTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.medium,
    fontFamily: font.text,
    marginLeft: spacing.sm,
  },

  dateText: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    fontFamily: font.text,
    marginVertical: spacing.xs,
  },

  statusText: {
    marginLeft: spacing.sm,
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    fontFamily: font.text,
  },

  rewardText: {
    color: colors.accent,
    marginLeft: spacing.sm,
    fontSize: fontSize.sm,
    fontFamily: font.text,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: spacing.sm,
  },
});