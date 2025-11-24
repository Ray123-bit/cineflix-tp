<template>
  <header>
    <div class="container">
     <h1>MIS PELÍCULAS</h1>
      <div>
        <input v-model="search" @input="doSearch" placeholder="Buscar película..." />
        <router-link to="/favorites" style="margin-left:20px; color:#e50914; font-weight:bold;">
          Favoritos ({{ store.list.length }})
        </router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoritesStore } from '@/stores/favorites'

const router = useRouter()
const store = useFavoritesStore()
const search = ref('')

const doSearch = () => {
  router.push({ path: '/', query: { q: search.value } })
}
</script>