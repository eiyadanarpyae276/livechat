<template>
  <div class="chat-window">
    <div class="messages" ref="msgBox">
      <div class="single" v-for="message in formattedMessages" :key="message.id">
        <span class="created-at">{{ message.created_at }}</span>
        <span class="name">{{ message.name }}</span>:
        <span class="message">{{ message.message }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onUnmounted, computed, onUpdated } from 'vue';
import { db } from '../../firebase/config';
import { formatDistanceToNow } from 'date-fns';
import {
  collection,
  query,
  orderBy,
  onSnapshot
} from 'firebase/firestore';

export default {
  setup() {
    const messages = ref([]);
    const msgBox = ref(null);

    // Auto-scroll to bottom when DOM updates
    onUpdated(() => {
      if (msgBox.value) {
        msgBox.value.scrollTop = msgBox.value.scrollHeight;
      }
    });

    const formattedMessages = computed(() => {
      return messages.value.map((msg) => {
        const timestamp = msg.created_at?.toDate?.() || new Date(msg.created_at);
        const formatTime = formatDistanceToNow(timestamp, { addSuffix: true });
        return {
          ...msg,
          created_at: formatTime
        };
      });
    });

    const messagesQuery = query(
      collection(db, 'messages'),
      orderBy('created_at')
    );

    const unsubscribe = onSnapshot(
      messagesQuery,
      (snap) => {
        messages.value = [];
        snap.docs.forEach((doc) => {
          const data = doc.data();
          if (data.created_at) {
            messages.value.push({
              id: doc.id,
              ...data
            });
          }
        });
      },
      (err) => {
        console.error('Firestore onSnapshot error:', err);
      }
    );

    onUnmounted(() => unsubscribe());

    return { formattedMessages, msgBox };
  }
};
</script>

<style>
.chat-window {
  background: #fafafa;
  padding: 30px 20px;
  height: 500px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding-right: 10px;
}

.single {
  margin: 18px 0;
}

.created-at {
  display: block;
  color: #999;
  font-size: 12px;
  margin-bottom: 4px;
}

.name {
  font-weight: bold;
  margin-right: 6px;
}

.message {
  word-break: break-word;
}
</style>
