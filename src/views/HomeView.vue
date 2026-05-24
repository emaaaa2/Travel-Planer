<template>
  <div class="text-center py-16">
    <h1 class="text-4xl font-bold text-gray-800 mb-4">✈️ Travel Planner</h1>
    <p class="text-gray-500 text-lg mb-10">Plan your trips and track your bucket list</p>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto">
      <RouterLink 
        to="/trips"
        class="bg-white shadow rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center gap-3"
      >
        <span class="text-4xl">🗺️</span>
        <h2 class="text-lg font-semibold text-blue-600">My Trips</h2>
        <p class="text-gray-400 text-sm">View and manage your trips</p>
      </RouterLink>

      <RouterLink 
        to="/bucket-list"
        class="bg-white shadow rounded-xl p-6 hover:shadow-lg transition flex flex-col items-center gap-3"
      >
        <span class="text-4xl">🌍</span>
        <h2 class="text-lg font-semibold text-purple-600">Bucket List</h2>
        <p class="text-gray-400 text-sm">Places you dream to visit</p>
      </RouterLink>
    </div>
  </div>
</template>