import { ProfilePresenter } from "../reactjs/profilePresenter";
import { reactiveModel } from "../mobxReactiveModel";
import { auth } from "../firebaseConfig";

export default function Profile() {

    return (
        <ProfilePresenter model={reactiveModel}/>
    )
}
