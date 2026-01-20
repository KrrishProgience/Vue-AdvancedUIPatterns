<script setup lang="ts">
import BaseCard from './BaseCard.vue';

// No props needed for this wrapper example
</script>

<template>
  <div class="wrapper-decoration">
    <!-- 
      We wrap BaseCard and want to pass slots from the parent of CardWrapper 
      down to BaseCard.
      
      Vue 3 approach: Loop through $slots and pass dynamic slots.
    -->
    <BaseCard>
      <template v-for="(_, name) in $slots" #[name]="slotData">
        <slot :name="name" v-bind="slotData || {}" />
      </template>
    </BaseCard>
    
    <p class="wrapper-note">I am a wrapper component forwarding slots!</p>
  </div>
</template>

<style scoped>
.wrapper-decoration {
  padding: 10px;
  border: 2px dashed var(--accent-secondary);
  border-radius: var(--radius-lg);
  position: relative;
}

.wrapper-note {
  position: absolute;
  top: -12px;
  right: 20px;
  background: var(--bg-primary);
  color: var(--accent-secondary);
  font-size: 0.75rem;
  padding: 0 5px;
}
</style>
