import { Button, Col, Row, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import type { Hotel } from '../lib/http/hotelAPI'

const { Text, Link } = Typography

type Props = {
  hotel: Hotel
}

const HotelActions = ({ hotel }: Props) => {
  const navigate = useNavigate()

  return (
    <>
      <Row>
        <Col style={{ marginRight: 10 }}>
          <Text strong>Avaliações:</Text> {parseInt(hotel.reviews)} avaliações
        </Col>
        <Col>
          <Text strong>Telefone: </Text>
          <Text>{hotel.telefone_fornecedor_auxiliar}</Text>
        </Col>
      </Row>

      <Row style={{ marginTop: 24, justifyContent: 'space-between' }}>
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
    </>
  )
}

export default HotelActions
