<template>
  <form @submit.prevent="handleSubmit">
    <textarea
      placeholder="Type a message and hit Enter"
      v-model="message"
      @keypress.enter.prevent="handleSubmit"
    ></textarea>
    <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<script>
import { ref } from "vue";
import getUser from "../../composables/getUser";
import { timestamp } from "../../firebase/config";
import useCollection from "../../composables/useCollection";

export default {
  setup() {
    const message = ref("");
    const { user } = getUser();
    const { error, addDoc } = useCollection("messages");

    const handleSubmit = async () => {
      if (!message.value.trim()) return;
      const chat = {
        message: message.value,
        name: user.value?.displayName || "Anonymous",
        created_at: timestamp()
      };
      const docRef = await addDoc(chat);
      if (docRef) {
        message.value = "";
      } else {
        console.error("Error sending message:", error.value);
      }
    };

    return { message, handleSubmit, error };
  }
};
</script>

<style>
form {
  margin: 10px;
}
textarea {
  width: 100%;
  max-width: 100%;
  margin-bottom: 6px;
  padding: 10px;
  box-sizing: border-box;
  border: 0;
  border-radius: 20px;
  font-family: inherit;
  outline: none;
}
.error {
  color: red;
  font-size: 0.9em;
}
</style>
