<script setup lang="ts">
import { ref } from 'vue';
import CardWrapper from '../CardWrapper.vue';
import FunctionalHeadings from '../FunctionalHeading.ts';

const headingLevel = ref(1);
</script>

<template>
  <section class="demo-section">
    <div class="header">
      <h2>Advanced Patterns</h2>
      <p>Slot Forwarding and Render Functions.</p>
    </div>

    <!-- Slot Forwarding -->
    <div class="subsection">
      <h3>1. Slot Forwarding</h3>
      <p class="desc">
        The <code>CardWrapper</code> takes slots passed to it and "forwards" them 
        dynamically to the inner <code>BaseCard</code>.
      </p>
      
      <CardWrapper>
        <template #header>
          <span>Content from Grandparent</span>
        </template>
        
        <p>
          I am content passed to Wrapper, but I end up inside the BaseCard's default slot!
        </p>
        
        <template #footer>
          <button class="btn-sm">Action</button>
        </template>
      </CardWrapper>
    </div>

    <!-- Render Functions -->
    <div class="subsection">
      <h3>2. Render Functions (h())</h3>
      <p class="desc">
        This heading is generated programmatically using <code>h()</code>. 
        It's not a template!
      </p>
      
      <div class="controls">
        <label>Level: {{ headingLevel }}</label>
        <input type="range" min="1" max="6" v-model.number="headingLevel" />
      </div>
      
      <div class="render-box">
        <FunctionalHeadings :level="headingLevel">
          Dynamic Heading {{ headingLevel }}
        </FunctionalHeadings>
        <p>Some content below the heading.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.demo-section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.header h2 {
  color: var(--accent-primary);
  margin-bottom: 0.5rem;
}

.header p {
  color: var(--text-secondary);
}

.desc {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.subsection h3 {
  margin-bottom: 0.5rem;
  color: var(--text-primary);
  font-size: 1.1rem;
}

.controls {
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.render-box {
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-primary);
}

.btn-sm {
  font-size: 0.8rem;
  padding: 0.25rem 0.5rem;
  border-radius: var(--radius-sm);
  background: var(--accent-primary);
  color: #0f172a;
  border: none;
  cursor: pointer;
}
</style>
