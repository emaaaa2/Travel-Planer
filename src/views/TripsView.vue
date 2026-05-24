<template>
  <div>
    <h2 class="text-2xl font-bold text-gray-800 mb-6">My Trips ✈️</h2>

    <form @submit.prevent="submitTrip" class="bg-white shadow rounded-xl p-6 mb-8 flex flex-col gap-4">
      <input 
        v-model="newTrip.name" 
        placeholder="Trip name" 
        required 
        class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        v-model="newTrip.country" 
        placeholder="Country" 
        required 
        class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input 
        v-model="newTrip.date" 
        type="date" 
        required 
        class="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button 
        type="submit" 
        class="bg-blue-600 text-white rounded-lg px-6 py-2 hover:bg-blue-700 transition"
      >Add Trip</button>
    </form>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div 
        v-for="trip in store.trips" 
        :key="trip.id" 
        class="bg-white shadow rounded-xl p-5 flex flex-col gap-2"
      >
        <RouterLink :to="`/trips/${trip.id}`">
          <h3 class="text-lg font-semibold text-blue-600 hover:underline">{{ trip.name }}</h3>
        </RouterLink>
        <p class="text-gray-500 text-sm">🌍 {{ trip.country }} — 📅 {{ trip.date }}</p>
        <button 
          @click="store.deleteTrip(trip.id)" 
          class="text-red-400 hover:text-red-600 text-sm self-start transition"
        >Delete</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue'
import { useTripsStore } from '../stores/trips'

const store = useTripsStore()

onMounted(() => {
  store.fetchTrips()
})

const newTrip = reactive({
  name: '',
  country: '',
  date: ''
})

function submitTrip() {
  store.addTrip({ ...newTrip })
  newTrip.name = ''
  newTrip.country = ''
  newTrip.date = ''
}
</script>