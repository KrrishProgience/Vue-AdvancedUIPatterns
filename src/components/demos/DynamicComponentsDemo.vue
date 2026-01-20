<script setup lang="ts">
import { ref, shallowRef } from 'vue';
import TabOverview from '../TabOverview.vue';
import TabSettings from '../TabSettings.vue';
import Modal from '../Modal.vue';

const currentTab = shallowRef(TabOverview);
const tabs = {
  'Overview': TabOverview,
  'Settings': TabSettings
};

const showModal = ref(false);
</script>

<template>
  <section class="demo-section">
    <div class="header">
      <h2>Dynamic Components & Teleport</h2>
      <p>Demonstrates <code>&lt;component :is&gt;</code>, <code>&lt;KeepAlive&gt;</code>, and <code>&lt;Teleport&gt;</code>.</p>
    </div>

    <!-- Tabs Control -->
    <div class="controls">
      <div class="tab-buttons">
        <button 
          v-for="(_, name) in tabs" 
          :key="name"
          @click="currentTab = tabs[name]"
          :class="['btn', { 'active': currentTab === tabs[name] }]"
        >
          {{ name }}
        </button>
      </div>
    </div>

    <!-- Dynamic Component Area -->
    <div class="content-area card">
      <KeepAlive>
        <component :is="currentTab" />
      </KeepAlive>
    </div>

    <!-- Teleport Demo Section -->
    <div class="subsection">
      <h3>Teleport Visualizer</h3>

      <div class="css-trap">
        <p><strong>I am the CSS Trap!</strong></p>
        <div class="trap-controls">
          <button class="btn btn-primary" @click="showModal = true">
            Open Modal
          </button>
        </div>

        <!-- 
          Modal is nested HERE in the DOM. 
          It uses Teleport to escape to body.
        -->
        <Modal :show="showModal" @close="showModal = false">
          <template #header>
            <h3>Teleported Modal</h3>
          </template>
          <template #body>
            <p>
              I am Teleported to the body tag.
            </p>
          </template>
        </Modal>
      </div>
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

.controls {
  display: flex;
  margin-bottom: 1rem;
}

.tab-buttons {
  display: flex;
  gap: 0.5rem;
  background: var(--bg-primary);
  padding: 0.25rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
}

.tab-buttons button {
  background: transparent;
  color: var(--text-secondary);
  border: none;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s;
}

.tab-buttons button.active {
  background: var(--bg-secondary);
  color: var(--accent-primary);
  box-shadow: var(--shadow-sm);
}

.tab-buttons button:not(.active):hover {
  color: var(--text-primary);
}

.content-area {
  min-height: 200px;
  margin-bottom: 2rem;
}

/* Trap Styles */
.subsection h3 {
  margin-bottom: 0.5rem;
}

.desc {
  color: var(--text-secondary);
  margin-bottom: 1rem;
}

.css-trap {
  transform: scale(1); /* The trap */
  border: 2px dashed var(--error);
  background: rgba(248, 113, 113, 0.05);
  padding: 2rem;
  border-radius: var(--radius-md);
  position: relative;
  overflow: hidden;
  height: 150px;
  text-align: center;
}

.trap-controls {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 1rem 0;
}

.btn-primary {
  background: var(--accent-primary);
  color: var(--bg-primary);
  border: none;
}
</style>
