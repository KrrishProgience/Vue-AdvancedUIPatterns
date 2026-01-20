<template>
  <div class="tab-content">
    <h4>Settings Panel</h4>
    <p>
      This is the <code>TabSettings</code> component. Notice how the input state below 
      persists if wrapped in <code>&lt;KeepAlive&gt;</code> (try typing something and switching tabs).
    </p>
    
    <div class="form-group">
      <label>Demo Input:</label>
      <input type="text" v-model="inputValue" placeholder="Type here to test KeepAlive..." />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onActivated } from 'vue';

const inputValue = ref('');

onActivated(() => {
  console.log('Settings Activated');
});
</script>

<style scoped>
.tab-content {
  animation: fadeIn 0.3s ease;
}

.form-group {
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

input {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 0.75rem;
  border-radius: var(--radius-sm);
  outline: none;
}

input:focus {
  border-color: var(--accent-primary);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
