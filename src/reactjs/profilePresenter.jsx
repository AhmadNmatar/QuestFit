import { observer } from "mobx-react-lite"
import { SignInUpView } from "../views/signInUpView";
import { ProfileView } from "../views/profileView";
import { logOut } from "../auth/auth.js";
import { Alert } from "react-native";

const ProfilePresenter = observer(
    function(props){
          const handleLogout = async () => {
        try {
            await logOut();
        } catch (error) {
            Alert.alert('Logout Error', error.message);
        }
    };


    return (
        <ProfileView user={props.model.user} onLogout={handleLogout} />
    );
    }
)

export {ProfilePresenter}
