<template>
  <div class="app-container">
    <h1>My SaaS Dashboard</h1>
    
    <div class="card">
      <p>Edit User Profile</p>
      <div class="form-group">
        <input type="text" placeholder="Username" />
      </div>
      <div class="actions">
        <button data-ai-id="save-btn" class="primary">Save Changes</button>
        <button data-ai-id="delete-btn" class="danger">Delete Account</button>
      </div>
    </div>

    <div class="ai-chat-bar">
      <input 
        v-model="query" 
        @keyup.enter="ask" 
        placeholder="Ask AI (e.g., 'How do I save?')" 
        :disabled="state.isLoading"
      />
      <button @click="ask">{{ state.isLoading ? 'Thinking...' : 'Ask' }}</button>
    </div>

    <AIOverlay />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AIOverlay from './components/AIOverlay.vue';
import { useAI } from './composables/useAI.js';

const query = ref('');
const { handleUserQuery, state } = useAI();

const ask = () => {
  if (!query.value) return;
  handleUserQuery(query.value);
  query.value = '';
};
</script>

<style>
/* Basic Styles for Presentation */
.app-container { font-family: sans-serif; padding: 40px; position: relative; min-height: 100vh; }
.card { border: 1px solid #ddd; padding: 20px; max-width: 400px; border-radius: 8px; margin-bottom: 50px; }
.actions { margin-top: 20px; display: flex; gap: 10px; }
button { padding: 8px 16px; cursor: pointer; }
.primary { background: blue; color: white; border: none; }
.danger { background: red; color: white; border: none; }

.ai-chat-bar {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  padding: 10px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.2);
  border-radius: 50px;
  display: flex;
  gap: 10px;
  z-index: 10000;
}
input { padding: 8px; border: 1px solid #ccc; border-radius: 4px; width: 250px; }
</style>