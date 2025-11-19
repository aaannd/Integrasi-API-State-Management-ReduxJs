// src/hooks/useMissions.js
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setMissions } from '../features/missionsSlice'
import { getMissions } from '../services/api'

export function useMissions() {
  const dispatch = useDispatch()
  const missions = useSelector(state => state.missions.items)

  useEffect(() => {
    async function load() {
      try {
        const data = await getMissions()
        dispatch(setMissions(data))
      } catch (error) {
        console.error('Gagal mengambil missions:', error)
      }
    }

    if (!missions || missions.length === 0) {
      load()
    }
  }, [dispatch, missions])

  return missions
}
