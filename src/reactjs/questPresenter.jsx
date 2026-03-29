import { observer } from "mobx-react-lite"
import { useEffect } from "react";
import DailyQuestView from "../views/dailyQuestView";
import { SearchFormView } from "src/views/searchFormView";
import { SearchResultsView } from "src/views/searchResultsView";
import { SuspenseView } from "src/views/suspenseView";

export const Quest = observer(
function (props) {
    useEffect(function syncHealthEffect() {
        props.model.syncDailyActivityFromDeviceACB();
    }, [props.model]);

    const ps = {
        data: ["dummy data 1", "dummy data 2", "dummy data 3"],
        promise: "empty",
        error: null,
    }

    return (
        <>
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
                changeText={ changeTextACB }
                search={ searchACB }
            />
            {renderExercises()}
        </>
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
        console.log("changed text to ", element)
    }

    function searchACB() {
        console.log("search")
    }
});