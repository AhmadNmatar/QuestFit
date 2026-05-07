import { useState } from "react"
import { View, TextInput, StyleSheet, Pressable, Modal, Text } from "react-native"
import { font } from "src/theme/metrics"
import { colors } from "src/theme/colors"
import { useTheme } from "../theme/ThemeContext"
import { getSearchFormStyles } from '../theme/viewStyles';

export function SearchFormView(props) {
    const [ showCreateExerciseMenu, setShowCreateExerciseMenu ] = useState(false)
    const [ exerciseName, setExerciseName ] = useState("")
    const { colors } = useTheme()           
    const styles = getSearchFormStyles(colors)

    return (
        <View style={ styles.container }>
            <View>
                <Pressable style={ styles.buttonShape } onPress={ () => setShowCreateExerciseMenu(true) }>
                    <Text style={ styles.buttonText }>Manual Exercise</Text>
                </Pressable>
                <Modal
                    visible={ showCreateExerciseMenu }
                    animationType="slide"
                    transparent
                    onRequestClose={ () => setShowCreateExerciseMenu(false) }
                >
                    <View style={ styles.modalOverlay }>
                        <View style={ styles.modalCard }>
                            <View style={ styles.modalHeader }>
                                <Text style={ styles.modalTitle }>Create New Habit</Text>
                                <Pressable style={ styles.closeButton } onPress={ () => setShowCreateExerciseMenu(false) }>
                                    <Text style={ styles.closeButtonText }>X</Text>
                                </Pressable>
                            </View>
                            {}
                            <View style={ styles.modalBody }>
                                <Pressable style={ styles.buttonShape } onPress={ addRunningACB }>
                                    <Text style={ styles.buttonText }>Running</Text>
                                </Pressable>
                            </View>
                            <View>
                                <Text style={ styles.modalDescription }>Exercise Name:</Text>
                                <TextInput 
                                    style={ styles.input }
                                    onChangeText={ setExerciseName }
                                    value={ exerciseName }
                                />
                                <Pressable style={ styles.buttonShape } onPress={ () => addExerciseACB(exerciseName) }>
                                    <Text style={ styles.buttonText }>Save Exercise</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </Modal>
            </View>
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

    function addExerciseACB(name) {
        if(name === "") { 
            alert("Need to write an exercise")
            return
        }
        const exercise = {item: {name: name}}
        const exerciseInRoutine = (props.routine.find(inRoutineSearchCB)? true : false);
        if(exerciseInRoutine) { 
            alert("already in routine")
            return 
        } else {
            props.addExercise(exercise)
        }
        setExerciseName("")
        setShowCreateExerciseMenu(false)

        function inRoutineSearchCB(exercise) {
            const isRun = name.toLowerCase().includes("run");
            return exercise.id === name || (isRun && exercise.id === "run");
        }
    }

    function addRunningACB() {
        addExerciseACB("run")
    }

    function changeTextACB(elem) {
        if(elem) props.changeText(elem)
        else props.changeText("")
    }

    function searchACB() {
        props.search()
    }
}
