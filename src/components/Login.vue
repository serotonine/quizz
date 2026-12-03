<script setup lang="ts">
import { firebaseAuth } from '../plugins/firebase'; // Import the 'auth' instance, renamed 'firebaseAuth'
import { GithubAuthProvider, signInWithPopup } from 'firebase/auth';

const githubProvider = new GithubAuthProvider();
const handleGithubLogin = async () => {
  try {
    const result = await signInWithPopup(firebaseAuth, githubProvider);
    const user = result.user;
    console.log('User logged in with GitHub:', user.displayName, user.email);
  } catch (error: any) {
    console.error('GitHub login error:', error.message);
  }
};
</script>


<template>
  <p>This is the login page</p>
  <button @click="handleGithubLogin">Login with GitHub</button>
</template>
