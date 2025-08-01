import { Col, Row } from 'antd'
import { useState } from 'react'
import { useHotels } from '../hooks/useHotels'
import { useHotelFilters } from '../hooks/useHotelFilters'
import HotelsTable from '../components/HotelsTable'
import type { Hotel } from '../lib/http/hotelAPI'
import type { TableColumnsType } from 'antd'

const HotelsPage = () => {
  const [filters, setFilters] = useState({ name: '', city: '', country: '', rating: '' })
  const [currentPage, setCurrentPage] = useState(1)
  const [limit, setLimit] = useState(10)

  const { hotels, total, loading } = useHotels(filters, currentPage, limit)
  const { cityFilters, countryFilters, ratingFilters, nameFilters } = useHotelFilters()

  const columns: TableColumnsType<Hotel> = [
    {
      title: 'Nome',
      dataIndex: 'nome_hotel_auxiliar',
      key: 'nome',
      filters: nameFilters,
      onFilter: (value, record) => record.nome_hotel_auxiliar === value,
    },
    {
      title: 'Cidade',
      dataIndex: 'municipio_fornecedor_auxiliar',
      key: 'cidade',
      filters: cityFilters,
      onFilter: (value, record) => record.municipio_fornecedor_auxiliar === value,
      responsive: ['sm'],
    },
    {
      title: 'País',
      dataIndex: 'pais_fornecedor_auxiliar',
      key: 'pais',
      filters: countryFilters,
      onFilter: (value, record) => record.pais_fornecedor_auxiliar === value,
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      filters: ratingFilters,
      onFilter: (value, record) => record.rating === value,
      responsive: ['sm'],
    },
    {
      title: 'Detalhes',
      key: 'detalhes',
      render: (_, record) => <a href={`/hotels/${record.place_id}`}>Ver Detalhes</a>,
    },
  ]

  const handleFilterChange = (filtersFromTable: {
    nome: string[] | undefined;
    cidade: string[] | undefined;
    pais: string[] | undefined;
    rating: string[] | undefined
  }) => {
    setFilters({
      name: (filtersFromTable.nome as string[] | undefined)?.[0] || '',
      city: (filtersFromTable.cidade as string[] | undefined)?.[0] || '',
      country: (filtersFromTable.pais as string[] | undefined)?.[0] || '',
      rating: (filtersFromTable.rating as string[] | undefined)?.[0] || '',
    })
  }

  return (
    <Row>
      <Col>
        <h2>Lista de Hotéis</h2>
        <HotelsTable
          loading={loading}
          data={hotels}
          columns={columns}
          total={total}
          currentPage={currentPage}
          limit={limit}
          onPageChange={(page, pageSize) => {
            setCurrentPage(page)
            setLimit(pageSize)
          }}
          onFilterChange={handleFilterChange}
        />
      </Col>
    </Row>
  )
}

export default HotelsPage
