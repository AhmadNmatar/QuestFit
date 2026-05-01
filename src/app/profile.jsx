import { ProfilePresenter } from "../reactjs/profilePresenter";
import { reactiveModel } from "../mobxReactiveModel";
import { auth } from "../firebaseConfig";


export default function Profile(){

    const currentUser = auth.currentUser;

   // console.log(auth);
    console.log(currentUser?.email);

    return (
        <ProfilePresenter model={reactiveModel} user={currentUser}/>
    )
}