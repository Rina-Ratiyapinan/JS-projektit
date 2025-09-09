// import { Header } from 'antd/es/layout/layout';
import React, { useEffect, useState } from 'react';

// import { useTranslation } from 'react-i18next';
import { Button, Input, Form } from 'antd';
import { Link } from 'umi';

import request from '@/utils/request';
import { Typography } from 'antd';
import SingleGameFeedback from './Games/SingleGameFeedback';
import { useTranslation } from 'react-i18next';

const HelsinkiKontti2023 = () => {
  const [groupInfo, setGroupInfo] = useState({});
  const [groupFound, setGroupFound] = useState(false);

  window.utils.isDemoOverride = true;
  const [fields, setFields] = useState([{ name: ['code'], value: '' }]);

  const fetchDataFromServer = async (code: string) => {
    //console.log('koodi on:', code)
    try {
      const response = await request.get(`api/groups/${code}/info`);
      // Parse and store statistics to stasData
      setGroupInfo(response);
    } catch (e) {}
  };

  useEffect(() => {
    if (groupInfo.id) setGroupFound(true);
  }, [groupInfo]);

  return (
    <div style={{ paddingTop: '0vh', textAlign: 'center' }}>
      {!groupFound ? (
        <>
          <Link to="/">
            <img alt="Loru Games" src="/logo.svg" style={{ width: 256, paddingTop: '10vh' }} />
          </Link>
          <Form
            fields={fields}
            onFieldsChange={(changedFields, allFields) => {
              allFields[0].value = allFields[0].value.toUpperCase();
              setFields(allFields);
            }}
            onFinish={(code) => fetchDataFromServer(code.code)}
          >
            <Form.Item
              name="code"
              rules={[
                {
                  required: true,
                  message: 'kirjoita koodi',
                },
              ]}
            >
              <Input
                size="large"
                placeholder="kirjoita koodi"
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
                  backgroundColor: window.colors.blue,
                  color: window.colors.blue,
                  height: 56,
                }}
              >
                <Typography.Text
                  strong
                  style={{ width: '100%', color: 'white', fontSize: 'x-large' }}
                >
                  Avaa pelit
                </Typography.Text>
              </Button>
            </Form.Item>
          </Form>
        </>
      ) : (
        <>
          <SingleGameFeedback groupInfo={groupInfo}></SingleGameFeedback>
        </>
      )}
    </div>
  );
};

export default HelsinkiKontti2023;
