import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { font } from "src/theme/metrics";

export default function CharacterView({ character }) {
  const xpPercent = Math.min(100, (character.xp / character.xpToNext) * 100);

  return (
    <View style={styles.card}>
      <Text style={styles.name}>{character.name}</Text>
      <Text style={styles.level}>Level {character.level}</Text>
      <View style={styles.xpBarBg}>
        <View style={[styles.xpBarFill, { width: `${xpPercent}%` }]} />
      </View>
      <Text style={styles.xpText}>{character.xp} / {character.xpToNext} XP</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#16213e', borderRadius: 12, padding: 16, marginBottom: 20, alignItems: 'center' },
  name: { fontSize: 24, fontWeight: 'bold', fontFamily: font.text, color: '#fff' },
  level: { fontSize: 16, fontFamily: font.text, color: '#e0c97f', marginBottom: 10 },
  xpBarBg: { width: '100%', height: 10, backgroundColor: '#333', borderRadius: 5, overflow: 'hidden' },
  xpBarFill: { height: '100%', backgroundColor: '#e0c97f', borderRadius: 5 },
  xpText: { fontFamily: font.text, color: '#aaa', marginTop: 6, fontSize: 13 },
});
