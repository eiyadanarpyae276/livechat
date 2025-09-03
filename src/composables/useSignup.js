import { ref } from "vue";
import { auth } from '../firebase/config';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

let error = ref("");
let createAccount = async(email,password,displayName)=>{
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);

    if (!res) {
      throw new Error("Could not create new user");
    }

    await updateProfile(res.user, {
      displayName: displayName
    });

    return res;
        
  } catch (err) {
    error.value = err.message;
  }
}


let useSignup = ()=>{
  return { error,createAccount };
}

export default useSignup;