import React from 'react';
import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Text, StyleSheet, ScrollView, View } from 'react-native';
import { font } from  "src/theme/metrics"
import DailyQuestView from '../views/dailyQuestView';
import CharacterView from '../views/characterView';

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

  return (
    <View style={styles.screen}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.title}>Quest Fit</Text>
        <CharacterView character={model.character} />
        <DailyQuestView
          quests={model.dailyQuests}
          onToggle={toggleQuestACB}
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

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    position: 'relative',
  },
  container: { flex: 1, backgroundColor: '#1a1a2e' },
  content: {
    padding: 20,
  },
  title: { fontSize: 32, fontWeight: 'bold', fontFamily: font.title, color: '#e0c97f', textAlign: 'center', marginTop: 50, marginBottom: 20 },
  toastCard: {
    position: 'absolute',
    top: 88,
    right: 20,
    width: 320,
    maxWidth: '82%',
    backgroundColor: 'rgba(34, 48, 85, 0.96)',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0c97f',
    paddingVertical: 10,
    paddingHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  toastTitle: {
    fontFamily: font.title,
    color: '#e0c97f',
    fontSize: 16,
    marginBottom: 2,
  },
  toastQuest: {
    fontFamily: font.text,
    color: '#fff',
    fontSize: 14,
    marginBottom: 4,
    fontWeight: '600',
  },
  toastText: {
    fontFamily: font.text,
    color: '#d9d9d9',
    fontSize: 12,
    lineHeight: 16,
  },
});

export default HomePresenter;
