import './App.css'
import { useState } from "react";
import { Button, Form, Input, Card, Typography } from 'antd';


export default function App() {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [submitData, setSubmitData] = useState(null);

  const onFinish = () => {
    setSubmitData({ name, desc });
    setName('');
    setDesc('');
  };

  return (
    <div style={{ maxWidth: 720, margin: '24px auto', padding: '0 16px' }}>
      <Typography level={2} style={{ marginBottom: 24 }}>
        Форма с использованием Ant Design
      </Typography>

      <Form layout="vertical" onFinish={onFinish} autoComplete="off">
        <Form.Item label="Имя">
          <Input
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </Form.Item>

        <Form.Item label="Описание">
          <Input
            placeholder="Description"
            value={desc}
            onChange={(event) => setDesc(event.target.value)}
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Отправить
          </Button>
        </Form.Item>
      </Form>

      {submitData && (
        <Card style={{ marginTop: 24 }}>
          <Typography.Title level={4} style={{ marginBottom: 16 }}>
            Отправленные данные:
          </Typography.Title>
          <p><Typography.Text strong>Имя:</Typography.Text> {submitData.name || '—'}</p>
          <p><Typography.Text strong>Описание:</Typography.Text> {submitData.desc || '—'}</p>
        </Card>
      )}
    </div>
  );
}