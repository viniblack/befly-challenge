import { useEffect, useState } from 'react'
import hotelAPI, { type Hotel } from '../lib/http/hotelAPI'

export const useHotelDetail = (place_id?: string) => {
  const [hotel, setHotel] = useState<Hotel | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!place_id) return

    const fetchHotel = async () => {
      setLoading(true)
      try {
        const response = await hotelAPI.getHotelDetails(place_id)
        setHotel(response)
      } catch (err) {
        console.error('Erro ao buscar hotel:', err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchHotel()
  }, [place_id])

  return { hotel, loading, error }
}
