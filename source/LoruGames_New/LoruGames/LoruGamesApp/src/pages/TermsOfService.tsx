import { Button, Layout, Modal, Typography } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getLocale, history } from 'umi';

import { LeftOutlined, RightOutlined } from '@ant-design/icons';

export default () => {
  const { t } = useTranslation();
  const selectedLang = window.utils.findProperLanguage(getLocale());
  const tosLink = `${window.urls.storagePDF}${selectedLang}_EULA.pdf`;
  const tosFallback = t('pdf-fallback.eula');

  const [modalVisible, setModalVisible] = useState(true);

  // useEffect(() => {
  //   var response = await fetch(document.getElementById('embedTag').src);
  // }, []);

  return (
    <>
      <Layout style={{ height: '100%', justifyContent: 'center', alignItems: 'center' }}>
        <Button
          size="large"
          type="primary"
          style={{
            // width: 320,
            borderRadius: 8,
            color: '#002329',
            height: 56,
          }}
          onClick={() => setModalVisible(true)}
        >
          <Typography.Text strong style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}>
            {t('tos.title')}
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
          title={t('tos.title')}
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
                localStorage.setItem(window.fix.tosAccepted, 'true');
                history.push('/games');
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
          {/* scroll={window.innerHeight > 700 ? { y: window.innerHeight / 2 } : false} */}

          <object type="application/pdf" height="100%" width="100%" data={tosLink}>
            <div
              style={
                { overflowY: 'scroll', height: '100%' }
                // window.innerHeight > 700
                //   ? { height: window.innerHeight / 2, overflowY: 'scroll' }
                //   : {}
              }
            >
              <Typography.Text
                style={{
                  width: '100%',
                  color: '#00474f',
                  fontSize: 'xx-large',
                  whiteSpace: 'pre-wrap',
                }}
              >
                <a target="_blank" href={tosLink} rel="noreferrer">
                  {'> Download Document as PDF <'}{' '}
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
                    __html: tosFallback,
                  }}
                />
              </Typography.Text>
            </div>
          </object>

          {/* <embed
            type="application/pdf"
            frameBorder="0"
            scrolling="auto"
            height="100%"
            width="100%"
            src="https://storage.googleapis.com/loruplay/Palvelunkayttoehdot.pdf"
          /> */}

          {/* <div
            style={
              { width: '100%', height: '100%', overflowY: 'scroll' }
              // window.innerHeight > 700
              //   ? { height: '100%', overflowY: 'scroll' }
              //   : {}
            }
          >
            <Typography.Text
              style={{
                width: '100%',
                height: '100%',
                color: '#00474f',
                fontSize: 'medium',
                whiteSpace: 'pre-wrap',
              }}
            >
              {tosEn}
            </Typography.Text>
          </div>

          <iframe
            // style={{ position: 'absolute', top: 0 }}
            id="googlePlugin-ToS"
            src="https://drive.google.com/viewerng/viewer?embedded=true&url=https://storage.googleapis.com/loruplay/Palvelunkayttoehdot.pdf#toolbar=0&scrollbar=0" //#toolbar=0&scrollbar=0
            frameBorder="0"
            scrolling="auto"
            height="100%"
            width="100%"
          ></iframe>
          */}
        </Modal>
      </Layout>
    </>
  );
};
