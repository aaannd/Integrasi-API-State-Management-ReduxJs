// src/features/missionsSlice.js
import { createSlice } from '@reduxjs/toolkit'

const missionsSlice = createSlice({
  name: 'missions',
  initialState: {
    items: [], // list mission
  },
  reducers: {
    setMissions(state, action) {
      state.items = action.payload
    },
    addMission(state, action) {
      state.items.unshift(action.payload)
    },
    updateMission(state, action) {
      const updated = action.payload
      const index = state.items.findIndex(m => m.id === updated.id)
      if (index !== -1) {
        state.items[index] = updated
      }
    },
    deleteMission(state, action) {
      const id = action.payload
      state.items = state.items.filter(m => m.id !== id)
    },
  },
})

export const { setMissions, addMission, updateMission, deleteMission } = missionsSlice.actions
export default missionsSlice.reducer
