import { Button, Checkbox, Form, Input, notification, Popconfirm } from 'antd';
import React, { useEffect, useState } from 'react';

import request from '@/utils/request';
import type { ProColumns } from '@ant-design/pro-components';
import { DragSortTable } from '@ant-design/pro-components';

import type { GamesDataType } from '@/globalDataTypes';

const GamesList = () => {
  const [gamesData, setGamesData] = useState([]);
  const [deletedGame, setDeletedGame] = useState(null);
  const [feedbackData, setFeedbackData] = useState({}); // State to store feedback data

  const fetchGames = async () => {
    try {
      const data = await request.get('/api/games/');
      // 1. Assuming your server returns the 'sort' property
      const sortedGames = (data?.games || []).sort((a, b) => a.sort - b.sort);
      setGamesData(sortedGames);
    } catch (error) {
      console.error('Failed to fetch games:', error);
    }
  };
  useEffect(() => {
    fetchGames();
  }, [deletedGame]);

  useEffect(() => {
    const fetchFeedbackData = async () => {
      try {
        const response = await fetch(
          'https://loruhighscore.ew.r.appspot.com/pelipalaute/yhteenveto',
        );
        const data = await response.json();

        // Transform the data into a dictionary keyed by game name
        const feedbackDataByGame = data.reduce((acc, item) => {
          acc[item.gameName] = item;
          return acc;
        }, {});

        setFeedbackData(feedbackDataByGame);
      } catch (error) {
        console.error('Error fetching feedback data:', error);
      }
    };

    fetchFeedbackData();
  }, []);

  const removeGame = async (id: string) => {
    try {
      const data = await request.delete(`/api/games/game?gameId=${id}`);
      setDeletedGame(data);
    } catch (error) {
      console.error('Failed to remove game:', error);
    }
  };

  const updateGame = async (gameData: GamesDataType) => {
    try {
      console.log('Sending game data to update:', gameData);
      const data = await request.post('/api/games/update', { data: gameData });
      setDeletedGame(data);
    } catch (error) {
      console.error('Failed to update game:', error);
    }
  };

  const updateManyGames = async (games: GamesDataType[]) => {
    try {
      const updatedGames = await request.post('/api/games/update-many', { data: { games } });
      return updatedGames;
    } catch (error) {
      console.error('Failed to update games:', error);
    }
  };

  const toggleProductionStatus = (game: GamesDataType) => {
    const updatedGame = { ...game, onProduction: !game.onProduction };
    updateGame(updatedGame);
  };

  const handleDragSortEnd = async (newDataSource: GamesDataType[]) => {
    try {
      const updatedGames = newDataSource.map((game, newIndex) => ({
        ...game,
        sort: newIndex,
      }));

      await updateManyGames(updatedGames);
      notification.success({ message: 'Game order updated successfully.' });

      setGamesData(updatedGames);
    } catch (error) {
      console.error('Failed to update game order:', error);
      notification.error({ message: 'Failed to update game order.' });
    }
  };

  const columns: ProColumns[] = [
    {
      title: 'Sort',
      dataIndex: 'sort',
      width: 60,
      className: 'drag-visible',
    },
    {
      title: 'Paivitetty',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
    },
    {
      title: 'Nimi',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'UrlLoppuosa',
      dataIndex: 'url',
      key: 'url',
    },
    {
      title: 'Tuotannossa',
      dataIndex: 'onProduction',
      key: 'onProduction',
      render: (key, record) => (
        <Checkbox checked={key} onChange={() => toggleProductionStatus(record)} />
      ),
    },
    {
      title: 'Kuvaus',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '',
      dataIndex: 'id',
      render: (id: string) => (
        <Popconfirm
          title="Poista peli"
          description="Oletko varma?"
          onConfirm={() => removeGame(id)}
          okText="Yes"
          cancelText="No"
        >
          <Button type="link" danger>
            Poista
          </Button>
        </Popconfirm>
      ),
    },
    {
      title: 'FB Count ',
      dataIndex: 'feedbackCount',
      key: 'feedbackCount',
      width: 60,
      render: (text, record) => {
        const feedback = feedbackData[record.url];
        return feedback ? feedback.feedbackCount : 'N/A';
      },
    },
    {
      title: 'Avg Feeling ',
      dataIndex: 'avgFeeling',
      key: 'avgFeeling',
      width: 80,
      render: (text, record) => {
        const feedback = feedbackData[record.url];
        return feedback ? feedback.avgFeeling?.toFixed(2) : 'N/A';
      },
    },
    {
      title: 'Avg Rating',
      dataIndex: 'avgRate',
      key: 'avgRate',
      width: 80,
      render: (text, record) => {
        // Find matching feedback data by game name
        const feedback = feedbackData[record.url];
        return feedback ? feedback.avgRate?.toFixed(2) : 'N/A';
      },
    },
    {
      title: 'Recent Written Reviews',
      dataIndex: 'recentWritten',
      key: 'recentWritten',
      render: (text, record) => {
        // Find matching feedback data by game name
        const feedback = feedbackData[record.url];
        return (
          <ul>
            {(feedback?.recentWritten || []).slice(0, 3).map((review, index) => (
              <li key={index}>
                ({new Date(review.timestamp).toLocaleString()} {review.written})
              </li>
            ))}
          </ul>
        );
      },
    },
  ];

  return (
    <div>
      Pelejä yhteensä: {gamesData.length}
      <DragSortTable
        dataSource={gamesData}
        columns={columns}
        search={false}
        pagination={false}
        rowKey="id"
        dragSortKey="sort"
        onDragSortEnd={(beforeIndex, afterIndex, newDataSource) => handleDragSortEnd(newDataSource)}
      />
    </div>
  );
};

const GamesManagement = () => {
  const [newGame, setNewGame] = useState(null);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    form.resetFields();
    try {
      const response = await request.post('/api/games/create', { data: values });
      if (response === 'Updated') {
        notification.success({ message: 'Uusi peli lisätty!' });
        setNewGame(values);
      } else {
        notification.error({ message: 'Server failed to complete action' });
      }
    } catch (error) {
      console.error('Failed to add new game:', error);
      notification.error({ message: 'Failed to add new game' });
    }
  };

  return (
    <>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <h1>Lisää uusi peli</h1>
        <Form.Item name="name" label="Pelin näyttönimi">
          <Input placeholder="Fly High" />
        </Form.Item>
        <Form.Item name="url" label="PelinNimiosoite">
          <Input placeholder="PolloPeli" />
        </Form.Item>
        <Form.Item name="description" label="Selite">
          <Input placeholder="💻" />
        </Form.Item>
        <Form.Item name="premiumOnly" valuePropName="checked">
          <Checkbox> Vain Premium käyttäjille</Checkbox>
        </Form.Item>
        <Form.Item name="onProduction" valuePropName="checked">
          <Checkbox> Julkaistu</Checkbox>
        </Form.Item>
        <Form.Item>
          <Button type="primary" danger htmlType="submit">
            Lisää Peli
          </Button>
        </Form.Item>
      </Form>

      <GamesList addedGame={newGame} />
    </>
  );
};

export default GamesManagement;
