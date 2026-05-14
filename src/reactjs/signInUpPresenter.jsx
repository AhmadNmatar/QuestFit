import React from 'react';
import { useRouter } from 'expo-router';
import { signInWithEmail, signUpWithEmail } from '../auth/auth';
import { SignInUpView } from '../views/signInUpView';

export function SignInUpPresenter() {
  const router = useRouter();

  return (
    <SignInUpView
      onSignIn={handleSignInACB}
      onSignUp={handleSignUpACB}
    />
  );

  async function handleSignInACB(email, password) {
    await signInWithEmail(email, password);
    router.replace('/');
  }

  async function handleSignUpACB(email, password) {
    await signUpWithEmail(email, password);
    router.replace('/');
  }
}
