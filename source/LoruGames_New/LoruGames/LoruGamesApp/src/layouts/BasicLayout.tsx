import { theme } from 'antd';
import React, { useState } from 'react';
//import i18n from '../utils/i18n';
//i18n('en');
import { useTranslation } from 'react-i18next';
import { connect, Outlet, useAppData, useLocation, useModel, useNavigate } from 'umi';

//import { formatMessage } from 'umi-plugin-react/locale';
import RightContent from '@/components/GlobalHeader/RightContent';
import LoruGamesFooter from '@/components/LoruGamesFooter';
//DELETE MAYBE
import SelectLang from '@/components/SelectLang';
import { DoubleRightOutlined } from '@ant-design/icons';
import { PageContainer, ProCard, ProConfigProvider, ProLayout } from '@ant-design/pro-components';
import { css } from '@emotion/css';

import logo from '../assets/icon.svg';

import NewsBanner from '@/components/NewsBanner';
import type { ProSettings } from '@ant-design/pro-components';
//import PlanActions from '@/components/PlanActions';

export interface BasicLayoutProps extends ProLayoutProps {
  breadcrumbNameMap: Record<string, MenuDataItem>;
  route: ProLayoutProps['route'] & {
    authority: string[];
  };
  settings: Settings;
  dispatch: Dispatch;
}
export type BasicLayoutContext = { [K in 'location']: BasicLayoutProps[K] } & {
  breadcrumbNameMap: Record<string, MenuDataItem>;
};

const menuIconButtonStyle = {
  fontSize: '24px',
  marginLeft: '15px',
  height: '100%',
  padding: '20px',
};

const Item: React.FC<{ children: React.ReactNode }> = (props) => {
  const { token } = theme.useToken();
  return (
    <div
      className={css`
        color: ${token.colorTextSecondary};
        font-size: 14px;
        cursor: pointer;
        line-height: 22px;
        margin-bottom: 8px;
        &:hover {
          color: ${token.colorPrimary};
        }
      `}
      style={{
        width: '33.33%',
      }}
    >
      {props.children}
      ylämenu tooltip
      <DoubleRightOutlined
        style={{
          marginInlineStart: 4,
        }}
      />
    </div>
  );
};

const List: React.FC<{ title: string; style?: React.CSSProperties }> = (props) => {
  const { token } = theme.useToken();

  return (
    <div
      style={{
        width: '100%',
        ...props.style,
      }}
    >
      <div
        style={{
          fontSize: 16,
          color: token.colorTextHeading,
          lineHeight: '24px',
          fontWeight: 500,
          marginBlockEnd: 16,
        }}
      >
        {props.title}
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
        }}
      >
        {new Array(6).fill(1).map((_, index) => {
          return <Item key={index}>lista-{index}</Item>;
        })}
      </div>
    </div>
  );
};

const BasicLayout: React.FC<BasicLayoutProps> = (props) => {
  const [settings, setSetting] = useState<Partial<ProSettings> | undefined>({
    fixSiderbar: true,
    layout: 'mix',
    splitMenus: true,
  });

  // Track window size for responsive behavior
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      if (typeof window !== 'undefined') {
        setIsMobile(window.innerWidth <= 768);
      }
    };

    // Check on mount
    checkMobile();

    // Add resize listener
    window.addEventListener('resize', checkMobile);

    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  //console.log(window.user);
  const [pathname, setPathname] = useState('/'); //oletussivu
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleMenuCollapse = (payload: boolean): void => {
    if (dispatch) {
      dispatch({
        type: 'global/changeLayoutCollapsed',
        payload,
      });
    }
  };
  const [num, setNum] = useState(40);
  const { clientRoutes } = useAppData();
  const location = useLocation();

  const { initialState, loading, refresh, setInitialState } = useModel('@@initialState');
  const portalRoutes = initialState.portalMenuRoutes;

  return (
    <div
      id="test-pro-layout"
      style={{
        height: '100vh',
        position: 'relative',
      }}
    >
      {/* Desktop RightContent - Fixed positioning outside ProLayout */}
      {!isMobile && (
        <div
          style={{
            position: 'fixed',
            top: '16px',
            right: '24px',
            zIndex: 1000,
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <SelectLang />
          <RightContent />
        </div>
      )}

      <ProConfigProvider hashed={false}>
        <ProLayout
          location={location}
          route={portalRoutes}
          // {...defaultProps}
          prefixCls="my-prefix"
          logo={logo}
          title="Loru Games"
          siderWidth={275}
          siderMenuType="group"
          darkMode={true}
          colorMenuBackground="#1677ff"
          menu={{
            collapsedShowGroupTitle: false,
          }}
          actionsRender={(props) => {
            {
              //yläoikean searchbar ja nappeja
            }
            if (props.isMobile || isMobile) {
              return [
                <div
                  key="mobile-controls"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div style={{ transform: 'scale(0.9)' }}>
                    <SelectLang />
                  </div>
                  <div style={{ transform: 'scale(0.9)' }}>
                    <RightContent />
                  </div>
                </div>,
              ];
            }
            return [];
          }}
          headerTitleRender={(logo, title, _) => {
            {
              //tooltipmenu
            }
            const defaultDom = (
              <a>
                {logo}
                {title}
              </a>
            );

            if (document.body.clientWidth < 1400) {
              return defaultDom;
            }
            if (_.isMobile) return defaultDom;
            return <>{defaultDom}</>;
          }}
          formatMessage={(item) => {
            //console.log('formatMessage', item);
            return t(item.id);
          }}
          menuItemRender={(item, dom) => {
            // console.log('menuItemRender',item)

            return (
              <div
                key={item.name}
                onClick={() => {
                  setPathname(item.path); // || '/welcome');
                  navigate(item.path);
                }}
              >
                {dom}
              </div>
            );
          }}
          menuFooterRender={(props) => {
            if (props?.collapsed) return undefined;
            return (
              <div
                style={{
                  textAlign: 'center',
                  paddingBlockStart: 12,
                }}
              >
                <div>© {Date().toString().split(' ')[3]}</div>
                <div>Loru Games</div>
              </div>
            );
          }}
          footerRender={() => <LoruGamesFooter />}
          // {...settings}
        >
          {/*sisältö */}
          <PageContainer
            token={{
              paddingInlinePageContainerContent: num,
            }}
          >
            <ProCard
              style={{
                height: '100%',
                minHeight: 550,
              }}
            >
              <NewsBanner />
              <div />
              <Outlet />
            </ProCard>
          </PageContainer>
        </ProLayout>
      </ProConfigProvider>
    </div>
  );
};

export default connect(({ global, settings }: ConnectState) => ({
  collapsed: global.collapsed,
  settings,
}))(BasicLayout);
