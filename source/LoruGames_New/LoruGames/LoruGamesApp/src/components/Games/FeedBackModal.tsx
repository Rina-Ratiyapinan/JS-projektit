import { Form, Input, Modal, Radio, Rate } from 'antd';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { connect, useSelector } from 'umi';

import { ConnectState } from '@/models/connect';
import { setWebConfig } from '@/utils/request';

const mapDispatchToProps = (dispatch: any) => ({
  dispatch, // Inject dispatch as a prop
});

interface FeedbackModalProps {
  gameName: string;
  visible: boolean;
  dispatch: any;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ gameName, visible, dispatch }) => {
  const [form] = Form.useForm();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const apiUrl = 'https://loruhighscore.ew.r.appspot.com/pelipalaute';

  const customIcons = {
    1: '😢',
    2: '☹️ ',
    3: '😐',
    4: '😊',
    5: '😍',
  };

  const { currentUser } = useSelector((state: ConnectState) => state.user);
  const webConfig = currentUser?.webConfig;
  useEffect(() => {
    const feedBackKey = Object.keys(webConfig || {}).find((key) =>
      key.includes(`feedbackGivenTo${gameName}`),
    );

    if (feedBackKey) {
      const oldFeedBack = webConfig[feedBackKey];
      const lastTimeFeedbackGiven = Date.parse(oldFeedBack?.timestamp);
      if (lastTimeFeedbackGiven) {
        const timeNow = Date.now();
        const timePassed = timeNow - lastTimeFeedbackGiven;

        const feedBackFrequency = 30 * 24 * 60 * 60 * 1000;

        if (timePassed > feedBackFrequency) {
          setIsModalOpen(visible);
        }
      } else {
        console.log('No timestamp found in oldFeedBack');
      }
    } else {
      if (currentUser?.id) {
        setIsModalOpen(visible); // No feedback found, open modal
      }
    }
  }, [visible, gameName, webConfig]);

  const onFinish = (values: any) => {
    const hasFeedback = Object.values(values).some((value) => value !== null && value !== null);
    if (hasFeedback) {
      values.gameName = gameName;
      fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      setWebConfig('feedbackGivenTo' + gameName, values.rate)
        .then((response) => {
          dispatch({
            type: 'user/fetchCurrent',
          });
        })
        .catch((e) => console.log(e));
    }

    form.resetFields();
    setIsModalOpen(false);
  };

  return (
    <Modal
      open={isModalOpen}
      onOk={() => form.submit()}
      onCancel={() => setIsModalOpen(false)}
      closeIcon={null}
      // cancelButtonProps={{ style: { display: 'none' } }}
      style={{ textAlign: 'center' }}
    >
      <img
        style={{ width: '60%', backgroundColor: '#1abc9c', borderRadius: '16px' }}
        src={`${window.urls.storageGames + gameName}.jpg`}
      />

      <Form
        form={form}
        name="game_feedback"
        onFinish={onFinish}
        autoComplete="off"
        initialValues={{
          feeling: null,
          rate: null,
          written: null,
        }}
        style={{ maxWidth: 800, textAlign: 'center', padding: 20 }}
      >
        <Form.Item name="feeling">
          <Radio.Group size="large" buttonStyle="solid">
            {Object.entries(customIcons).map(([index, icon]) => (
              <Radio.Button key={index} value={Number(index)}>
                {icon}
              </Radio.Button>
            ))}
          </Radio.Group>
        </Form.Item>
        <Form.Item name="rate">
          <Rate />
        </Form.Item>
        <Form.Item name="written">
          <Form.Item name="written">
            <Input.TextArea placeholder={t('games.feedBack')}></Input.TextArea>
          </Form.Item>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
  mapDispatchToProps,
}))(FeedbackModal);
