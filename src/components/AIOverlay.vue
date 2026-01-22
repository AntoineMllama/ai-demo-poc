<template>
  <div v-if="state.isActive && state.targetRect" class="ai-overlay-container">
    <div 
      class="highlight-box"
      :style="{
        top: state.targetRect.top + 'px',
        bottom: state.targetRect.bottom + 'px',
        left: state.targetRect.left + 'px',
        right: state.targetRect.right + 'px',
        width: state.targetRect.width + 'px',
        height: state.targetRect.height + 'px',
        x: state.targetRect.x + 'px',
        y: state.targetRect.y + 'px'
      }"
    >
      <div class="ai-tooltip">
        <span class="arrow">⬆</span>
        {{ state.message }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAI } from '../composables/useAI';
const { state } = useAI();
</script>

<style scoped>
.ai-overlay-container {
  /* position: absolute; */
  /* top: 0;
  left: 0;
  width: 100%;
  height: 100%; */
  /*pointer-events: none; /* Let clicks pass through to the app */
  /* z-index: 9999; */
}

.highlight-box {
  position: fixed;
  border: 3px solid #ff0055;
  border-radius: 4px;
  box-shadow: 0 0 15px rgba(255, 0, 85, 0.5);
  transition: all 0.3s ease;
  animation: pulse 2s infinite;
}

.ai-tooltip {
  position: absolute;
  top: 100%; /* Below the element */
  left: 50%;
  transform: translateX(-50%);
  background: #333;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  margin-top: 10px;
  font-size: 14px;
  white-space: nowrap;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.arrow {
  position: fixed;
  top: -20px;
  color: #ff0055;
  font-size: 20px;
  font-weight: bold;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 rgba(255, 0, 85, 0.4); }
  70% { box-shadow: 0 0 0 10px rgba(255, 0, 85, 0); }
  100% { box-shadow: 0 0 0 0 rgba(255, 0, 85, 0); }
}
</style>