import { View, TextInput, StyleSheet } from "react-native"
import { font } from "src/theme/metrics"
import { colors } from "src/theme/colors"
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
        if(elem) props.changeText(elem)
        else props.changeText("")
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
    borderColor: colors.accent,
    color: colors.textSecondary,
    fontFamily: font.text,
  },
})