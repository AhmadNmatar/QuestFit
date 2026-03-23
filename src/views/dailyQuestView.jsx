import { View, StyleSheet, Text } from "react-native"
import { CheckBox } from "react-native-web"
import { getCardStyle } from "./cardStyle"

export function DailyQuestView(props) {
    console.log(props.routine)

    return (
        <View style={ styles.container }>
            <Text style={ styles.title }>Daily Quest</Text>
            { props.routine.map(renderRoutineCB) }
        </View>
    );

    function renderRoutineCB(element) {
        return (
            <View key={ element.exercise } style={ styles.box }>
                <Text style={ styles.text }>{ element.exercise }</Text>
                <CheckBox value={ element.isChecked } onValueChange={ setCheckedACB } />
            </View>
        );
    }

    function setCheckedACB(elem) {
        props.setChecked(elem)
    }

    function exerciseKeyExtractorACB(item) {
        console.log("item")
    }
}

const styles = StyleSheet.create({
    container: {
        ...getCardStyle(),
        padding: 8,
        margin: 10,
        backgroundColor: "#f7e5ad",
    },
    box: {
        ...getCardStyle(),
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 10,
        margin: 10,
        backgroundColor: "#cfcb8e",
    },
    title: {
        fontFamily: "WinkyRough-Regular",
        fontSize: 20,
    },
    text: {
        fontFamily: "WinkyRough-Regular",
    },
})