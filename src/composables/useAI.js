import { reactive, readonly } from 'vue';
import { askAI } from '../services/MockAIService';

const state = reactive({
  isActive: false,       // Is the highlight active?
  targetRect: null,      // Coordinates { top, left, width, height }
  message: '',           // AI's explanation
  isLoading: false
});

export function useAI() {
  
  // Scans the DOM for elements with 'data-ai-id'
  const scanScreen = () => {
    const elements = document.querySelectorAll('[data-ai-id]');
    return Array.from(elements).map(el => ({
      id: el.getAttribute('data-ai-id'),
      tag: el.tagName,
      text: el.innerText.substring(0, 50) // Send label to AI
    }));
  };

  const clearHighlight = () => {
    state.isActive = false;
    state.targetRect = null;
    state.message = '';
  };

  const handleUserQuery = async (query) => {
    state.isLoading = true;
    clearHighlight();

    // 1. Get Context (What is on screen right now?)
    const visibleElements = scanScreen();

    // 2. Ask AI
    const response = await askAI(query, visibleElements);

    // 3. Act on Response
    state.isLoading = false;
    state.message = response.explanation;

    if (response.type === 'highlight' && response.targetId) {
      const targetEl = document.querySelector(`[data-ai-id="${response.targetId}"]`);
      if (targetEl) {
        // Calculate position relative to viewport
        const rect = targetEl.getBoundingClientRect();
        state.targetRect = {
          top: rect.top + window.scrollY,
          bottom: rect.bottom,
          left: rect.left + window.scrollX,
          right: rect.right,
          width: rect.width,
          height: rect.height,
          x: rect.x,
          y: rect.y
        };
        state.isActive = true;
        console.log(rect)
      }
    } else if (response.type === 'chat')
      console.log(response.explanation)
  };

  return {
    state: readonly(state),
    handleUserQuery,
    clearHighlight
  };
}