// src/services/api.js
import axios from 'axios'

// Fake API: JSONPlaceholder
// Anggap posts = missions luar angkasa
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
})

export async function getMissions() {
  const response = await api.get('/posts', {
    params: {
      _limit: 6,
    },
  })
  return response.data
}

export async function addMissionApi(mission) {
  const response = await api.post('/posts', {
    ...mission,
    userId: 1,
  })
  return response.data
}

export async function updateMissionApi(id, mission) {
  const response = await api.put(`/posts/${id}`, {
    ...mission,
    userId: 1,
  })
  return response.data
}

export async function deleteMissionApi(id) {
  await api.delete(`/posts/${id}`)
}
