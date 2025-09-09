import { Button, Result } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'umi';

const NoAccessPage: React.FC<{}> = () => {
  const { t } = useTranslation();
  return (
    <Result
      status="403"
      title="403"
      subTitle={t('menu.exception.lorug.404')}
      extra={
        <Button type="primary" onClick={() => history.push('/')}>
          {t('menu.exception.lorug.404-return')}
        </Button>
      }
    />
  );
};
export default NoAccessPage;
