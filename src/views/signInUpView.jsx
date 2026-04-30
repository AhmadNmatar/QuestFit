import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { signInWithEmail, signUpWithEmail, logOut } from '../auth/auth';
import { useTheme } from "../theme/ThemeContext"
import { getSignInUpStyles } from '../theme/viewStyles';

export function SignInUpView(props) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState(false);
  const [error, setError] = useState(null);
  const [passwordError, setPasswordError] = useState('');

  const { colors } = useTheme()           
  const styles = getSignInUpStyles(colors)

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (text.length > 0 && text.length < 8) {
      setPasswordError(`Password must be at least 8 characters (${text.length}/8)`);
    } else {
      setPasswordError('');
    }
  };

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill email and password');
      setErrorStatus(true);
      setError('Please fill email and password')
      return;
    }



    setLoading(true);

    try {
      let result;

      if (isSignUp) {
        result = await signUpWithEmail(email, password);
      } else {
        result = await signInWithEmail(email, password);
      }

      props.setCurrentUser(result.user);
      
      router.replace('/');
    } catch (error) {
      Alert.alert('Auth Error', error.message);
      setErrorStatus(true);
      setError('invalid credintail, check email/password')
    } finally {
      setLoading(false);
      setErrorStatus(false);
    }
  };


  return (
    

    <View style={styles.container}>
      {
        error ?       <View>
        <Text style={styles.errorText}>{error}</Text>
      </View> : null
      }
      <Text style={styles.title}>QuestFit</Text>
      <Text style={styles.subtitle}>{isSignUp ? 'Sign Up' : 'Sign In'}</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={handlePasswordChange}
        secureTextEntry
      />
      {passwordError ? <Text style={styles.passwordErrorText}>{passwordError}</Text> : null}
      
      <TouchableOpacity 
        style={[styles.button, (loading || password.length < 8 || !email) && styles.buttonDisabled]} 
        onPress={handleAuth} 
        disabled={loading || password.length < 8 || !email}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>{isSignUp ? 'Sign Up' : 'Sign In'}</Text>
        )}
      </TouchableOpacity>
      
      <TouchableOpacity onPress={() => setIsSignUp(!isSignUp)}>
        <Text style={styles.toggleText}>
          {isSignUp ? 'Already have account? Sign In' : 'Need account? Sign Up'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
