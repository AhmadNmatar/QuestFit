import { View, FlatList, StyleSheet, Text, Pressable } from "react-native"
import { font } from "src/theme/metrics.js"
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
        const exercise = "Exercise"
        return (            
            <View style={ styles.box }>
                <Text style={ styles.text }>{ exercise }</Text>
                <Pressable role="button" style={ styles.button } onPress={ addExerciseACB }>
                    <Text style={ styles.text }>Add</Text>
                </Pressable>
            </View>
        );

        function addExerciseACB() {
            props.addExercise(element)
        }
    }

    function resultsKeyExtractorACB(item) {
        console.log("item id ",item)
        return item.toString();
    }
}

const styles = StyleSheet.create({
    container: {
        ...getCardStyle(),
        padding: 8,
        margin: 10,
        backgroundColor: "#336945",
    },
    box: {
        ...getCardStyle(),
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 10,
        margin: 10,
        backgroundColor: "#4b6b3f",
    },
    title: {
        fontFamily: font.family,
        fontSize: 20,
    },
    text: {
        fontFamily: font.family,
    },
    button: {
        padding: 10,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "right",
        backgroundColor: "#5e6e5f",
    },
})