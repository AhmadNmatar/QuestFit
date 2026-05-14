import React from 'react';
import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Text, StyleSheet, ScrollView, View } from 'react-native';
import { font } from "src/theme/metrics";
import DailyQuestView from '../views/dailyQuestView';
import CharacterView from '../views/characterView';
import { useTheme } from "../theme/ThemeContext";
import { getToastStyles } from '../theme/viewStyles';

const HomePresenter = observer(function HomePresenter(props) {
  const model = props.model;

  useEffect(function syncHealthEffect() {
    model.syncDailyActivityFromDeviceACB();

    const syncInterval = setInterval(function autoSyncActivityCB() {
      model.syncDailyActivityFromDeviceACB();
    }, 60000);

    return function cleanupSyncIntervalCB() {
      clearInterval(syncInterval);
    };
  }, [model]);

  useEffect(function completionToastEffect() {
    if (!model.completionToast) {
      return undefined;
    }

    const clearTimer = setTimeout(function clearCompletionToastTimerCB() {
      model.clearCompletionToastCB();
    }, 4000);

    return function cleanupCompletionToastTimerCB() {
      clearTimeout(clearTimer);
    };
  }, [model, model.completionToast?.id]);

  const { colors } = useTheme();
  const styles = getToastStyles(colors);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.page}>
        <CharacterView 
          character={model.character} 
          weather={model.weather?.weather}
          streak={model.currentStreakCB}
        />
        <DailyQuestView
          quests={model.dailyRoutine}
          onToggle={toggleQuestACB}
          onRemove={removeExerciseACB}
          activity={model.dailyActivityCB}
          healthData={model.healthData}
          activityGoal={model.activityGoal}
          onManualStepsChange={setManualStepsACB}
          onManualDistanceChange={setManualDistanceACB}
        />
      </ScrollView>
      {renderCompletionToast()}
    </View>
  );

  function getWeatherACB() {
    model.getTodayWeatherCB()
  }

  function renderCompletionToast() {
    if (!model.completionToast) {
      return null;
    }

    return (
      <View pointerEvents="none" style={styles.toastCard}>
        <Text style={styles.toastTitle}>{model.completionToast.title}</Text>
        <Text style={styles.toastQuest}>{model.completionToast.task}</Text>
        <Text style={styles.toastText}>{model.completionToast.message}</Text>
      </View>
    );
  }

  function toggleQuestACB(questId) {
    model.toggleQuest(questId);
  }

  function removeExerciseACB(questId) {
    model.removeExercise(questId);
  }

  function setManualStepsACB(stepsText) {
    model.setManualActivityCB({
      steps: stepsText,
      distanceKm: model.manualActivity.distanceKm,
    });
  }

  function setManualDistanceACB(distanceText) {
    model.setManualActivityCB({
      steps: model.manualActivity.steps,
      distanceKm: distanceText,
    });
  }
});

export default HomePresenter;
