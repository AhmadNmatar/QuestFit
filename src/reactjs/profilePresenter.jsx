import { observer } from "mobx-react-lite"
import { SignInUpView } from "../views/signInUpView";
import { ProfileView } from "../views/profileView";
import { logOut } from "../auth/auth.js";
import { Alert } from "react-native";
import { observer } from 'mobx-react-lite';

const ProfilePresenter = observer(
    function(props){
          const handleLogout = async () => {
        try {
            console.log("logging out")
            await logOut();
            // Listener will clear model.user
        } catch (error) {
            Alert.alert('Logout Error', error.message);
        }
    };

   // function setUser(user){
    //    props.model.setCurrentUser(user); setCurrentUser={setUser}
    //}

    if (!props.model.user) {
        return <SignInUpView  />;
    }

    return (
        <ProfileView user={props.model.user} onLogout={handleLogout} />
    );
    }
)

export {ProfilePresenter}
