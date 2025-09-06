<script setup>
import { useVersesStore } from '/src/stores/verses'
const store = useVersesStore()
</script>

<template>
  <div class="p-6 max-w-xl mx-auto">
    <button
      class="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      @click="store.addVerse"
    >
      Add Verse
    </button>

    <ul class="mt-6 space-y-4">
      <li
        v-for="(v, i) in store.verses"
        :key="i"
        class="p-4 bg-gray-100 rounded-lg shadow"
      >
        {{ v }}
      </li>
    </ul>
  </div>
</template>
