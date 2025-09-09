import { Button, Result } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'umi';

const NoFoundPage: React.FC<{}> = () => {
  const { t } = useTranslation();
  return (
    <Result
      status="404"
      title="404"
      subTitle={t('menu.exception.lorug.404')}
      extra={
        <Button type="primary" onClick={() => history.push('/')}>
          {t('menu.exception.lorug.404-return')}
        </Button>
      }
    />
  );
};
export default NoFoundPage;
