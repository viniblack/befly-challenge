import { useParams } from 'react-router-dom'
import { useHotelDetail } from '../hooks/useHotelDetail'
import { Card, Col, Row, Spin, Typography, Button } from 'antd'
import HotelImage from '../components/HotelImage'
import HotelInfo from '../components/HotelInfo'
import HotelRatings from '../components/HotelRatings'
import HotelActions from '../components/HotelActions'

const { Text } = Typography

const HotelDetailPage = () => {
  const { place_id } = useParams()
  const { hotel, loading, error } = useHotelDetail(place_id)

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
        <Spin size="large" />
      </div>
    )
  }

  if (error || !hotel) {
    return (
      <div style={{ textAlign: 'center', marginTop: 100 }}>
        <Text>Hotel não encontrado.</Text>
        <Button type="primary" onClick={() => history.back()} style={{ marginTop: 16 }}>
          Voltar
        </Button>
      </div>
    )
  }

  return (
    <Card
      style={{
        margin: 24,
        borderRadius: 12,
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.05)',
        padding: 24,
        maxWidth: 1100,
        marginInline: 'auto'
      }}
    >
      <Row gutter={[24, 24]} align="top">
        <Col xs={24} md={8}>
          <HotelImage />
        </Col>
        <Col xs={24} md={16}>
          <HotelInfo hotel={hotel} />
          <HotelRatings hotel={hotel} />
          <HotelActions hotel={hotel} />
        </Col>
      </Row>
    </Card>
  )
}

export default HotelDetailPage
