import { useState, useEffect } from 'react'
import hotelAPI from '../lib/http/hotelAPI'
import type { Hotel } from '../lib/http/hotelAPI'

export const useHotels = (filters, currentPage: number, limit: number) => {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchHotels = async () => {
      setLoading(true)
      try {
        const offset = (currentPage - 1) * limit
        const response = await hotelAPI.getHotels({ limit, offset, ...filters })
        setHotels(response.data)
        setTotal(response.pagination.total)
      } catch (err) {
        console.error('Erro ao buscar hotéis:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchHotels()
  }, [filters, currentPage, limit])

  return { hotels, total, loading }
}
