<template>
  <script setup lang="ts">
    import { ref, onMounted } from "vue";
    import { getAllFolders, getChildren } from "./api";
    import FolderTree from "./components/FolderTree.vue";
    import RightPanel from "./components/RightPanel.vue";

    const tree = ref([]);
    const children = ref([]);

    function buildTree(list: any[]) {
      const map: any = {};
      const roots: any[] = [];

      list.forEach((item) => {
        map[item.id] = { ...item, children: [], isOpen: false };
      });

      list.forEach((item) => {
        if (item.parent_id) map[item.parent_id].children.push(map[item.id]);
        else roots.push(map[item.id]);
      });

      return roots;
    }

    async function onSelect(node: any) {
      children.value = await getChildren(node.id);
    }

    onMounted(async () => {
      const folders = await getAllFolders();
      tree.value = buildTree(folders);
    });
  </script>

  <style>
    .container {
      display: flex;
      height: 100vh;
    }
    .left {
      width: 40%;
      border-right: 1px solid #ccc;
      padding: 10px;
      overflow-y: auto;
    }
    .right {
      width: 60%;
      padding: 10px;
      overflow-y: auto;
    }
  </style>
</template>
