import { View, TextInput, StyleSheet } from "react-native"
import { font } from "src/theme/metrics.js"
import { getCardStyle } from "./cardStyle";

export function SearchFormView(props) {
    return (
        <View>
            <View>
                <TextInput 
                    style={ styles.input }
                    onChangeText={ changeTextACB }
                    onSubmitEditing={ searchACB }
                    value={ props.text }
                />
            </View>
        </View>
    );

    function changeTextACB(elem) {
        props.changeText(elem)
    }

    function searchACB() {
        props.search()
    }
}

const styles = StyleSheet.create({
  input: {
    ...getCardStyle(),
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    fontFamily: font.family,
  },
})