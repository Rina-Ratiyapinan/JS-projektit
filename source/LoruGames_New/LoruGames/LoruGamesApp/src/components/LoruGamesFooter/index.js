import { MailOutlined } from '@ant-design/icons';
import { DefaultFooter } from '@ant-design/pro-layout';
import React from 'react';
import { useTranslation } from 'react-i18next';

export default () => {
  const { t } = useTranslation();
  return (
    <DefaultFooter
      style={{ backgroundColor: 'transparent' }}
      copyright={false}
      links={[
        //   {
        //     key: 'portal',
        //     title: 'Opeportaali',
        //     href: document.location.origin+'/portal',
        //     blankTarget: true,
        //   },
        //   {
        //     key: 'home',
        //     title: <HomeOutlined />,
        //     href: 'http://lorugames.com',
        //     blankTarget: true,
        //   },
        {
          key: 'about',
          title: <>{t('menu.lorug.about-us')}</>,
          href: document.location.origin + '/about',
          blankTarget: true,
        },
        {
          key: 'privacy',
          title: <>{t('menu.lorug.privacy')}</>,
          href: document.location.origin + '/privacy',
          blankTarget: true,
        },
        {
          key: 'terms',
          title: <>{t('menu.lorug.terms')}</>,
          href: document.location.origin + '/terms',
          blankTarget: true,
        },

        {
          //   key: t( 'menu.lorug.teacherportal' ), //portal
          //   title: t( 'menu.lorug.teacherportal' ),
          //   href: document.location.origin + '/portal',
          //   blankTarget: true,
          // },
          // {
          //   key: 'home',
          //   title: <HomeOutlined />,
          //   href: 'http://lorugames.com',
          //   blankTarget: true,
          // },
          // {
          //   key: t( 'menu.lorug.games' ),
          //   title: t( 'menu.lorug.games' ),
          //   href: document.location.origin + '/games',
          key: 'contact',
          title: (
            <>
              <MailOutlined /> miika@lorugames.com
            </>
          ),
          href: 'mailto:miika@lorugames.com',
          blankTarget: true,
        },
      ]}
    />
  );
};
