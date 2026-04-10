import { Quest } from "../reactjs/questPresenter.jsx"
import { reactiveModel } from "../mobxReactiveModel";
  
export default function QuestPage() {
    return <Quest model={ reactiveModel } />;
}
