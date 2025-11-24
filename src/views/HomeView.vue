<template>
  <div class="container">
    <Header />

  
    <div class="genre-buttons">
      <button @click="genre = null" class="genre-btn active">TODAS LAS PELÍCULAS</button>
      <button 
        v-for="g in genres" 
        :key="g.id" 
        @click="genre = g.id" 
        :class="['genre-btn', { active: genre === g.id }]"
      >
        {{ g.name.toUpperCase() }}
      </button>
    </div>

    <div class="grid">
      <div v-for="m in filtered" :key="m.id" @click="$router.push('/movie/'+m.id)" class="card">
        <img :src="'https://image.tmdb.org/t/p/w500'+m.poster_path" :alt="m.title" />
        <h3>{{ m.title }}</h3>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Header from '@/components/Header.vue'

const route = useRoute()
const movies = ref([])
const genres = ref([])
const genre = ref(null)

onMounted(async () => {
  const key = import.meta.env.VITE_TMDB_API_KEY
  const [pop, gen] = await Promise.all([
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=es-ES`).then(r => r.json()),
    fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${key}&language=es-ES`).then(r => r.json())
  ])
  movies.value = pop.results
  genres.value = gen.genres
})

const filtered = computed(() => {
  let list = movies.value
  if (route.query.q) {
    const q = route.query.q.toString().toLowerCase()
    list = list.filter(m => m.title.toLowerCase().includes(q))
  }
  if (genre.value) {
    list = list.filter(m => m.genre_ids.includes(genre.value))
  }
  return list
})
</script>