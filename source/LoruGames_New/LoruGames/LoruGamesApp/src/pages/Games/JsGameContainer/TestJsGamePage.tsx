import { Button, Input } from 'antd';
// create a page that take user input any url and opens it in iframe and wraps to jsgamecontainer
import React, { useState } from 'react';
import { connect, ConnectProps, type } from 'umi';

import { ConnectState } from '@/models/connect';

import JsGameContainer from './JsGameContainer';

interface SecurityLayoutProps extends Partial<ConnectProps> {
  loading?: boolean;
  currentUser?: CurrentUser;
  urlOverride?: string;
}

const TestJsGamePage: React.FC<SecurityLayoutProps> = ({}) => {
  const [url, setUrl] = useState('');
  const [gameOpen, setGameOpen] = useState(false);

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  const handleOpenGame = () => {
    setGameOpen(true);
  };

  return (
    <div style={{ height: '100%' }}>
      <Input
        placeholder="Enter game URL"
        value={url}
        onChange={handleUrlChange}
        style={{ marginBottom: 16 }}
      />
      <Button type="primary" onClick={handleOpenGame}>
        Open Game
      </Button>
      {gameOpen ? <JsGameContainer urlOverride={url} /> : null}
    </div>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(TestJsGamePage);
