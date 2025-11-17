<template>
  <div>
    <h2>Subfolders:</h2>
    <ul>
      <li v-for="item in items" :key="item.id">{{ item.name }}</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: any[] }>();
</script>
