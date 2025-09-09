import { setFeeling } from '@/services/user';
import { Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import { FormattedMessage } from 'umi';

const COOLDOWN_TIME = 30; // How often will the modal pop up? (minutes)

const emojis = [
  '😃',
  '🤔',
  '😰',
  '😳',
  '😡',
  '😌',
  '😤',
  '🙄',
  '😱',
  '😆',
  '😢',
  '🤒',
  '😞',
  '🤪',
  '😎',
  '😖',
  '😴',
  '😍',
  '😮',
  '😶',
  '😂',
  '😬',
  '😒',
  '😔',
  '🤕',
  '😻'
];
const HowDoYouFeel = () => {
  const [visible, setVisible] = useState(false);

  const handleClick = async (emoji: string) => {
    await setFeeling(emoji);
    setVisible(false);
  };
  useEffect(() => {
    const timeStamp = localStorage.getItem('hdyf-timestamp') || 0;
    if (new Date().getTime() - Number(timeStamp) > COOLDOWN_TIME * 1000 * 60) {
      setVisible(true);
      localStorage.setItem('hdyf-timestamp', new Date().getTime().toString());
    }
  }, []);
  
  return (
    <Modal
      title={
        <h2>
          <FormattedMessage id="games.howDoYouFeel" />
        </h2>
      }
      open={visible}
      onCancel={() => setVisible(false)}
      onOk={() => setVisible(false)}
      okButtonProps={{ style: { display: 'none' } }}
    >
      <div className="hdyf-container">
        {emojis.map((e) => (
          <span onClick={() => handleClick(e)} key={e}>
            {e}
          </span>
        ))}
      </div>
    </Modal>
  );
};

export default HowDoYouFeel;
