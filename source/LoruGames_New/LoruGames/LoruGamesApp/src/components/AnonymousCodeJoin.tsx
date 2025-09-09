import { Button, Form, Input, Row, Typography } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'umi';

export default () => {
  const { t } = useTranslation();
  const [fields, setFields] = useState([{ name: ['code'], value: '' }]);
  return (
    <Form
      style={{ paddingTop: 20 }}
      fields={fields}
      onFieldsChange={(changedFields, allFields) => {
        allFields[0].value = allFields[0].value.toUpperCase();
        setFields(allFields);
      }}
      onFinish={(o) => {
        history.push(`/play/?groupCode=${o.code}`);
      }}
    >
      <Row type="flex" justify="center">
        <Form.Item
          name="code"
          rules={[
            {
              required: true,
              message: t('menu.lorug.join.groupcode'),
            },
          ]}
        >
          <Input
            size="large"
            placeholder={t('menu.lorug.join.groupcode.placeholder')}
            spellCheck="false"
            autoCorrect="false"
            autoFocus
            style={{
              width: 320,
              marginTop: 24,
              textAlign: 'center',
              fontSize: 'x-large',
              borderRadius: 8,
            }}
          />
        </Form.Item>
      </Row>
      <Form.Item>
        <Button
          htmlType="submit"
          type="primary"
          style={{
            width: 320,
            borderRadius: 8,
            backgroundColor: '#ffec3d',
            color: '#002329',
            height: 56,
          }}
        >
          <Typography.Text strong style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}>
            Play Games!
            {/* {t( 'menu.lorug.join' )} */}
          </Typography.Text>
        </Button>
      </Form.Item>
    </Form>
  );
};
