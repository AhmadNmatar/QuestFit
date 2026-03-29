import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { font } from "src/theme/metrics.js";

export default function DailyQuestView({ quests, onToggle }) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Daily Quest</Text>
      {quests.map(function questMapCB(quest) {
        return (
          <TouchableOpacity
            key={quest.id}
            style={styles.questRow}
            onPress={function toggleQuestACB() {
              onToggle(quest.id);
            }}
          >
            <View style={[styles.checkbox, quest.isChecked && styles.checked]} />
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
    fontFamily: font.family,
    color: '#e0c97f',
    marginBottom: 12,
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
  },
  questText: {
    fontSize: 16,
    color: '#ccc',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: '#666',
  },
});