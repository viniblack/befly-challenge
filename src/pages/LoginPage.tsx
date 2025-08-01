import { useNavigate } from 'react-router-dom'
import { Button, Form, Input, Typography, message, Card } from 'antd'
import { useAuth } from '../lib/http/useAuth'

const { Title } = Typography

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const onFinish = async (values: { username: string; password: string }) => {
    const result = await login(values)
    if (!result) {
      message.error('Usuário ou senha inválidos.')
      return
    }

    navigate('/hotels')
  }

  const onFinishFailed = (errorInfo: unknown) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <Card
      style={{
        width: '25rem',
        backgroundColor: '#2a2a2a',
        borderRadius: '12px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
        padding: '32px',
      }}
    >
      <Title level={2} style={{ color: '#ffffff', textAlign: 'center' }}>
        Login
      </Title>

      <Form layout="vertical" onFinish={onFinish} onFinishFailed={onFinishFailed}>
        <Form.Item
          name="username"
          label={<span style={{ color: '#ffffff' }}>Usuário</span>}
          rules={[
            { required: true, message: 'Usuário é obrigatório' },
            { min: 3, message: 'Usuário deve ter pelo menos 3 caracteres' },
          ]}
        >
          <Input placeholder="Digite seu usuário" />
        </Form.Item>

        <Form.Item
          name="password"
          label={<span style={{ color: '#ffffff' }}>Senha</span>}
          rules={[{ required: true, message: 'Senha é obrigatória' }]}
        >
          <Input.Password placeholder="Digite sua senha" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block style={{ marginTop: 8 }}>
            Entrar
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}
