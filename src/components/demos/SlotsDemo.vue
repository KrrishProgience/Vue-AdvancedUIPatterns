<script setup lang="ts">
import { ref } from 'vue';
import BaseCard from '../BaseCard.vue';
import DataList from '../DataList.vue';

const users = ref<{ id: number; name: string; role: string; status: 'active' | 'inactive' }[]>([
  { id: 1, name: 'Alice', role: 'Admin', status: 'active' },
  { id: 2, name: 'Bob', role: 'User', status: 'inactive' },
  { id: 3, name: 'Charlie', role: 'User', status: 'active' }
]);
</script>

<template>
  <section class="demo-section">
    <div class="header">
      <h2>Slots: UI APIs</h2>
      <p>Demonstrates Default, Named, and Scoped slots for component flexibility.</p>
    </div>

    <!-- Basic Slots Demo -->
    <div class="subsection">
      <h3>1. Base Card (Named & Fallback)</h3>
      <div class="cards-layout">
        <BaseCard>
          <template #header>User Profile</template>
          <template #default>Hi There</template>
          <template #footer>Last active: Just now</template>
        </BaseCard>

        <BaseCard>
          <!-- Using fallback for header -->
          <p>This card uses the fallback header.</p>
        </BaseCard>
      </div>
    </div>

    <!-- Scoped Slots Demo -->
    <div class="subsection">
      <h3>2. Data List (Scoped Slots)</h3>
      
      <!-- Default rendering -->
      <DataList :items="users">
        <template #header>Default Layout</template>
      </DataList>
avatar
      <!-- Custom rendering using scoped slots -->
      <DataList :items="users" class="custom-list">
        <template #header>Custom Layout (Scoped)</template>
        
        <template #item="{ item }">
          <div class="custom-row">
            <div class="user-info">
              <span class="">{{ item.name[0] }}</span>
              <span>{{ item.name }}</span>
            </div>
            <span :class="['status-badge', item.status]">
              {{ item.status }}
            </span>
          </div>
        </template>

        <template #footer = {count}>
          <p style="text-align: left;">Total Items: {{ count }}</p>
        </template>
      </DataList>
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

.subsection h3 {
  margin-bottom: 1rem;
  color: var(--text-primary);
  font-size: 1.1rem;
}

.cards-layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.custom-list {
  margin-top: 1rem;
}

.custom-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.avatar {
  width: 2rem;
  height: 2rem;
  background: var(--accent-secondary);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 99px;
  font-size: 0.75rem;
  text-transform: uppercase;
  font-weight: bold;
}

.status-badge.active {
  background: rgba(74, 222, 128, 0.2);
  color: var(--success);
}

.status-badge.inactive {
  background: rgba(248, 113, 113, 0.2);
  color: var(--error);
}
</style>
