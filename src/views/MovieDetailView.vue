<template>
  <div class="container">
    <Header />
    <div v-if="movie" class="detail">
      <img :src="'https://image.tmdb.org/t/p/w780'+movie.poster_path" />
      <div>
        <h1 style="font-size:40px; margin-bottom:20px;">{{ movie.title }}</h1>
        <p><strong>Año:</strong> {{ movie.release_date?.split('-')[0] }}</p>
        <p><strong>Puntuación:</strong> {{ movie.vote_average?.toFixed(1) }}/10</p>
        <p style="margin:20px 0; line-height:1.8; font-size:18px;">{{ movie.overview }}</p>
        <button @click="store.toggle(movie)" class="btn">
          {{ store.isFavorite(movie.id) ? 'Quitar de favoritos' : 'Agregar a favoritos' }}
        </button>
        <router-link to="/" style="margin-left:20px; color:#e50914;">← Volver al inicio</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import Header from '@/components/Header.vue'
import { useFavoritesStore } from '@/stores/favorites'

const route = useRoute()
const movie = ref(null)
const store = useFavoritesStore()

onMounted(async () => {
  const key = import.meta.env.VITE_TMDB_API_KEY
  const res = await fetch(`https://api.themoviedb.org/3/movie/${route.params.id}?api_key=${key}&language=es-ES`)
  movie.value = await res.json()
})
</script>