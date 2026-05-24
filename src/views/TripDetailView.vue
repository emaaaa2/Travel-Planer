<template>
  <div>
    <RouterLink to="/trips" class="text-blue-500 hover:underline text-sm">← Back to Trips</RouterLink>

    <div v-if="loading" class="mt-8 text-center text-gray-400">Loading...</div>

    <div v-else-if="error" class="mt-8 text-center">
      <p class="text-red-400 mb-4">Something went wrong!</p>
      <button @click="fetchData" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">Try Again</button>
    </div>

    <div v-else class="mt-6">
      <div class="bg-white shadow rounded-xl p-6 mb-6">
        <h2 class="text-2xl font-bold text-gray-800">{{ trip?.name }}</h2>
        <p class="text-gray-500 mt-1">🌍 {{ trip?.country }} — 📅 {{ trip?.date }}</p>
      </div>

      <div class="bg-white shadow rounded-xl p-6">
        <h3 class="text-lg font-semibold text-gray-700 mb-3">Notes 📝</h3>
        <textarea
          v-model="notes"
          placeholder="Write your notes..."
          rows="5"
          class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
        ></textarea>
        <button
          @click="saveNotes"
          class="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >Save Notes</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { BASE_URL } from '../api.js'
import { useFetch } from '../composables/useFetch.js'

const route = useRoute()
const notes = ref('')

const { data: trip, loading, error, fetchData } = useFetch(`${BASE_URL}/trips/${route.params.id}`)

onMounted(async () => {
  await fetchData()
  notes.value = trip.value?.notes || ''
})

async function saveNotes() {
  await fetch(`${BASE_URL}/trips/${route.params.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ notes: notes.value })
  })
  alert('Notes saved!')
}
</script>