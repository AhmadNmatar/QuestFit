import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { signInWithEmail, signUpWithEmail, logOut } from '../auth/auth';

export function SignInUpView(props) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false)

const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill email and password');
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
      
      console.log(result.user)
      router.replace('/');
    } catch (error) {
      Alert.alert('Auth Error', error.message);
      setError(true)
    } finally {
      setLoading(false);
    }
  };


  return (
    <View style={styles.container}>
       {error ? <Text style={styles.errorText}>Incorrect email or password, try again!</Text> : <></>}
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
        onChangeText={setPassword}
        secureTextEntry
      />
      
      <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#08152E',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    fontFamily: 'WinkyRough-Regular',
  },
  subtitle: {
    fontSize: 20,
    color: 'white',
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cec7a2',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    width: '80%',
    marginBottom: 15,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: '#4285f4',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 8,
    minWidth: 250,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  toggleText: {
    color: 'white',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
  errorText:{
    color : 'red',
    fontSize: 14,
    marginBottom: 10,
  }
});

