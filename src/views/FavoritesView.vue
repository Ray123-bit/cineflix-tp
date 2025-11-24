<template>
  <div class="container">
    <Header />
    <h1 style="font-size:36px; margin:30px 0;">Mis Favoritos</h1>
    <div v-if="store.list.length === 0" style="text-align:center; padding:100px; font-size:24px; opacity:0.6;">
      No tienes películas favoritas aún
    </div>
    <div class="grid">
      <div v-for="m in store.list" :key="m.id" @click="$router.push('/movie/'+m.id)" class="card">
        <img :src="'https://image.tmdb.org/t/p/w500'+m.poster_path" />
        <h3>{{ m.title }}</h3>
      </div>
    </div>
  </div>
</template>

<script setup>
import Header from '@/components/Header.vue'
import { useFavoritesStore } from '@/stores/favorites'
const store = useFavoritesStore()
</script>