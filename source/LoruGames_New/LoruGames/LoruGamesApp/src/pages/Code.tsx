import { Button, Form, Input, Typography } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { history, Link } from 'umi';

export default () => {
  const { t } = useTranslation();
  const [fields, setFields] = useState([{ name: ['code'], value: '' }]);
  return (
    <div style={{ paddingTop: '10vh', textAlign: 'center' }}>


      {/* <Typography.Title style={{ color: '#e6fffb' }} level={1}>
            Loru Games

          </Typography.Title> */}
      <Link to="/">
        <img alt="Loru Games" src="/logo.svg" style={{ width: 256 }} />
        {/* <span className={styles.title}>Loru Games</span> */}
      </Link>
      {/* <Typography.Title style={{ paddingTop: '5vh', color: '#e6fffb' }} level={2}>
        Syötä ryhmäsi koodi
      </Typography.Title> */}
      <Form
        fields={fields}
        onFieldsChange={(changedFields, allFields) => {
          allFields[0].value = allFields[0].value.toUpperCase();
          setFields(allFields);
        }}
        onFinish={(o) => history.push(`/groups/${o.code}/join`)}
      >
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
        <Form.Item>
          <Button
            htmlType="submit"
            type="primary"
            style={{
              maxWidth: '100%',
              width: 'auto',
              borderRadius: 8,
              backgroundColor: '#ffec3d',
              color: '#002329',
              height: 56,
            }}
          >
            <Typography.Text
              strong
              style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}
            >
              {t('menu.lorug.join')}
            </Typography.Text>
          </Button>

          
        </Form.Item>
      </Form>
      <Button onClick={()=>history.push('/portal')} title={t('menu.lorug.teacherportal')} > {t('menu.lorug.teacherportal')} </Button>
    </div>
  );
};
