import { Quest } from "../reactjs/questPresenter.jsx"
import { ScrollView } from "react-native";
import fitnessModel from "../fitnessModel";
  
export default function QuestPage() {
    return (
        <ScrollView style={{ backgroundColor: "#fff4ce" }}>
            <Quest model={ fitnessModel } />
        </ScrollView>
    );
}