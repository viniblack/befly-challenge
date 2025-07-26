import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  Card,
  Spin,
  Button,
  Typography,
  Row,
  Col,
  Tag,
  Divider
} from 'antd'
import {
  EnvironmentOutlined,
  PhoneOutlined
} from '@ant-design/icons'
import hotelAPI, { type Hotel } from '../lib/http/hotelAPI'

const { Title, Text, Paragraph, Link } = Typography

const HotelDetailPage = () => {
  const { place_id } = useParams()
  const navigate = useNavigate()
  const [hotel, setHotel] = useState<Hotel | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!place_id) return

    const fetchHotel = async () => {
      try {
        const response = await hotelAPI.getHotelDetails(place_id)
        setHotel(response)
      } catch (error) {
        console.error('Erro ao buscar hotel:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchHotel()
  }, [place_id])

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
        <Spin size="large" />
      </div>
    )
  }

  if (!hotel) {
    return (
      <div style={{ textAlign: 'center', marginTop: 100 }}>
        <Text>Hotel não encontrado.</Text>
        <Button type="primary" onClick={() => navigate(-1)} style={{ marginTop: 16 }}>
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
        {/* Imagem do hotel */}
        <Col xs={24} md={8}>
          <img
            src="https://picsum.photos/500/400"
            alt="Foto do hotel"
            style={{ width: '100%', borderRadius: 8 }}
          />
        </Col>

        {/* Dados do hotel */}
        <Col xs={24} md={16}>
          <Row justify="space-between" align="middle" wrap>
            <Col>
              <Title level={3} style={{ marginBottom: 0 }}>
                {hotel.nome_hotel_auxiliar}
              </Title>
              <Text type="secondary">
                <EnvironmentOutlined /> {hotel.endereco_logradouro_auxiliar}, {hotel.municipio_fornecedor_auxiliar}, {hotel.pais_fornecedor_auxiliar}
              </Text>
            </Col>
            <Col>
              <Tag color="gold" style={{ fontSize: 16 }}>
                {hotel.rating} ★
              </Tag>
            </Col>
          </Row>

          <Divider style={{ margin: '16px 0' }} />

          <Row gutter={[16, 16]}>
            <Col xs={12} sm={6}>
              <Text strong>Nota geral:</Text>
              <Paragraph>{hotel.rating}</Paragraph>
            </Col>
            <Col xs={12} sm={6}>
              <Text strong>Conforto:</Text>
              <Paragraph>{hotel.rating_conforto}</Paragraph>
            </Col>
            <Col xs={12} sm={6}>
              <Text strong>Limpeza:</Text>
              <Paragraph>{hotel.rating_limpeza}</Paragraph>
            </Col>
            <Col xs={12} sm={6}>
              <Text strong>Localização:</Text>
              <Paragraph>{hotel.rating_localizacao}</Paragraph>
            </Col>
          </Row>

          <Row>
            <Col>
              <Text strong>Avaliações:</Text> {parseInt(hotel.reviews)} avaliações
            </Col>
          </Row>

          <Row style={{ marginTop: 16 }}>
            <Col>
              <Text strong>
                <PhoneOutlined /> Telefone:
              </Text>{' '}
              <Text>{hotel.telefone_fornecedor_auxiliar}</Text>
            </Col>
          </Row>

          <Row style={{ marginTop: 24, justifyContent: 'space-between'}}>
            {hotel.bookingUrl && (
              <Col>
                <Link
                  href={hotel.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    background: '#52c41a',
                    color: 'white',
                    padding: '8px 16px',
                    borderRadius: 6,
                    fontWeight: 500,
                    display: 'inline-block'
                  }}
                >
                  Ver oferta no Booking
                </Link>
              </Col>
            )}
            <Col>
              <Button onClick={() => navigate(-1)} size="large">
                Voltar
              </Button>
            </Col>
          </Row>
        </Col>
      </Row>
    </Card>
  )
}

export default HotelDetailPage
