import { ref } from 'vue'

export function useFetch(url) {
  const data = ref(null)
  const loading = ref(true)
  const error = ref(null)

  async function fetchData() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      data.value = await res.json()
    } catch (e) {
      error.value = e.message || 'Connection failed'
    } finally {
      loading.value = false
    }
  }

  return { data, loading, error, fetchData }
}