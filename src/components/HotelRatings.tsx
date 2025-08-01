import { Col, Row, Typography } from 'antd'
import type { Hotel } from '../lib/http/hotelAPI'

const { Text, Paragraph } = Typography

type Props = {
  hotel: Hotel
}

const HotelRatings = ({ hotel }: Props) => (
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
)

export default HotelRatings
