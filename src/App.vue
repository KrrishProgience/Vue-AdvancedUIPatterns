<script setup lang="ts">
import DynamicComponentsDemo from './components/demos/DynamicComponentsDemo.vue';
import ProvideInjectDemo from './components/demos/ProvideInjectDemo.vue';
import SlotsDemo from './components/demos/SlotsDemo.vue';
import AdvancedPatternsDemo from './components/demos/AdvancedPatternsDemo.vue';
</script>

<template>
  <div class="app-layout">
    <header class="main-header">
      <div class="container">
        <h1>Vue 3 Advanced Patterns</h1>
        <p>Exploring Dynamic Components, Teleport, Provide/Inject, Slots, and Render Functions</p>
      </div>
    </header>
    
    <main class="container">
      <div class="demos-grid">
        <DynamicComponentsDemo />
        <ProvideInjectDemo />
        <SlotsDemo />
        <AdvancedPatternsDemo />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-header {
  background-color: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  padding: 2rem 0;
  margin-bottom: 3rem;
  text-align: center;
}

.main-header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  background: linear-gradient(to right, var(--accent-primary), var(--accent-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.main-header p {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.demos-grid {
  display: grid;
  gap: 2rem;
  padding-bottom: 3rem;
}

.placeholder {
  text-align: center;
  padding: 4rem;
  background: rgba(255,255,255,0.03);
  border-radius: var(--radius-lg);
  border: 1px dashed var(--border-color);
  color: var(--text-secondary);
}
</style>
