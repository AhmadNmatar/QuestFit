import { SignInUpView } from "../views/signInUpView";
import { ProfileView } from "../views/profileView";
import { logOut } from "../auth/auth.js";
import { Alert } from "react-native";

export function ProfilePresenter(props) {

    const handleLogout = async () => {
        try {
            await logOut();
            // Listener will clear model.user
        } catch (error) {
            Alert.alert('Logout Error', error.message);
        }
    };

    function setUser(user){
        props.model.setCurrentUser(user);
    }

    if (!props.model.user) {
        return <SignInUpView setCurrentUser={setUser} />;
    }

    return (
            <ProfileView user={props.model.user} onLogout={handleLogout} />
    );
}
