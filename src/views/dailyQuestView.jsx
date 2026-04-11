import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { font } from "src/theme/metrics";

export default function DailyQuestView({
  quests,
  onToggle,
  activity,
  healthData,
  activityGoal,
  onManualStepsChange,
  onManualDistanceChange,
}) {
  const hasProviderData = Boolean(activity?.available);

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Daily Quest</Text>
      <View style={styles.activityRow}>
        <Text style={styles.activityText}>
          Steps: {Math.floor(activity?.steps || 0)} / {activityGoal?.steps || 5000}
        </Text>
        <Text style={styles.syncStatusText}>
          {healthData?.syncing ? "Syncing..." : "Auto sync"}
        </Text>
      </View>
      <Text style={styles.activityText}>
        Distance: {(Number(activity?.distanceKm || 0)).toFixed(2)} km
      </Text>
      <Text style={styles.sourceText}>Source: {activity?.source || "manual"}</Text>

      {!hasProviderData && (
        <View style={styles.manualSection}>
          <Text style={styles.manualTitle}>Manual tracking (fallback)</Text>
          <TextInput
            style={styles.input}
            placeholder="Steps"
            placeholderTextColor="#8f98a3"
            keyboardType="numeric"
            onChangeText={onManualStepsChange}
          />
          <TextInput
            style={styles.input}
            placeholder="Distance (km)"
            placeholderTextColor="#8f98a3"
            keyboardType="decimal-pad"
            onChangeText={onManualDistanceChange}
          />
        </View>
      )}

      {quests.map(function questMapCB(quest) {
        return (
          <TouchableOpacity
            key={quest.id}
            style={styles.questRow}
            onPress={function toggleQuestACB() {
              onToggle(quest.id);
            }}
          >
            <View style={[styles.checkbox, quest.isChecked && styles.checked]}>
              {quest.isChecked ? <View style={styles.checkmark} /> : null}
            </View>
            <Text style={[styles.questText, quest.isChecked && styles.doneText]}>
              {quest.task}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: font.text,
    color: '#e0c97f',
    marginBottom: 12,
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  activityText: {
    fontFamily: font.text,
    color: '#d9d9d9',
    marginBottom: 4,
  },
  sourceText: {
    fontFamily: font.text,
    color: '#b5b5b5',
    marginBottom: 10,
    fontSize: 12,
  },
  syncStatusText: {
    fontFamily: font.text,
    color: '#e0c97f',
    fontWeight: 'bold',
  },
  manualSection: {
    marginBottom: 10,
  },
  manualTitle: {
    fontFamily: font.text,
    color: '#e0c97f',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0c97f',
    borderRadius: 8,
    fontFamily: font.text,
    color: '#f0f0f0',
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginBottom: 8,
  },
  questRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#e0c97f',
    borderRadius: 4,
    marginRight: 12,
  },
  checked: {
    backgroundColor: '#e0c97f',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    width: 8,
    height: 8,
    borderRadius: 2,
    backgroundColor: '#16213e',
  },
  questText: {
    fontSize: 16,
    fontFamily: font.text,
    color: '#ccc',
  },
  doneText: {
    textDecorationLine: 'line-through',
    fontFamily: font.text,
    color: '#666',
  },
});
