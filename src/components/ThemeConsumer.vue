<script setup lang="ts">
import { inject, computed, type Ref } from 'vue';
import { THEME_KEY } from './ThemeProvider.vue';

// Define the interface for the injected context
interface ThemeContext {
  theme: Ref<{
    color: string;
    mode: string;
  }>;
  toggleMode: () => void;
  setColor: (color: string) => void;
}

// Inject with default value (optional, but good practice)
const context = inject<ThemeContext>(THEME_KEY);

if (!context) {
  throw new Error('ThemeConsumer must be used within a ThemeProvider');
}

const { theme, toggleMode, setColor } = context;

const boxStyle = computed(() => {
  const isDark = theme.value.mode === 'dark';
  return {
    backgroundColor: isDark ? '#334155' : '#e2e8f0',
    color: isDark ? '#f8fafc' : '#0f172a',
    borderColor: theme.value.color === 'blue' ? '#38bdf8' : '#f472b6',
    borderWidth: '2px',
    borderStyle: 'solid'
  };
});
</script>

<template>
  <div class="consumer-card" :style="boxStyle">
    <h4>Deeply Nested Consumer</h4>
    <div class="info">
      <p>Current Mode: <strong>{{ theme.mode }}</strong></p>
      <p>Accent Color: <strong>{{ theme.color }}</strong></p>
    </div>
    
    <div class="actions">
      <button class="btn-sm" @click="toggleMode">Toggle Mode</button>
      <button class="btn-sm" @click="setColor('pink')">Set Pink</button>
      <button class="btn-sm" @click="setColor('blue')">Set Blue</button>
    </div>
  </div>
</template>

<style scoped>
.consumer-card {
  padding: 1.5rem;
  border-radius: var(--radius-md);
  transition: all 0.3s ease;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.btn-sm {
  font-size: 0.8rem;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.8;
}

.btn-sm:hover {
  opacity: 1;
}
</style>
