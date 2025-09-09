import React, { useEffect, useState } from 'react';
import { Button, Typography, Form, Modal, Rate, Input, Space } from 'antd';
import { history } from 'umi';

const SingleGameFeedback = ({ groupInfo }) => {
  const timeLimit = 300;
  const [currentGameIndex, setCurrentGame] = useState(() => {
    const savedGame = localStorage.getItem('konttiGame');
    return savedGame ? parseInt(savedGame) : 0;
  });
  const [gameUrl, setGameUrl] = useState('');
  const [timer, setTimer] = useState(() => {
    const savedTimer = localStorage.getItem('konttiTimer');
    return savedTimer ? parseInt(savedTimer, 10) : timeLimit;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const apiUrl = 'https://loruhighscore.ew.r.appspot.com/pelipalaute';
  const games = ['RoboGame', 'SquirrelGame', 'BombGame', 'DrawingGame', 'FishGame'];

  const customIcons = {
    1: '😢',
    2: '☹️ ',
    3: '😐',
    4: '😊',
    5: '😍',
  };

  useEffect(() => {
    if (currentGameIndex === null) setCurrentGame(0);
    //test finished
    if (currentGameIndex >= games.length) {
      localStorage.clear();
      return;
    }
    setGameUrl(
      `${window.location.protocol}//${window.location.host}/play/${games[currentGameIndex]}?groupId=${groupInfo.id}`,
    );
    localStorage.setItem('konttiGame', currentGameIndex.toString());

    const timerInterval = setInterval(() => {
      setTimer((prevTimer) => {
        const newTimer = prevTimer > 0 ? prevTimer - 1 : 0;
        localStorage.setItem('konttiTimer', newTimer.toString());
        if (newTimer === 0) {
          setIsModalOpen(true);
        }
        return newTimer;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [currentGameIndex, groupInfo.id]);

  const onFinish = (values: any) => {
    values.gameName = currentGameIndex;
    values.groupCode = groupInfo.code;

    fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    })
      .then((response) => console.log(response))
      .catch((e) => console.log(e));

    form.resetFields();
    setCurrentGame(currentGameIndex + 1);

    setTimer(timeLimit); // Reset timer for the next game
  };

  const handleOk = () => {
    form.submit();
    setIsModalOpen(false);
  };
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '5px',
        position: 'relative',
        background: `${window.colors.pink}`,
      }}
    >
      {currentGameIndex >= games.length ? (
        <div>
          <img alt="Loru Games" src="/logo.svg" style={{ width: 256, paddingTop: '10vh' }} />
          <Space />
          <Typography.Title style={{ margin: 50 }}>😻Kiitos kovasti!😻</Typography.Title>
          <Typography.Title>
            Jos olet valmis ennen muita, voit testata lisää pelejä:
          </Typography.Title>
          <Button
            style={{
              maxWidth: '100%',
              width: 'auto',
              borderRadius: 8,
              backgroundColor: window.colors.blue,
              color: window.colors.blue,
              height: 56,
              margin: 20,
            }}
            onClick={() => history.push(`/play?groupCode=${groupInfo.code}`)}
          >
            <Typography.Text strong style={{ width: '100%', color: 'white', fontSize: 'x-large' }}>
              Avaa pelit
            </Typography.Text>
          </Button>
          <br />
          <br />
        </div>
      ) : (
        <>
          <>
            <Typography.Title>{groupInfo.name}</Typography.Title>
            <Typography.Paragraph>{groupInfo.description}</Typography.Paragraph>

            <iframe
              key={currentGameIndex}
              style={{ height: '80vh', width: '120vh', border: 'none', borderRadius: '4px' }}
              src={gameUrl}
            ></iframe>
            <Typography.Title>{timer}</Typography.Title>
          </>
          <Modal
            title="Arvioi edelllinen peli:"
            open={isModalOpen}
            onOk={handleOk}
            closeIcon={null}
            cancelButtonProps={{ style: { display: 'none' } }}
            // onCancel={handleCancel}
          >
            <Form
              form={form}
              name="game_feedback"
              onFinish={onFinish}
              autoComplete="off"
              initialValues={{
                feeling: 3.5,
                rate: 3.5,
                written: '',
              }}
              style={{ maxWidth: 600, textAlign: 'center' }}
            >
              <Typography.Paragraph>Miltä peli tuntui?</Typography.Paragraph>
              <Form.Item name="feeling">
                <Rate character={({ index }) => customIcons[index + 1]} />
              </Form.Item>
              <Typography.Paragraph>Arvioi peli</Typography.Paragraph>
              <Form.Item name="rate">
                <Rate />
              </Form.Item>
              <Typography.Paragraph>Kirjoita palautteesi:</Typography.Paragraph>
              <Form.Item name="written">
                <Input.TextArea placeholder="Tämä peli oli..."></Input.TextArea>
              </Form.Item>
            </Form>
          </Modal>
        </>
      )}
    </div>
  );
};

export default SingleGameFeedback;
