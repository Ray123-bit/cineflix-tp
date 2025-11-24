import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    favorites: JSON.parse(localStorage.getItem('mis-favoritos') || '[]')
  }),
  actions: {
    toggle(movie) {
      const i = this.favorites.findIndex(m => m.id === movie.id)
      if (i === -1) this.favorites.push(movie)
      else this.favorites.splice(i, 1)
      localStorage.setItem('mis-favoritos', JSON.stringify(this.favorites))
    },
    isFavorite(id) {
      return this.favorites.some(m => m.id === id)
    }
  },
  getters: {
    list: state => state.favorites
  }
})