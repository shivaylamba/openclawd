import { state, dom } from './state.js';
import { startNewChat } from './chat.js';
import { toggleSidebar, toggleLeftSidebar } from './sidebar.js';
import { toggleVoiceInput } from './voice.js';

export function initShortcuts() {
  document.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey;

    if (mod && e.key === 'f' && !e.shiftKey) {
      e.preventDefault();
      const searchInput = document.getElementById('chatSearchInput');
      if (searchInput) {
        const leftSidebar = document.getElementById('leftSidebar');
        if (leftSidebar?.classList.contains('collapsed')) {
          toggleLeftSidebar();
        }
        searchInput.focus();
        searchInput.select();
      }
      return;
    }

    if (mod && e.key === 'n' && !e.shiftKey) {
      e.preventDefault();
      startNewChat();
      return;
    }

    if (mod && e.shiftKey && e.key.toLowerCase() === 'e') {
      e.preventDefault();
      state.thinkingMode = state.thinkingMode === 'normal' ? 'extended' : 'normal';
      document.querySelectorAll('.thinking-btn').forEach(b => {
        b.classList.toggle('active', state.thinkingMode === 'extended');
      });
      return;
    }

    if (mod && e.shiftKey && e.key.toLowerCase() === 's') {
      e.preventDefault();
      toggleSidebar();
      return;
    }

    if (mod && e.shiftKey && e.key.toLowerCase() === 'v') {
      e.preventDefault();
      toggleVoiceInput();
      return;
    }
  });
}
