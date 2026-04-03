

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export function ProfileView(props) {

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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#e6e7a9',
    },
    welcome: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#384436',
        marginBottom: 40,
    },
    logoutButton: {
        backgroundColor: '#ff4444',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    logoutText: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
});
