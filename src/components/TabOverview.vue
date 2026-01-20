<template>
  <div class="tab-content">
    <h4>About Dynamic Components</h4>
    <p>
      This content is rendered inside the <code>TabOverview</code> component. 
      Dynamic components allow you to switch between components at runtime using the 
      <code>&lt;component :is="..." /&gt;</code> syntax.
    </p>
    <div class="stats">
      <div class="stat-item">
        <span class="value">Fast</span>
        <span class="label">Rendering</span>
      </div>
      <div class="stat-item">
        <span class="value">Clean</span>
        <span class="label">Architecture</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Component logic (lifecycle hooks to show keep-alive later)
import { onMounted, onUnmounted } from 'vue';

onMounted(() => console.log('Overview Mounted'));
onUnmounted(() => console.log('Overview Unmounted'));
</script>

<style scoped>
.tab-content {
  animation: fadeIn 0.3s ease;
}

.stats {
  display: flex;
  gap: 2rem;
  margin-top: 1.5rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  background: rgba(255,255,255,0.05);
  padding: 1rem;
  border-radius: var(--radius-md);
  width: 100px;
  align-items: center;
}

.value {
  font-size: 1.25rem;
  font-weight: bold;
  color: var(--accent-secondary);
}

.label {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
