import { HistoryPresenter } from "/src/reactjs/historyPresenter";
import { model } from "/src/fitnessModel";

// TODO pass reactive model down to presenters
export default function HistoryPage() {
  return <HistoryPresenter model={model} />;
}