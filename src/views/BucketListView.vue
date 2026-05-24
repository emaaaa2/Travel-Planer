<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-6">Bucket List 🌍</h2>

    <form @submit.prevent="submitPlace" class="bg-white shadow rounded-xl p-6 mb-8 flex flex-col gap-4">
      <input
        v-model="newPlace.name"
        placeholder="Place name"
        required
        class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
      <input
        v-model="newPlace.country"
        placeholder="Country"
        required
        class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
      <button
        type="submit"
        class="bg-purple-600 text-white rounded-lg px-6 py-2 hover:bg-purple-700 transition"
      >Add Place</button>
    </form>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div
        v-for="place in store.places"
        :key="place.id"
        class="bg-white shadow rounded-xl p-5 flex flex-col gap-2"
      >
        <h3 
          class="text-lg font-semibold"
          :class="place.visited ? 'line-through text-gray-400' : 'text-purple-600'"
        >{{ place.name }}</h3>
        <p class="text-gray-500 text-sm">🌍 {{ place.country }}</p>
        <div class="flex gap-3 mt-2">
          <button
            @click="store.toggleVisited(place.id)"
            class="text-sm px-3 py-1 rounded-full transition"
            :class="place.visited ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600'"
          >{{ place.visited ? '✓ Visited' : 'Mark Visited' }}</button>
          <button
            @click="store.deletePlace(place.id)"
            class="text-red-400 hover:text-red-600 text-sm transition"
          >Delete</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useBucketListStore } from '../stores/bucketlist'

const store = useBucketListStore()

onMounted(() => {
  store.fetchPlaces()
})

const newPlace = reactive({
  name: '',
  country: ''
})

function submitPlace() {
  store.addPlace({ ...newPlace })
  newPlace.name = ''
  newPlace.country = ''
}
</script>