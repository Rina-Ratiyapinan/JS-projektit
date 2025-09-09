import React, { useState } from 'react';
import { Form, Input, Button, Select, Card, notification } from 'antd';
import request from '@/utils/request';

const { Option } = Select;

export default () => {
  const [form] = Form.useForm();
  const [lastGenLink, setLastGenLink] = useState('');
  const [refreshState, setRefreshState] = useState(null); // INFO used to rerender view

  const onFinish = (values) => {
    // console.log(values);
    request.post('/api/license/create', { data: values }).then((r) => {
      if (r._id) {
        const link = window.document.location.origin + '/portal/' + r._id + '/join';
        navigator.clipboard.writeText(link);
        notification.success({
          message: (
            <>
              Linkki kopioitu: <a href={link}>{link}</a>
            </>
          ),
        });
        setLastGenLink(link);
      } else setLastGenLink('Jokin Meni Pieleen');
    });
  };

  return (
    <Card title="Lisenssin luonti">
      <Form layout="vertical" form={form} name="control-hooks" onFinish={onFinish}>
        <Form.Item
          name="purchaserEmail"
          label="Ostajan Sähköposti (valinnainen, ei käytetä vielä mihinkään)"
          rules={[{ required: false, type: 'email' }]}
        >
          <Input placeholder="example@email.com" />
        </Form.Item>
        <Form.Item
          name="description"
          label="Lisätiedot (valinnainen, esim. koulun nimi, muu tieto mikä voisi olla tärkeä myöhemmässä vaiheessa)"
          rules={[{ required: false, type: 'string' }]}
        >
          <Input
            placeholder="esim.
          Koulun nimi"
          />
        </Form.Item>
        <Form.Item
          name="seats"
          label="Opettajien paikkojen määrä"
          rules={[{ required: true }]}
          initialValue={1}
        >
          <Input type="number" />
        </Form.Item>
        <Form.Item name="licenseType" label="Lisensin tyyppi" rules={[{ required: true }]}>
          <Select onChange={() => setRefreshState({})} placeholder="Valitse lisensin tyyppi">
            <Option value="trial">trial (14d)</Option>
            <Option value="monthly">monthly (30d)</Option>
            <Option value="yearly">yearly (365d)</Option>
            <Option value="other">other</Option>
          </Select>
        </Form.Item>
        <Form.Item
          noStyle
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.licenseType !== currentValues.licenseType
          }
        >
          {({ getFieldValue }) => {
            return getFieldValue('licenseType') === 'other' ? (
              <Form.Item
                name="licenseDaysActive"
                label="Lisenssin kesto päivinä"
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
            ) : null;
          }}
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Luo ja Kopioi Linkki
          </Button>
        </Form.Item>
      </Form>
      {lastGenLink ? (
        <>
          Viimeisin Generöity linkki: <a href={lastGenLink}>{lastGenLink}</a>
        </>
      ) : null}
    </Card>
  );
};
