import { Quest } from "src/reactjs/questPresenter.jsx"
import { ScrollView } from "react-native";
import { model } from "src/fitnessModel"
  
// TODO pass reactive model down to presenters
export default function QuestPage() {
    return (
        <ScrollView style={ {backgroundColor: "#fff4ce"} }>
            <Quest model={ model } />
        </ScrollView>
    );
}
