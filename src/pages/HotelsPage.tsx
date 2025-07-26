import { Table } from 'antd'
import type { TableColumnsType } from 'antd'
import { useEffect, useState } from 'react'
import hotelAPI from '../lib/http/hotelAPI'
import type { Hotel } from '../lib/http/hotelAPI'

const HotelsPage = () => {
  const [hotels, setHotels] = useState<Hotel[]>([])
  const [loading, setLoading] = useState(false)

  const [cityFilters, setCityFilters] = useState<{ text: string; value: string }[]>([])
  const [countryFilters, setCountryFilters] = useState<{ text: string; value: string }[]>([])
  const [ratingFilters, setRatingFilters] = useState<{ text: string; value: string }[]>([])
  const [nameFilters, setNameFilters] = useState<{ text: string; value: string }[]>([])
  const [filters, setFilters] = useState({ name: '', city: '', country: '', rating: '' })
  const [total, setTotal] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const offset = (currentPage - 1) * limit


  const loadHotels = async () => {
    setLoading(true)
    try {
      const response = await hotelAPI.getHotels({ limit, offset, ...filters })
      const hotelList: Hotel[] = response.data
      setHotels(hotelList)
      setTotal(response.pagination.total)
    } catch (err) {
      console.error('Erro ao buscar hotéis:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadAllFilters = async () => {
    const allCountries = new Set<string>()
    const allCities = new Set<string>()
    const allRatings = new Set<string>()
    const allNames = new Set<string>()

    let offset = 0
    let hasMore = true
    const localLimit = 50

    while (hasMore) {
      try {
        const response = await hotelAPI.getHotels({ limit: localLimit, offset })
        const hotels = response.data

        hotels.forEach(hotel => {
          if (hotel.pais_fornecedor_auxiliar) allCountries.add(hotel.pais_fornecedor_auxiliar)
          if (hotel.municipio_fornecedor_auxiliar) allCities.add(hotel.municipio_fornecedor_auxiliar)
          if (hotel.rating) allRatings.add(hotel.rating)
          if (hotel.nome_hotel_auxiliar) allNames.add(hotel.nome_hotel_auxiliar)
        })

        hasMore = response.pagination.hasMore
        offset += localLimit
      } catch (err) {
        console.error('Erro ao carregar filtros globais:', err)
        break
      }
    }

    const sortedCountries = [...allCountries].sort((a, b) => a.localeCompare(b))
    const sortedCities = [...allCities].sort((a, b) => a.localeCompare(b))
    const sortedRatings = [...allRatings].sort((a, b) => a.localeCompare(b))
    const sortedNames = [...allNames].sort((a, b) => a.localeCompare(b))

    setCountryFilters(sortedCountries.map(c => ({ text: c, value: c })))
    setCityFilters(sortedCities.map(c => ({ text: c, value: c })))
    setRatingFilters(sortedRatings.map(r => ({ text: r, value: r })))
    setNameFilters(sortedNames.map(n => ({ text: n, value: n })))
  }

  useEffect(() => {
    loadHotels()
  }, [currentPage, filters])

  useEffect(() => {
    loadAllFilters()
  }, [])

  const columns: TableColumnsType<Hotel> = [
    {
      title: 'Nome',
      dataIndex: 'nome_hotel_auxiliar',
      key: 'nome',
      filters: nameFilters,
      filterSearch: true,
      filterMode: 'tree',
      onFilter: (value, record) => record.nome_hotel_auxiliar === value,
    },
    {
      title: 'Cidade',
      dataIndex: 'municipio_fornecedor_auxiliar',
      key: 'cidade',
      filters: cityFilters,
      filterSearch: true,
      filterMode: 'tree',
      onFilter: (value, record) => record.municipio_fornecedor_auxiliar === value,
    },
    {
      title: 'País',
      dataIndex: 'pais_fornecedor_auxiliar',
      key: 'pais',
      filters: countryFilters,
      filterSearch: true,
      filterMode: 'tree',
      onFilter: (value, record) => record.pais_fornecedor_auxiliar === value,
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      filters: ratingFilters,
      filterSearch: true,
      filterMode: 'tree',
      onFilter: (value, record) => record.rating === value,
    },
    {
      title: 'Detalhes',
      key: 'detalhes',
      render: (_, record) => (
        <a href={`/hotels/${record.place_id}`}>Ver Detalhes</a>
      ),
    },
  ]

  return (
    <div style={{ padding: 24 }}>
      <h2>Lista de Hotéis</h2>
      <Table
        rowKey="place_id"
        loading={loading}
        dataSource={hotels}
        columns={columns}
        pagination={{
          total,
          current: currentPage,
          pageSize: limit,
          onChange: setCurrentPage,
        }}
        onChange={(pagination, filtersFromTable) => {
          setFilters((prev) => ({
            ...prev,
            name: (filtersFromTable.nome as string[] | undefined)?.[0] || '',
            city: (filtersFromTable.cidade as string[] | undefined)?.[0] || '',
            country: (filtersFromTable.pais as string[] | undefined)?.[0] || '',
            // rating: (filtersFromTable.rating as string[] | undefined)?.[0] || '',
          }));

          setCurrentPage(pagination.current || 1);
          setLimit(pagination.pageSize || 10);
        }}
      />

    </div>
  )
}

export default HotelsPage
