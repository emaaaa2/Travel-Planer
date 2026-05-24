import { defineStore } from 'pinia'
import { ref } from 'vue'
import { BASE_URL } from '../api'

export const useTripsStore = defineStore('trips', () => {
  const trips = ref([])//pinia store for trips, using composition API

  async function fetchTrips() {
    const res = await fetch(`${BASE_URL}/trips`)
    trips.value = await res.json()
  }

  async function addTrip(trip) {
    const res = await fetch(`${BASE_URL}/trips`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(trip)
    })
    const newTrip = await res.json()
    trips.value.push(newTrip)
  }

  async function deleteTrip(id) {
    await fetch(`${BASE_URL}/trips/${id}`, {
      method: 'DELETE'
    })
    trips.value = trips.value.filter(t => t.id !== id)
  }

  return { trips, fetchTrips, addTrip, deleteTrip }
})