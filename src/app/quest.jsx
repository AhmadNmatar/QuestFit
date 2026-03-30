import { Quest } from "../reactjs/questPresenter.jsx"
import { model } from "../fitnessModel";
  
export default function QuestPage() {
    return <Quest model={ model } />;
}