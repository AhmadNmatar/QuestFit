import { View, TextInput, StyleSheet } from "react-native"
import { font } from "src/theme/metrics"
import { colors } from "src/theme/colors"
import { getCardStyle } from "./cardStyle";
import { useTheme } from "../theme/ThemeContext"
import { getSearchFormStyles } from '../theme/viewStyles';

export function SearchFormView(props) {

    const { colors } = useTheme()           
    const styles = getSearchFormStyles(colors)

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
