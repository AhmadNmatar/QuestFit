import { observer } from "mobx-react-lite"
import { useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native"
import DailyQuestView from "../views/dailyQuestView";
import { SearchFormView } from "src/views/searchFormView";
import { SearchResultsView } from "src/views/searchResultsView";
import { SuspenseView } from "src/views/suspenseView";
import { colors } from "src/theme/colors"
import { spacing } from "/src/theme/metrics";

export const Quest = observer(
function (props) {
    useEffect(function syncHealthEffect() {
        props.model.syncDailyActivityFromDeviceACB();
    }, [props.model]);

    const ps = {
        data: props.model.searchResults,
        promise: "empty",
        error: null,
    }

    return (
        <ScrollView style={ styles.screen } contentContainerStyle={ styles.page }>
            <DailyQuestView 
                quests={ props.model.dailyQuests }
                onToggle={ setCheckedACB }
                activity={ props.model.dailyActivityCB }
                healthData={ props.model.healthData }
                activityGoal={ props.model.activityGoal }
                onRefreshActivity={ refreshActivityACB }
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
                addExercise={ addExerciseACB }
            />
        );
    }

    function addExerciseACB(element) {
        console.log("add exercise ", element)
    }

    function setCheckedACB(element) {
        props.model.toggleQuest(element);
    }

    function refreshActivityACB() {
        props.model.syncDailyActivityFromDeviceACB();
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
    backgroundColor: colors.background,
  },
  page: {
    padding: spacing.md,
    gap: spacing.md,
    backgroundColor: colors.background,
    minHeight: "100%",
  },
});