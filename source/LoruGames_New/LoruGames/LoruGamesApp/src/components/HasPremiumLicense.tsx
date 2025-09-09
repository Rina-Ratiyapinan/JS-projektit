import React, { createContext } from 'react';
import { useTranslation } from 'react-i18next';
import type { CurrentUser } from '@/models/user';
import { connect, history } from 'umi';
import type { ConnectState } from '@/models/connect';
import { Tooltip } from 'antd';

type HasPremiumLicenseProps = {
  visible: boolean;
  onCancel: () => void;
  onOk: (imageUrl: string) => void;
  currentUser?: CurrentUser;
  children: any;
};


const HasPremiumLicense = ({ }: HasPremiumLicenseProps) => {
  const { t } = useTranslation();
  const ClickContext = createContext(0);

  const handleParentClick = (event) => {
    event.stopPropagation();
    history.push('/shop')
    // console.log('Parent clicked!');

  }

  return (
    <div  >
      {!currentUser?.hasValidLicense ? (
        <>
          {children}
        </>
      ) : (
        <div>
          <Tooltip title={t('component.lorug.data.premium-only')}>
            <div onClick={handleParentClick}>
              <div style={{ pointerEvents: 'none' }}>
                {children}
              </div>
            </div>
          </Tooltip>
        </div>
      )}
    </div>
  )
};


export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(HasPremiumLicense);
