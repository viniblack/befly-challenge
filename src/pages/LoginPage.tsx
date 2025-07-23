import { useNavigate } from 'react-router-dom'
import { Button, Form, Input, Typography } from 'antd'
import type { LoginSchema } from '../lib/validations'
import { useAuth } from '../lib/http/useAuth'

const { Title } = Typography

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const onFinish = async (data: LoginSchema) => {
    try {
      await login(data)
      navigate('/hotels')
    } catch (error) {
      alert(error)
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '100px auto' }}>
      <Title level={2}>Login</Title>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="username" label="Usuário" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="password" label="Senha" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Entrar
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}
