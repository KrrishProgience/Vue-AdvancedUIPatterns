<script setup lang="ts">
// No props needed, just slots
</script>

<template>
  <div class="base-card">
    <div class="card-header" v-if="$slots.header">
      <slot name="header">
        <!-- Fallback header if needed, though v-if check handles existence -->
      </slot>
    </div>
    
    <div class="card-body">
      <!-- Default slot -->
      <slot>
        <p class="fallback-text">No content provided to default slot.</p>
      </slot>
    </div>
    
    <div class="card-footer" v-if="$slots.footer">
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<style scoped>
.base-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.card-header {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--border-color);
  background: rgba(255,255,255,0.02);
  font-weight: 600;
}

.card-body {
  padding: 1.5rem;
  flex-grow: 1;
}

.card-footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--border-color);
  background: rgba(255,255,255,0.02);
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.fallback-text {
  color: var(--text-secondary);
  font-style: italic;
}
</style>
