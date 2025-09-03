import { ref } from "vue";
import { auth } from '../firebase/config';
import { signInWithEmailAndPassword } from "firebase/auth";

const error = ref("");

const signIn = async (email, password) => {
  try {
    const res = await signInWithEmailAndPassword(auth, email, password);

    if (!res) {
      throw new Error("Can't log in to account");
    }

    return res;
  } catch (err) {
    error.value = err.message;
  }
};

const useLogin = () => {
  return { error, signIn };
};

export default useLogin;
