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
        console.log(element)
        const exercise = element.item.title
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
        return item.toString();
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