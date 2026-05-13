import React from 'react';
import { View, Text, StyleSheet, Pressable, FlatList } from 'react-native';
import { font } from "src/theme/metrics";
import { useTheme } from "../theme/ThemeContext"
import { getCharacterStyles } from '../theme/viewStyles';

export default function CharacterView(props) {
  const xpPercent = Math.min(100, (props.character.xp / props.character.xpToNext) * 100);

  const { colors } = useTheme()
  const styles = getCharacterStyles(colors)

  return (
    <View>
      <Text style={ styles.title } >Quest Fit</Text>
      <View style={ styles.card } >
        <Text style={ styles.name } >{ props.character.name }</Text>
        <Text style={ styles.level } >Level { props.character.level }</Text>
        <View style={ styles.xpBarBg } >
          <View style={ [styles.xpBarFill, { width: `${xpPercent}%` }] } />
        </View>
        <Text style={ styles.xpText } >{ props.character.xp } / { props.character.xpToNext } XP</Text>
      </View>
      <View style={ styles.card } >
        <Text style={ styles.text } >Weather:</Text>
        <FlatList 
          renderItem={ renderWeatherACB }
          data={ props.weather }
          keyExtractor={ weatherKeyACB }
          scrollEnabled={ false }
        />
      </View>
    </View>
  );

  function renderWeatherACB(element) {
    return <Text style={ styles.text }>{ element.item }</Text>
  }
  function weatherKeyACB(element) {
    return element
  }
}
