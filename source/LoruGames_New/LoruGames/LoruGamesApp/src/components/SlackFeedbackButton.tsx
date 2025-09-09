import { notification } from 'antd';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import SlackFeedback from 'react-slack-feedback';
import styled from 'styled-components';

import request from '@/utils/request';
import { CloseOutlined } from '@ant-design/icons';

const success = (msg: any) => {
  //console.log('success: ' + msg);
  notification.success({ message: <h3 style={{ margin: 0 }}>Thank you! &#128512;</h3> });
};

function sendToServer(payload, success, error) {
  const { title, title_link, text } = payload.attachments[0];
  return request('/api/slack/proto-feedback', {
    method: 'POST',
    data: { type: title, url: title_link, text: text },
  });
}

function uploadImage(image, success, error) {
  // var form = new FormData()
  // form.append('image', image)
  // return fetch('/api/upload', { method: 'POST', data: form })
  //   .then(({ url }) => success(url))
  //   .catch(err => error(err))
  // )
}

//# TEMP
// const StylizedSlackFeedback = styled(SlackFeedback)`
//   background-color:'red' !important;
//   transform: translateY(500px) !important;
//   bottom: 500px !important;
//   color: #000 !important ;
// `

//# TEMP
const StylizedIcon = styled(CloseOutlined)`
  position: fixed;
  z-index: 99999999;
  right: 17px;
  bottom: 42px;
  color: 'red';
  transform: scale(0.7);
`;

export default ({ visible }: { visible: boolean }) => {
  const { t } = useTranslation();

  useEffect(() => {
    const sf = window.document.getElementById('slack-feedback');
    if (sf)
      sf.childNodes[1].childNodes[1].childNodes[2].nodeValue = t('component.lorug.slack-feedback');
  }, []);

  if (visible)
    return (
      <div id="slack-feedback" style={{ padding: 50, position: 'fixed' }}>
        <StylizedIcon
          style={{ padding: 12, margin: -12 }}
          onClick={() => {
            sessionStorage.setItem('show-slack-feedback', false.toString());
            //setVisible(false);
          }}
        />
        <SlackFeedback
          // className="slack-feedback"
          channel="#feedback"
          errorTimeout={8 * 1000}
          // icon={() => <SendOutlined style={{ margin: 4 }} />}
          theme={customTheme} // (optional) See src/themes/default for default theme
          //   channel="#proto-feedback"
          //   user="Anonymous" // The logged in user (default = "Unknown User")
          //   onImageUpload={(image, success, error) =>
          //     uploadImage(image)
          //       .then(({ url }) => success(url))
          //       .catch(error)
          //   }
          onSubmit={(payload, success, error) => sendToServer(payload).then(success).catch(error)}
        />
      </div>
    );
  else return null;
};

const customTheme = {
  fontFamily:
    '-apple-system, BlinkMacSystemFont, Arial, Arial Unicode, "Helvetica Neue", Helvetica, "Hiragino Sans GB", "Microsoft YaHei", SimSun, sans-serif',
  colors: {
    border: '#d0d8e1',
    primary: '#0088ff',
    secondary: '#222c4f',
    background: '#f4f4f7',
    success: '#3dc86f',
    error: '#ec3c3c',
    text: '#333333',
  },
  content: {
    width: '380px',
    padding: '0.6em',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: 500,
    boxShadow: '0 6px 30px 2px rgba(34, 44, 79, 0.3)',
  },
  header: {
    color: 'white',
    fontWeight: 400,
    backgroundColor: '#222c4f',
  },
  loader: {
    color: '#ffffff',
    size: '4em',
    width: '3px',
  },
  button: {
    fontWeight: 500,
    boxShadow: '0 2px 8px 2px rgba(0, 135, 255, 0.2)',
  },
  trigger: {
    color: '#ffffff',
    hoverColor: '#ffffff',
    backgroundColor: '#222c4f',
    border: 'none',
    padding: '12px 1.25em',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '400',
    boxShadow: '0 3px 12px 1px rgba(34, 44, 79, 0.1)',
    hoverBoxShadow: '0 6px 16px 2px rgba(0, 0, 0, 0.2)',
    hoverBackgroundColor: '#335',
  },
  input: {
    backgroundColor: 'white',
    padding: '0.5em',
    color: '#444444',
    fontSize: '14px',
    borderRadius: '4px',
    border: '1px solid #d0d8e1',
    boxShadow: '0 0 8px rgba(0, 135, 255, 0.3)',
  },
  label: {
    color: '#222c4f',
    fontSize: '12px',
  },
  tab: {
    color: '#333333',
    selectedColor: 'white',
    selectedBackgroundColor: '#0087ff',
    border: '1px solid #d0d8e1',
    borderRadius: '4px',
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  image: {
    height: '140px',
    borderRadius: '4px',
    border: '1px solid #d0d8e1',
  },
  uploadButton: {
    color: '#333333',
    hoverColor: '#333333',
    backgroundColor: 'white',
    hoverBackgroundColor: 'rgba(255, 255, 255, 0.6)',
    border: '1px solid #d0d8e1',
  },
  overlay: {
    backgroundColor: 'rgba(34, 44, 79, 0.4)',
  },
};
