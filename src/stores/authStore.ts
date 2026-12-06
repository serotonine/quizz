import { defineStore } from "pinia";
import { ref } from "vue";
import { signInWithPopup, signOut, onAuthStateChanged, type User as FirebaseUser} from "firebase/auth";
import { getDoc, setDoc, doc } from "firebase/firestore";
import { firebaseAuth, githubProvider, firestore } from "@/config/firebase";
import type { User as AppUser } from "@/composables/interfaces";

export const useAuthStore = defineStore("auth", () => {
  // states
  const user = ref<AppUser | null>(null);

  /*
   *  Check if firebase user is stocked in IndexedDB
   *  onAuthStateChanged is asynchrone — you must wrap it in a promise.
   *  See src/router.ts => 'login' route
   *  See githubLogin.
   **/
  const authReady = new Promise<void>((resolve) => {
    onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
    if(!firebaseUser){
      user.value = null;
    }
    else {
      const { providerData: [userData] } = firebaseUser;
      console.log("profile",  userData);
      user.value = await getFirestoreUser( userData.uid);
    }
    resolve();
  })
});
  
  // Actions.
/*   const getuserData = (data:FirebaseUser) => { 
    return { user: { providerData: [userData] }} = data;
  } */
  //// Login.
  const githubLogin = async () => {
      try {
        const result = await signInWithPopup(firebaseAuth, githubProvider);
        const { user: { providerData: [userData] }} = result;
        const uid = userData.uid;
        const currentUser:AppUser = {
          name: userData.displayName!,
          email: userData.email!,
          photoURL: userData.photoURL!,
          scores:[],
          quizzes:[],
        }
        const isUser = await getFirestoreUser(uid);
        if (isUser) {
          user.value = isUser;
          // Update user in case the name or the mail have changed.
          await setDoc(doc(firestore,'users',uid), currentUser, {merge:true})
        } else {
          // Create user in Firestone collection.
          currentUser.role = 'AUTHENTICATED';
          await setDoc(doc(firestore,'users',uid), currentUser);
          user.value = currentUser;
        }
      
        // Here we check if the auth user is already in the firestore collection user.
      } catch (error: any) {
        console.error("GitHub login error:", error.message);
      }
  };
  //// Logout.
  const githubLogout = async () => {
    try {
      await signOut(firebaseAuth);
      user.value = null;
    } catch (error: any) {
      console.error("GitHub logout error:", error.message);
    }
  };
  /// Firestore users.
  const getFirestoreUser = async (uid: string): Promise<AppUser | null> => {
    const userRef = doc(firestore, "users", uid);
    try {
      const result = await getDoc(userRef);
      return result.exists() ? (result.data() as AppUser) : null;
    } catch (error: any) {
      console.error("isUserInFirestore  error:", error.message);
      return null;
    }
  };

  return { authReady, githubLogin, githubLogout, user };
});
