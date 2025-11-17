<template>
  <ul>
    <li v-for="node in nodes" :key="node.id">
      <div @click="select(node)">
        <button @click.stop="toggle(node)">
          {{ node.isOpen ? "-" : "+" }}
        </button>
        {{ node.name }}
      </div>
      <FolderTree v-if="node.isOpen" :nodes="node.children" @select="select" />
    </li>
  </ul>
</template>

<script setup lang="ts">
const props = defineProps<{ nodes: any[] }>();
const emit = defineEmits(["select"]);

function select(node: any) {
  emit("select", node);
}

function toggle(node: any) {
  node.isOpen = !node.isOpen;
}
</script>
