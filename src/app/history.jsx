import { HistoryPresenter } from "/src/reactjs/historyPresenter";
import { reactiveModel } from "../mobxReactiveModel";

// TODO pass reactive model down to presenters
export default function HistoryPage() {
  return <HistoryPresenter model={reactiveModel} />;
}