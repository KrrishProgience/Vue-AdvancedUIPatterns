<script lang="ts">
export const THEME_KEY = 'app-theme';
</script>

<script setup lang="ts">
import { provide, ref, readonly } from 'vue';

const theme = ref({
  color: 'blue',
  mode: 'dark'
});

const toggleMode = () => {
  theme.value.mode = theme.value.mode === 'dark' ? 'light' : 'dark';
};

const setColor = (color: string) => {
  theme.value.color = color;
};

// Provide the state and mutators
provide(THEME_KEY, {
  theme: readonly(theme),
  toggleMode,
  setColor
});
</script>

<template>
  <div class="theme-provider-scope">
    <slot />
  </div>
</template>

<style scoped>
.theme-provider-scope {
  display: contents;
}
</style>
