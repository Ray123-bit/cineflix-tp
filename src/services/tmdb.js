import axios from 'axios'

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
  }
})

export const popular = () => api.get('/movie/popular')
export const search = q => api.get('/search/movie', { params: { query: q } })
export const detail = id => api.get(`/movie/${id}`)
export const genres = () => api.get('/genre/movie/list')
export const byGenre = g => api.get('/discover/movie', { params: { with_genres: g } })