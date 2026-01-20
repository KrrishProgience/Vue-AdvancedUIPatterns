<script setup lang="ts">
interface Item {
  id: number;
  name: string;
  role: string;
  status: 'active' | 'inactive';
}

defineProps<{
  items: Item[]
}>();
</script>

<template>
  <div class="data-list">
    <div class="list-header">
      <slot name="header"></slot>
    </div>
    
    <ul class="list-items">
      <li v-for="item in items" :key="item.id" class="list-item">
        <!-- Scoped Slot: We pass 'item' data back to the parent -->
        <slot name="item" :item="item" :id="item.id">
          <!-- Fallback content if parent doesn't define standard slot -->
          <div class="default-row">
            <span>{{ item.name }}</span>
            <span class="badge">{{ item.role }}</span>
          </div>
        </slot>
      </li>
    </ul>
    
    <!-- Example of exposing data even with default slots if needed -->
    <div class="list-footer">
      <slot name="footer" :count="items.length">
        Total items: {{ items.length }}
      </slot>
    </div>
  </div>
</template>

<style scoped>
.data-list {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--bg-primary);
}

.list-header {
  padding: 1rem;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-color);
  font-weight: 600;
}

.list-items {
  list-style: none;
  padding: 0;
  margin: 0;
}

.list-item {
  border-bottom: 1px solid var(--border-color);
  padding: 1rem;
  transition: background 0.2s;
}

.list-item:last-child {
  border-bottom: none;
}

.list-item:hover {
  background: rgba(255,255,255,0.02);
}

.default-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.badge {
  font-size: 0.8rem;
  padding: 0.25rem 0.5rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-color);
}

.list-footer {
  padding: 0.75rem 1rem;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-align: right;
}
</style>
