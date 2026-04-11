import React from 'react';
import { observer } from 'mobx-react-lite';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { font } from  "src/theme/metrics"
import fitnessModel from '../fitnessModel';
import DailyQuestView from '../views/dailyQuestView';
import CharacterView from '../views/characterView';

const HomePresenter = observer(

  function(props){

      return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Quest Fit</Text>
      <CharacterView character={props.model.character} />
      <DailyQuestView
        quests={props.model.dailyQuests}
        onToggle={(id) => props.model.toggleQuest(id)}
      />
    </ScrollView>
  );

  }
 ); 


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e', padding: 20 },
  title: { fontSize: 32, fontWeight: 'bold', fontFamily: font.title, color: '#e0c97f', textAlign: 'center', marginTop: 50, marginBottom: 20 },
});

export default HomePresenter;