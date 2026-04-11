import { HistoryPresenter } from "/src/reactjs/historyPresenter";
import { reactiveModel } from "/src/mobxReactiveModel";

export default function HistoryPage() {
  return <HistoryPresenter model={reactiveModel} />;
}
