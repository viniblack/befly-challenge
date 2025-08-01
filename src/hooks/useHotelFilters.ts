import { useState, useEffect } from 'react'
import hotelAPI from '../lib/http/hotelAPI'

export const useHotelFilters = () => {
  const [cityFilters, setCityFilters] = useState([])
  const [countryFilters, setCountryFilters] = useState([])
  const [ratingFilters, setRatingFilters] = useState([])
  const [nameFilters, setNameFilters] = useState([])

  useEffect(() => {
    const loadFilters = async () => {
      const allCountries = new Set<string>()
      const allCities = new Set<string>()
      const allRatings = new Set<string>()
      const allNames = new Set<string>()

      let offset = 0
      let hasMore = true
      const limit = 50

      while (hasMore) {
        try {
          const response = await hotelAPI.getHotels({ limit, offset })
          const hotels = response.data

          hotels.forEach(hotel => {
            if (hotel.pais_fornecedor_auxiliar) allCountries.add(hotel.pais_fornecedor_auxiliar)
            if (hotel.municipio_fornecedor_auxiliar) allCities.add(hotel.municipio_fornecedor_auxiliar)
            if (hotel.rating) allRatings.add(hotel.rating)
            if (hotel.nome_hotel_auxiliar) allNames.add(hotel.nome_hotel_auxiliar)
          })

          hasMore = response.pagination.hasMore
          offset += limit
        } catch (err) {
          console.error('Erro ao carregar filtros:', err)
          break
        }
      }

      const format = (arr: string[]) => arr.sort().map(val => ({ text: val, value: val }))
      setCountryFilters(format([...allCountries]))
      setCityFilters(format([...allCities]))
      setRatingFilters(format([...allRatings]))
      setNameFilters(format([...allNames]))
    }

    loadFilters()
  }, [])

  return { cityFilters, countryFilters, ratingFilters, nameFilters }
}
