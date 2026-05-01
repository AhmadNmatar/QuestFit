import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { font } from "src/theme/metrics";
import { useTheme } from "../theme/ThemeContext"
import { getDailyQuestStyles } from '../theme/viewStyles';

export default function DailyQuestView({
  quests,
  onToggle,
  onRemove,
  activity,
  healthData,
  activityGoal,
  onManualStepsChange,
  onManualDistanceChange,
}) {
  const hasProviderData = Boolean(activity?.available);

  const { colors } = useTheme()
  const styles = getDailyQuestStyles(colors)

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
          <View key={quest.id} style={styles.questRow}>
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center", flex: 1 }}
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

            <TouchableOpacity
              onPress={function removeQuestACB() {
                onRemove(quest.id);
              }}
            >
              <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
}
