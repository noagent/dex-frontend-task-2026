<script lang="ts" setup></script>
<template>
  <main>
    <RouterView />
  </main>
</template>

<style scoped>
@reference './assets/styles.css';

main {
  @apply container mx-auto;
  @apply px-4;
}
</style>
