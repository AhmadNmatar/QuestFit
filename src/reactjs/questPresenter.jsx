import { observer } from "mobx-react-lite"
import { useEffect } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native"
import DailyQuestView from "../views/dailyQuestView";
import { SearchFormView } from "src/views/searchFormView";
import { SearchResultsView } from "src/views/searchResultsView";
import { SuspenseView } from "src/views/suspenseView";
import { colors } from "src/theme/colors"
import { font, spacing } from "/src/theme/metrics";

export const Quest = observer(
function (props) {
    useEffect(function syncHealthEffect() {
        props.model.syncDailyActivityFromDeviceACB();

        const syncInterval = setInterval(function autoSyncActivityCB() {
            props.model.syncDailyActivityFromDeviceACB();
        }, 60000);

        return function cleanupSyncIntervalCB() {
            clearInterval(syncInterval);
        };
    }, [props.model]);

    useEffect(function completionToastEffect() {
        if (!props.model.completionToast) {
            return undefined;
        }

        const clearTimer = setTimeout(function clearCompletionToastTimerCB() {
            props.model.clearCompletionToastCB();
        }, 4000);

        return function cleanupCompletionToastTimerCB() {
            clearTimeout(clearTimer);
        };
    }, [props.model, props.model.completionToast?.id]);

    const ps = props.model.searchResultsPromiseState

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={ styles.page }>
                <DailyQuestView 
                    quests={ props.model.dailyQuests }
                    onToggle={ setCheckedACB }
                    activity={ props.model.dailyActivityCB }
                    healthData={ props.model.healthData }
                    activityGoal={ props.model.activityGoal }
                    onManualStepsChange={ setManualStepsACB }
                    onManualDistanceChange={ setManualDistanceACB }
                />
                <SearchFormView 
                    text={props.model.query}
                    changeText={ changeTextACB }
                    search={ searchACB }
                />
                {renderExercises()}
            </ScrollView>
            {renderCompletionToast()}
        </View>
    );

    function renderExercises() {
        if(!ps || ps.error || !ps.data) {
            return (
                <SuspenseView 
                    promise={ ps.promise }
                    error={ ps.error }
                />
            );
        }

        return (
            <SearchResultsView 
                searchResults={ ps.data }
                routine={ props.model.dailyQuests }
                addExercise={ addExerciseACB }
            />
        );
    }

    function renderCompletionToast() {
        if (!props.model.completionToast) {
            return null;
        }

        return (
            <View pointerEvents="none" style={styles.toastCard}>
                <Text style={styles.toastTitle}>{props.model.completionToast.title}</Text>
                <Text style={styles.toastQuest}>{props.model.completionToast.task}</Text>
                <Text style={styles.toastText}>{props.model.completionToast.message}</Text>
            </View>
        );
    }

    function addExerciseACB(element) {
        props.model.addExercises(element.item);
    }

    function setCheckedACB(element) {
        props.model.toggleQuest(element);
    }
    function setManualStepsACB(stepsText) {
        props.model.setManualActivityCB({
            steps: stepsText,
            distanceKm: props.model.manualActivity.distanceKm,
        });
    }

    function setManualDistanceACB(distanceText) {
        props.model.setManualActivityCB({
            steps: props.model.manualActivity.steps,
            distanceKm: distanceText,
        });
    }

    function changeTextACB(element) {
        props.model.setSearchQuery(element)
        console.log("change text to ", element)
    }

    function searchACB() {
        props.model.searchExercises(props.model.query)
        console.log("search")
    }
});

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    position: "relative",
  },
  page: {
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.background,
    minHeight: "100%",
  },
  toastCard: {
    position: "absolute",
    top: spacing.md,
    right: spacing.md,
    width: 320,
    maxWidth: "82%",
    backgroundColor: colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.accent,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  toastTitle: {
    fontFamily: font.title,
    color: colors.accent,
    fontSize: 16,
    marginBottom: 2,
  },
  toastQuest: {
    fontFamily: font.text,
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  toastText: {
    fontFamily: font.text,
    color: colors.textPrimary,
    fontSize: 12,
    lineHeight: 16,
  },
});
