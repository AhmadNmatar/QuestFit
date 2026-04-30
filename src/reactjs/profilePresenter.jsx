import { observer } from "mobx-react-lite"
import { SignInUpView } from "../views/signInUpView";
import { ProfileView } from "../views/profileView";
import { logOut } from "../auth/auth.js";
import { Alert } from "react-native";

export const ProfilePresenter = observer(
function(props) {

    const handleLogout = async () => {
        try {
            await logOut();
            // Listener will clear model.user
        } catch (error) {
            Alert.alert('Logout Error', error.message);
        }
    };

    function setUser(user){
        console.log(user.uid)
        props.model.setCurrentUser(user);
    }

    if (!props.model.user) {
        console.log("we are in this")
        return <SignInUpView setCurrentUser={setUser} />;
    }

    return (
        <ProfileView user={props.model.user} onLogout={handleLogout} />
    );
})
