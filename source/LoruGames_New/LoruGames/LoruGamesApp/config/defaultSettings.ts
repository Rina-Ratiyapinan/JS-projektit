import { Settings as ProSettings } from '@ant-design/pro-layout';

type DefaultSettings = ProSettings & {
  pwa: boolean;
  primaryColor: string;
};

const proSettings: DefaultSettings = {
  navTheme: 'light',
  primaryColor: '#00BEBC',
  layout: 'side',
  contentWidth: 'Fluid',
  fixedHeader: true,
  fixSiderbar: true,
  colorWeak: false,
  menu: {
    locale: true,
  },
  title: 'Loru Games',
  pwa: false,
  iconfontUrl: '',
};

export type { DefaultSettings };

export default proSettings;
