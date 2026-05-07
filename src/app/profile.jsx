import { ProfilePresenter } from "../reactjs/profilePresenter";
import { reactiveModel } from "../mobxReactiveModel";
import { auth } from "../firebaseConfig";

export default function Profile() {
  const currentUser = auth.currentUser;

    return (
        <ProfilePresenter model={reactiveModel}/>
    )
}
