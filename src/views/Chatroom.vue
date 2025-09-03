<template>
  <div class="container">
    <Navbar></Navbar>
    <ChatWindow></ChatWindow>
    <NewChatForm></NewChatForm>
  </div>
</template>

<script>
import ChatWindow from '../components/chatroom/ChatWindow'
import NewChatForm from '../components/chatroom/NewChatForm'
import { watch } from 'vue';
import Navbar from '../components/shared/Navbar.vue';
import getUser from '../composables/getUser';
import { useRouter } from 'vue-router';

export default{
  components: {
    ChatWindow,
    NewChatForm,Navbar
  },
  setup(){
    let {user} = getUser();
    let router = useRouter();
    watch(user,()=>{
      if(!user.value){
        router.push("/");
      }
    })
  }
}
</script>

<style>


</style>