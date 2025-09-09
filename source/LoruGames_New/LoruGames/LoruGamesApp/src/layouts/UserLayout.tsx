import LoruGamesFooter from '@/components/LoruGamesFooter';
import type { ConnectState } from '@/models/connect';
import type { MenuDataItem } from '@ant-design/pro-layout';
import { getMenuData, getPageTitle } from '@ant-design/pro-layout';
//import { jsx } from '@emotion/react';
import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import type { ConnectProps} from 'umi';
import { connect, Link, Outlet } from 'umi';
import logo from '../assets/logo.svg';
import styles from './UserLayout.less';


export interface UserLayoutProps extends Partial<ConnectProps> {
  breadcrumbNameMap: Record<string, MenuDataItem>;
}
//console.log('userlayout');
//jsx;
const UserLayout: React.FC<UserLayoutProps> = (props) => {
  const { t } = useTranslation();
  const {
    route = {
      routes: [],
    },
  } = props;
  const { routes = [] } = route;
  const {
    children,
    location = {
      pathname: '',
    },
  } = props;
  const { breadcrumb } = getMenuData(routes);
  const title = getPageTitle({
    pathname: location.pathname,
    formatMessage: t,
    breadcrumb,
    ...props,
  });
  return (
    <HelmetProvider>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={title} />
      </Helmet>
      
      <div className={styles.container}>
        <div className={styles.lang}>{/* <SelectLang /> */}</div>
        <div className={styles.content}>
          <div className={styles.top}>
            <Link to="/">
              <img alt="Loru Games" className={styles.logo} src={logo} />
              {/* <span className={styles.title}>Loru Games</span> */}
            </Link>
            {/* <div className={styles.header}>
            </div> */}
            {/* <div className={styles.desc}>Loru Games - Pelillinen Oppimisalusta</div> */}
          </div>
          <Outlet />
        </div>
        
        <LoruGamesFooter />
        
        
      </div>
      
    </HelmetProvider>
  );
};
export default connect(({ settings }: ConnectState) => ({ ...settings }))(UserLayout);
