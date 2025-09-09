import React from 'react';
import { Button, Form, Input, Popconfirm, notification } from 'antd';
import request from '@/utils/request';

const AnonymizeForm = () => {
  const [form] = Form.useForm();
  const onFinish = (values: any) => {
    form.resetFields();
    request.post('/api/users/anonymize', { data: values }).then((r) => {
      if (r == 'ok') {
        notification.success({
          message: <>Tiedot anonymisoitu</>,
        });
      } else
        notification.error({
          message: <>Server failed to complete action {r}</>,
        });
    });
  };

  const handleConfirm = () => {
    form.submit(); // Submit the form when confirmed
  };

  return (
    <>
      <Form form={form} onFinish={onFinish}>
        <Form.Item name="gsuiteDomain" label="GsuiteDomain">
          <Input placeholder="sähköpostin  loppuosa" />
        </Form.Item>

        <Form.Item>
          <Popconfirm
            onConfirm={handleConfirm}
            title="OLETKO VARMA ETTÄ HALUAT ANONYMISOIDA TIEDOT?? TÄTÄ EI VOI PERUUTTAA"
          >
            <Button danger> Anonymisoi </Button>
          </Popconfirm>
        </Form.Item>
      </Form>
    </>
  );
};

export default AnonymizeForm;
