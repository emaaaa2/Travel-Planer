<template>
  <nav class="bg-white shadow-md px-6 py-4 flex gap-6 items-center">
    <span class="text-xl font-bold text-blue-600">✈️ Travel Planner</span>
    <RouterLink 
      to="/" 
      class="text-gray-600 hover:text-blue-600 font-medium"
      active-class="text-blue-600"
    >Home</RouterLink>
    <RouterLink 
      to="/trips" 
      class="text-gray-600 hover:text-blue-600 font-medium"
      active-class="text-blue-600"
    >My Trips</RouterLink>
    <RouterLink 
      to="/bucket-list" 
      class="text-gray-600 hover:text-blue-600 font-medium"
      active-class="text-blue-600"
    >Bucket List</RouterLink>
  </nav>
</template>