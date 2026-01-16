<script lang="ts" setup></script>

<template>
  <aside>
    <label for="filter-by-property-address">
      Property Address:
      <input id="filter-by-property-address" type="text" />
    </label>
  </aside>
</template>

<style scoped>
@reference '../../assets/styles.css';

aside {
  @apply flex gap-4;

  label {
    @apply flex flex-col flex-1;
    @apply mb-4;
    @apply text-base font-bold text-blue-500;

    input {
      @apply bg-blue-100;
      @apply border border-blue-100;
      @apply rounded;
      @apply px-2 py-2;
      @apply text-base;
    }
  }
}
</style>
