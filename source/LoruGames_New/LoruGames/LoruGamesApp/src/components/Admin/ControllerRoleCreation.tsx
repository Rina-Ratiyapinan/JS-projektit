import React from 'react';
import { Form, Input, Button, Card, notification } from 'antd';
import request from '@/utils/request';

export default () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    // console.log(values);
    request.post('/api/users/controller', { data: values }).then((r) => {
      if (r == 'Updated') {
        notification.success({
          message: <>Authority swapped successfully!</>,
        });
      } else if (r == 'Redundant')
        notification.info({
          message: <>Can't lower authority or set same</>,
        });
      else if (r == 'NoDomain')
        notification.info({
          message: <>User missing domain assosiation</>,
        });
      else
        notification.error({
          message: <>Server failed to complete action</>,
        });
    });
  };

  return (
    <Card title="Aseta rooli Super Adminin  ('controller')">
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Form.Item
          name="controllerEmail"
          label="Sähköpostiosoite"
          rules={[{ required: true, type: 'email' }]}
        >
          <Input placeholder="example@email.com" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" danger htmlType="submit">
            Aseta Rooli
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};
