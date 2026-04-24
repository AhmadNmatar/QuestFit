import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { font } from "src/theme/metrics";
import { useTheme } from "../theme/ThemeContext"
import { getCharacterStyles } from '../theme/viewStyles';

export default function CharacterView({ character }) {
  const xpPercent = Math.min(100, (character.xp / character.xpToNext) * 100);

  const { colors } = useTheme()
  const styles = getCharacterStyles(colors)

  return (
    <View>
      <Text style={styles.title}>Quest Fit</Text>
      <View style={styles.card}>
        <Text style={styles.name}>{character.name}</Text>
        <Text style={styles.level}>Level {character.level}</Text>
        <View style={styles.xpBarBg}>
          <View style={[styles.xpBarFill, { width: `${xpPercent}%` }]} />
        </View>
        <Text style={styles.xpText}>{character.xp} / {character.xpToNext} XP</Text>
      </View>
    </View>
  );
}
