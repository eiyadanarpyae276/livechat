import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/config";
import { ref,onBeforeUnmount } from "vue";

let user = ref(auth.currentUser);

// Subscribe to auth state
const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
  user.value = firebaseUser;
});

// Unsubscribe when component is destroyed
onBeforeUnmount(() => {
  unsubscribe();
});

let getUser=()=>{
  return {user};
}

export default getUser;