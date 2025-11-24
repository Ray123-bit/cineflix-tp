<template>
  <div class="hover-grow cursor-pointer">
    <router-link :to="'/movie/' + movie.id">
      <div class="card bg-gray-900 shadow-xl border border-gray-800">
        <figure>
          <img :src="'https://image.tmdb.org/t/p/w500' + movie.poster_path" 
               class="h-80 w-full object-cover" />
        </figure>
        <div class="p-4">
          <h3 class="text-white font-bold">{{ movie.title }}</h3>
          <p class="text-sm text-gray-400">{{ movie.release_date?.split('-')[0] }}</p>
        </div>
      </div>
    </router-link>
  </div>
</template>

<script setup>
defineProps({ movie: Object })
</script>