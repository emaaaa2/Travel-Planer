import { defineStore } from 'pinia'
import { ref } from 'vue'
import { BASE_URL } from '../api.js'

export const useBucketListStore = defineStore('bucketlist', () => {
  const places = ref([])

  async function fetchPlaces() {
    const res = await fetch(`${BASE_URL}/bucketlist`)
    places.value = await res.json()
  }

  async function addPlace(place) {
    const res = await fetch(`${BASE_URL}/bucketlist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...place, visited: false })
    })
    const newPlace = await res.json()
    places.value.push(newPlace)
  }

  async function toggleVisited(id) {
    const place = places.value.find(p => p.id === id)
    const res = await fetch(`${BASE_URL}/bucketlist/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visited: !place.visited })
    })
    const updated = await res.json()
    const index = places.value.findIndex(p => p.id === id)
    places.value[index] = updated
  }

  async function deletePlace(id) {
    await fetch(`${BASE_URL}/bucketlist/${id}`, { method: 'DELETE' })
    places.value = places.value.filter(p => p.id !== id)
  }

  return { places, fetchPlaces, addPlace, toggleVisited, deletePlace }
})