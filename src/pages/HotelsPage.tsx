import { Button, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'

const { Title, Paragraph } = Typography

export default function HotelsPage() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    sessionStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div style={{ maxWidth: 600, margin: '50px auto' }}>
      <Title level={2}>Hotéis</Title>
      <Paragraph>Bem-vindo à página protegida de hotéis.</Paragraph>
      <Button type="default" onClick={handleLogout}>
        Sair
      </Button>
    </div>
  )
}
