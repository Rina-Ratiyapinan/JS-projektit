import { Button, Layout, Modal, Typography } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getLocale, history } from 'umi';

import { LeftOutlined, RightOutlined } from '@ant-design/icons';

export default () => {
  const { t } = useTranslation();
  const selectedLang = window.utils.findProperLanguage(getLocale());
  const dpaLink = `${window.urls.storagePDF}${selectedLang}_DPA.pdf`;

  const [modalVisible, setModalVisible] = useState(true);

  // useEffect(() => {
  //   var response = await fetch(document.getElementById('embedTag').src);
  // }, []);

  const dpaFallback = t('pdf-fallback.dpa');
  return (
    <>
      <Layout style={{ height: '100%', justifyContent: 'center', alignItems: 'center' }}>
        <Button
          size="large"
          type="primary"
          style={{
            width: 320,
            borderRadius: 8,
            color: '#002329',
            height: 56,
          }}
          onClick={() => setModalVisible(true)}
        >
          <Typography.Text strong style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}>
            {t('dpa.title')}
          </Typography.Text>
        </Button>
        <Modal
          width="900px"
          style={{ top: 8 }}
          styles={{
            body: {
              height:
                window.innerHeight > 400 ? window.innerHeight - (18 * 4 + 56 + 20 + 16) : '100%',
              padding: 0,
            },
          }}
          title={t('dpa.title')}
          open={modalVisible}
          onOk={() => setModalVisible(false)}
          onCancel={() => setModalVisible(false)}
          footer={
            <Button
              size="large"
              type="primary"
              style={{
                width: 320,
                borderRadius: 8,
                color: '#002329',
                height: 56,
              }}
              onClick={() => {
                localStorage.setItem(window.fix.dpaAccepted, 'true');
                history.replace('/portal/student-management');
              }}
            >
              <Typography.Text
                strong
                style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}
              >
                <RightOutlined />
                {t('app.settings.accept')}
                <LeftOutlined />
              </Typography.Text>
            </Button>
          }
        >
          <object type="application/pdf" height="100%" width="100%" data={dpaLink}>
            <div style={{ overflowY: 'scroll', height: '100%' }}>
              <Typography.Text
                style={{
                  width: '100%',
                  color: '#00474f',
                  fontSize: 'xx-large',
                  whiteSpace: 'pre-wrap',
                }}
              >
                <a target="_blank" href={dpaLink} rel="noreferrer">
                  {'> Download PDF Document <'}
                </a>
              </Typography.Text>
              <br />
              <Typography.Text
                style={{
                  width: '100%',
                  color: '#00474f',
                  fontSize: 'medium',
                  whiteSpace: 'pre-wrap',
                }}
              >
                <div
                  dangerouslySetInnerHTML={{
                    __html: dpaFallback,
                  }}
                />
              </Typography.Text>
            </div>
          </object>
        </Modal>
      </Layout>
    </>
  );
};
