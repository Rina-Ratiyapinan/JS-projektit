import { WarningTwoTone } from '@ant-design/icons';
import { Button, Space, Typography } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'umi';

export default () => {
  const { t } = useTranslation();
  return (
    <div style={{ paddingTop: '10vh', textAlign: 'center' }}>
      <Typography.Title style={{ color: '#e6fffb' }} level={1}>
        <WarningTwoTone twoToneColor="#eb2f96" /> {t('component.lorug.underoconst')}{' '}
        <WarningTwoTone rotate="180" />
      </Typography.Title>
      <Space direction="vertical">
        <Typography.Title style={{ paddingTop: '5vh', color: '#e6fffb' }} level={2}>
          {t('component.lorug.pageselect')}
          {/* Valitse haluamasi sivu */}
        </Typography.Title>
        <Button
          onClick={() => history.push('/portal/exercise-browser')}
          type="primary"
          style={{
            width: 320,
            borderRadius: 8,
            backgroundColor: '#ffec3d',
            color: '#002329',
            height: 56,
          }}
        >
          <Typography.Text strong style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}>
            {t('menu.lorug.teacherportal')}
          </Typography.Text>
        </Button>
        <Button
          onClick={() => history.push('/games')}
          type="primary"
          style={{
            width: 320,
            borderRadius: 8,
            backgroundColor: '#ffec3d',
            color: '#002329',
            height: 56,
          }}
        >
          <Typography.Text strong style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}>
            {t('menu.lorug.games')}
          </Typography.Text>
        </Button>
        <Button
          onClick={() => history.push('/code')}
          type="primary"
          style={{
            width: 320,
            borderRadius: 8,
            backgroundColor: '#ffec3d',
            color: '#002329',
            height: 56,
          }}
        >
          <Typography.Text strong style={{ width: '100%', color: '#00474f', fontSize: 'x-large' }}>
            {t('menu.lorug.joingroup')}
          </Typography.Text>
        </Button>
      </Space>
    </div>
  );
};
