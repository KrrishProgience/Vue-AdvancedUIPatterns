<script setup lang="ts">
import ThemeProvider from '../ThemeProvider.vue';
import ThemeConsumer from '../ThemeConsumer.vue';
</script>

<template>
  <section class="demo-section">
    <div class="header">
      <h2>Provide / Inject</h2>
      <p>
        Demonstrates dependency injection for deep state without prop-drilling.
        The <code>ThemeProvider</code> holds the state, and <code>ThemeConsumer</code> injects it.
      </p>
    </div>

    <div class="card">
      <!-- The Provider wraps the part of the tree that needs access -->
      <ThemeProvider>
        <div class="intermediate-component">
          <p class="note">I am an intermediate component that passes no props.</p>
          <ThemeConsumer />
        </div>
      </ThemeProvider>
    </div>
  </section>
</template>

<style scoped>
.demo-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.header h2 {
  color: var(--accent-primary);
  margin-bottom: 0.5rem;
}

.header p {
  color: var(--text-secondary);
}

.intermediate-component {
  padding: 1rem;
  border-left: 2px dashed var(--border-color);
  margin-left: 1rem;
}

.note {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 1rem;
  font-style: italic;
}
</style>
