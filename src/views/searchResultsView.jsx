import { View, FlatList, StyleSheet, Text, Pressable } from "react-native"
import { font } from "src/theme/metrics"
import { colors } from "src/theme/colors"
import { buttonStyle } from "src/theme/components"
import { getCardStyle } from "./cardStyle"

export function SearchResultsView(props) {
    return (
        <View style={ styles.container }>
            <Text style={ styles.title }>Exercises</Text>
            <FlatList 
                renderItem={ renderExercisesACB }
                data={ props.searchResults }
                keyExtractor={ resultsKeyExtractorACB }
                scrollEnabled={ false }
            />
        </View>
    );

    function renderExercisesACB(element) {
        const exerciseName = element.item.name
        const exerciseInRoutine = (props.routine.find(inRoutineSearchCB)? true : false);
        return (            
            <View style={ styles.box }>
                <Text style={ styles.text }>{ exerciseName }</Text>
                <Pressable role="button" style={ styles.button } onPress={ addExerciseACB } disabled={exerciseInRoutine}>
                    <Text style={ styles.text }>{exerciseInRoutine? "Added" : "Add"}</Text>
                </Pressable>
            </View>
        );

        function addExerciseACB() {
            (exerciseInRoutine)? console.log("already in routine") : props.addExercise(element)
        }
        
        function inRoutineSearchCB(exercise) {
            return exercise.id === exerciseName;
        }       
    }

    function resultsKeyExtractorACB(item) {
        return item.name;
    }
}

const styles = StyleSheet.create({
    container: {
        ...getCardStyle(),
        padding: 8,
        margin: 10,
        backgroundColor: colors.card,
    },
    box: {
        ...getCardStyle(),
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 10,
        margin: 10,
        borderColor: colors.accent,
        backgroundColor: colors.cardInner,
    },
    title: {
        color: colors.textPrimary,
        fontFamily: font.text,
        fontSize: 20,
    },
    text: {
        color: colors.textSecondary,
        fontFamily: font.text,
    },
    button: {
        ...buttonStyle,
        padding: 10,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "right",
    },
})