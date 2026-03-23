import { observer } from "mobx-react-lite"
import { DailyQuestView } from "../views/dailyQuestView";
import { SearchFormView } from "src/views/searchFormView";
import { SearchResultsView } from "src/views/searchResultsView";
import { SuspenseView } from "src/views/suspenseView";

export const Quest = observer(
function (props) {
    const ps = {
        data: ["dummy data 1", "dummy data 2", "dummy data 3"],
        promise: "empty",
        error: null,
    }

    return (
        <>
            <DailyQuestView 
                routine={ props.model.routine }
                setChecked={ setCheckedACB }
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
        console.log("change checkbox")
    }

    function changeTextACB(element) {
        console.log("changed text to ", element)
    }

    function searchACB() {
        console.log("search")
    }
});