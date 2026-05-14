import { ProfilePresenter } from "../reactjs/profilePresenter";
import { reactiveModel } from "../mobxReactiveModel";

export default function Profile() {

    return (
        <ProfilePresenter model={reactiveModel}/>
    )
}
