import HomePresenter from '../reactjs/homePresenter';
import { reactiveModel } from '../mobxReactiveModel';

export default function HomeScreen() {
  return <HomePresenter model={reactiveModel} />;
}
