import { Table } from 'antd'
import type { TableColumnsType } from 'antd'
import type { Hotel } from '../lib/http/hotelAPI'

type HotelsTableProps = {
  loading: boolean
  data: Hotel[]
  columns: TableColumnsType<Hotel>
  total: number
  currentPage: number
  limit: number
  onPageChange: (page: number, pageSize: number) => void
  onFilterChange: (filters) => void
}

const HotelsTable = ({
  loading,
  data,
  columns,
  total,
  currentPage,
  limit,
  onPageChange,
  onFilterChange,
}: HotelsTableProps) => {
  return (
    <Table
      rowKey="place_id"
      loading={loading}
      dataSource={data}
      columns={columns}
      pagination={{
        total,
        current: currentPage,
        pageSize: limit,
        onChange: onPageChange,
      }}
      onChange={(pagination, filtersFromTable) => {
        onFilterChange(filtersFromTable)
        onPageChange(pagination.current || 1, pagination.pageSize || 10)
      }}
    />
  )
}

export default HotelsTable
