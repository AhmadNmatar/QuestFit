import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export function HistoryDetailsView(props) {
  function historyEntryMapCB(entry) {
    const statusColor = getStatusColorCB(entry.status);
    const statusIcon = getStatusIconCB(entry.status);

    return (
      <View key={entry.id} style={styles.entryCard}>
        <Text style={styles.entryTitle}>
          {statusIcon} {entry.title}
        </Text>

        <Text style={styles.dateText}>{entry.date}</Text>

        <Text style={[styles.statusText, { color: statusColor }]}>
          Status: {entry.status}
        </Text>

        {entry.rewardText ? (
          <Text style={styles.rewardText}>
            🎁 {entry.rewardText}
          </Text>
        ) : null}
      </View>
    );
  }

  function getStatusColorCB(status) {
    if (status === "completed") return "#16a34a";
    if (status === "failed") return "#dc2626";
    return "#f59e0b";
  }

  function getStatusIconCB(status) {
    if (status === "completed") return "✅";
    if (status === "failed") return "❌";
    return "⚠️";
  }

  function hasEntriesCB() {
    return props.entries && props.entries.length > 0;
  }

  function getHeadingTextCB() {
    if (!props.selectedDate) {
      return "📜 All quest history";
    }
    return "📜 Quest history for " + props.selectedDate;
  }

  return (
    <View style={styles.card}>
      {/* All quests button FIRST */}
      <Pressable
        role="button"
        onPress={props.showAllQuestsACB}
        style={styles.button}
      >
        <Text style={styles.buttonText}>All Quests</Text>
      </Pressable>

      {/* Heading AFTER button */}
      <Text style={styles.heading}>
        {getHeadingTextCB()}
      </Text>

      {hasEntriesCB() ? (
        <View>
          {props.entries.map(historyEntryMapCB)}
        </View>
      ) : (
        <Text style={styles.emptyText}>
          No quests logged.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  button: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    fontWeight: "600",
  },
  emptyText: {
    fontSize: 15,
    opacity: 0.7,
  },
  entryCard: {
    borderWidth: 1,
    borderColor: "#e4e4e4",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fafafa",
  },
  entryTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
  },
  dateText: {
    fontSize: 13,
    opacity: 0.7,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 14,
    marginBottom: 4,
  },
  rewardText: {
    fontSize: 14,
    marginTop: 4,
  },
});