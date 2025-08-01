import { Col, Row, Typography, Tag, Divider } from 'antd'
import { EnvironmentOutlined } from '@ant-design/icons'
import type { Hotel } from '../../lib/http/hotelAPI'

const { Title, Text } = Typography

type Props = {
  hotel: Hotel
}

const HotelInfo = ({ hotel }: Props) => (
  <>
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
  </>
)

export default HotelInfo
