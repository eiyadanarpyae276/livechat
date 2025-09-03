<template>
  <h2>Login to my chatroom app</h2>
  <form @submit.prevent="login"> 
    <input type="email" placeholder="Email" v-model="email" />
    <input type="password" placeholder="Password" v-model="password" />
    <div v-if="error" class="error">
      {{ error }}
    </div>
    <button>Login</button>
  </form>
</template>

<script>
import { ref } from 'vue';
import useLogin from "../../composables/useLogin";

export default {
  setup(props,context) {
    const email = ref("");
    const password = ref("");
    const { error, signIn } = useLogin();

    const login = async () => {
      const res = await signIn(email.value, password.value);
      if (res) {
        context.emit("enterChatroom")
      }
    };

    return {
      email,
      password,
      login,
      error
    };
  }
}
</script>

<style>

</style>
