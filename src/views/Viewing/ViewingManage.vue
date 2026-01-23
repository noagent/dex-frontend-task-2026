<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { mockViewingsResponse } from '@/mock/viewings.ts';
import type { ViewingItem } from '@/types/viewings.ts';
import ViewingList from '@/components/Viewing/ViewingList.vue';

const viewingsData = ref<ViewingItem[]>([]);
const viewingsMeta = ref();

onMounted(() => {
  // Simulate fetching viewing data
  setTimeout(() => {
    viewingsData.value = mockViewingsResponse.data;
    viewingsMeta.value = mockViewingsResponse.meta;
  }, 500);
});
</script>

<template>
  <article>
    <h1>Manage Viewings</h1>

    <section>
      <h2>Filter Viewings</h2>
      <!-- TODO: Implement Filtering -->
    </section>

    <section>
      <h2>Add Viewing</h2>
      <!-- TODO: Implement Add Viewing -->
    </section>

    <section>
      <h2>Viewings</h2>
      <!-- TODO: Implement ViewingList component -->
      <ViewingList />
    </section>
  </article>
</template>

<style>
@reference '../../assets/styles.css';

h1 {
  @apply text-3xl font-bold mb-6;
}

h2 {
  @apply text-2xl font-semibold mb-4;
  @reference '../../assets/styles.css';
  @apply border-b pb-2;
}
</style>
