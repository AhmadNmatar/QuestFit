import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTheme } from "../theme/ThemeContext"
import { getProfileStyles } from '../theme/viewStyles';

export function ProfileView(props) {

    const { colors } = useTheme()           
    const styles = getProfileStyles(colors)

    const handleLogoutPress = () => {
        Alert.alert(
            'Logout',
            'Are you sure?',
            [{ text: 'Cancel' }, { text: 'Logout', onPress: props.onLogout() }]
        );

        
    };

    return (
        <View style={styles.container}>
            <Text style={styles.welcome}>Welcome {props.user.email}</Text>
            <TouchableOpacity style={styles.logoutButton} onPress={handleLogoutPress}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}
