import { ChromeFilled, CrownFilled } from '@ant-design/icons';

export default {
  route: {
    path: '/',
    routes: [
      {
        path: '/',
        name: 'menu.lorug.teacherportal', //ylämenu nimi
        component: './BasicLayout',
        routes: [
          {
            path: 'portal/exercises/:page',
            hideInMenu: true,
            name: 'lorug.question.set',
            component: './CreateNewExercise',
          },
          {
            path: 'games',
            hideInMenu: false,
            name: 'menu.lorug.games',
            //icon: 'PlaySquareOutlined',
          },
          {
            path: 'portal/student-managment',
            hideInMenu: false,
            name: 'Student account management',
            icon: <CrownFilled />,
            component: './StudentManagment',
            authority: ['controller', 'admin'],
          },
          {
            path: 'portal/admin/panel',
            hideInMenu: false,
            name: 'Admin paneeli',
            icon: <CrownFilled />,
            component: './Admin',
            authority: ['admin'],
          },
          {
            path: ':page/join',
            hideInMenu: true,
            name: 'lorug.license-title',
            component: './LicenseJoin',
          },
          {
            name: 'menu.lorug.exercise.create',
            //icon: 'PlusOutlined',
            path: 'portal/create-new-exercise',
            component: './CreateNewExercise',
          },
          {
            name: 'menu.lorug.exercise.search',
            //icon: 'search',
            path: 'portal/exercise-browser',
            component: './ExerciseBrowser',
          },
          {
            name: 'menu.lorug.exercise.mine',
            //icon: 'folder',
            path: 'portal/group-exercises',
            component: './GroupExercises',
          },
          {
            name: 'menu.lorug.exercise.groups',
            //icon: 'TeamOutlined',
            path: 'portal/groups-managment',
            component: './GroupsManagment',
          },
          {
            hideInMenu: true,
            name: 'lorug.exercise.groupView', //'Ryhmänäkymä'
            icon: 'TeamOutlined',
            path: 'group-view/:page',
            component: './GroupView',
          },
          {
            name: 'Pricing',
            authority: ['admin'],
            path: 'pricing',
            hideInMenu: true,
            component: './Pricing',
          },
          {
            name: 'Payment Result',
            path: 'plan',
            hideInMenu: true,
            component: './AfterPayment',
          },
          {
            name: 'Customer Portal',
            path: 'customer',
            hideInMenu: true,
            component: './OpenCustomerPortal',
          },
          {
            name: 'menu.home',
            path: 'about',
            hideInMenu: false,
            //icon: 'InfoCircleOutlined',
            redirect: '/about',
          },
          {
            path: '',
            component: './404',
            redirect: '/portal',
          },
        ],
      },
      {
        path: 'games',
        name: 'menu.lorug.games',
        icon: <ChromeFilled />,
      },
      {
        path: '',
        component: './404',
        redirect: '/portal',
      },
    ],
  },
  location: {
    pathname: '/',
  },
  /* appList: [ //vohvelimenu apps
    {
      icon: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
      title: 'Ant Design',
      desc: 'ant design description',
      url: 'https://ant.design',
    },
  ], */
};

/* export default {
  route: {
    path: '',
    routes: [
      {
        path: 'portal',
        name: 'global',
        hideInMenu: false,
        component: './GlobalWrapper',
        routes: [
          {
            path: 'portal',
            name: ' ',
            component: './SecurityLayout',
            routes: [
              {
                path: '/',
                name: 'portal',
                component: './BasicLayout',
                routes: [
                  {
                    path: 'portal/exercises/:page',
                    hideInMenu: true,
                    name: 'lorug.question.set',
                    component: './CreateNewExercise',
                  },
                  {
                    path: 'games',
                    hideInMenu: false,
                    name: 'lorug.games',
                    icon: 'PlaySquareOutlined',
                  },
                  {
                    path: 'portal/student-managment',
                    hideInMenu: false,
                    name: 'Student account management',
                    icon: 'crown',
                    component: './StudentManagment',
                    authority: ['controller', 'admin'],
                  },
                  {
                    path: 'portal/admin/panel',
                    hideInMenu: false,
                    name: 'Admin paneeli',
                    icon: <CrownFilled />,
                    component: './Admin',
                    access: ['admin'],
                  },
                  {
                    path: ':page/join',
                    hideInMenu: true,
                    name: 'lorug.license-title',
                    component: './LicenseJoin',
                  },
                  {
                    name: 'lorug.exercise.create',
                    icon: 'PlusOutlined',
                    path: 'portal/create-new-exercise',
                    component: './CreateNewExercise',
                  },
                  {
                    name: 'lorug.exercise.search',
                    icon: 'search',
                    path: 'portal/exercise-browser',
                    component: './ExerciseBrowser',
                  },
                  {
                    name: 'lorug.exercise.mine',
                    icon: 'folder',
                    path: 'portal/group-exercises',
                    component: './GroupExercises',
                  },
                  {
                    name: 'lorug.exercise.groups',
                    icon: 'TeamOutlined',
                    path: 'portal/groups-managment',
                    component: './GroupsManagment',
                  },
                  {
                    hideInMenu: true,
                    name: 'lorug.exercise.groupView', //'Ryhmänäkymä'
                    icon: 'TeamOutlined',
                    path: 'group-view/:page',
                    component: './GroupView',
                  },
                  {
                    name: 'Pricing',
                    authority: ['admin'],
                    path: 'pricing',
                    hideInMenu: true,
                    component: './Pricing',
                  },
                  {
                    name: 'Payment Result',
                    path: 'plan',
                    hideInMenu: true,
                    component: './AfterPayment',
                  },
                  {
                    name: 'Customer Portal',
                    path: 'customer',
                    hideInMenu: true,
                    component: './OpenCustomerPortal',
                  },
                  {
                    name: 'home',
                    path: 'about',
                    hideInMenu: false,
                    icon: 'InfoCircleOutlined',
                    redirect: '/about',
                  },
                  {
                    path: 'portal/*',
                    component: './404',
                    redirect: '/portal',
                  },
                ],
              },
              {
                component: './404',
              },
            ],
          },
        ],
      },
      /* {
        path: 'admin/panel',
        name: 'admin topmenu',
        icon: <CrownFilled />,
        access: 'canAdmin',
        component: './Admin',
        routes: [
          {
            path: 'portal/admin/panel',
            name: 'admin subpage1',
            icon: <CrownFilled />,
            component: './Welcome',
          },
          {
            path: '/admin/sub-page2',
            name: 'admin subpage2',
            icon: <CrownFilled />,
            component: './Welcome',
          },
          {
            path: '/admin/sub-page3',
            name: 'admin subpage3',
            icon: <CrownFilled />,
            component: './Welcome',
          },
        ],
      }, */
/* {
        name: 'sub topmenu',
        icon: <TabletFilled />,
        path: '/list',
        component: './ListTableList',
        routes: [
          {
            path: '/list/sub-page',
            name: 'subpagemenu1',
            icon: <CrownFilled />,
            routes: [
              {
                path: 'sub-sub-page1',
                name: 'subsubpage1',
                icon: <CrownFilled />,
                component: './Welcome',
              },
              {
                path: 'sub-sub-page2',
                name: 'subsubpage2',
                icon: <CrownFilled />,
                component: './Welcome',
              },
              {
                path: 'sub-sub-page3',
                name: 'subsubpage3',
                icon: <CrownFilled />,
                component: './Welcome',
              },
            ],
          },
          {
            path: '/list/sub-page2',
            name: 'subpagemenu2',
            icon: <CrownFilled />,
            component: './Welcome',
          },
          {
            path: '/list/sub-page3',
            name: 'subpagemenu3',
            icon: <CrownFilled />,
            component: './Welcome',
          },
        ],
      },
      {
        path: 'https://ant.design',
        name: 'Ant Design 官网外链',
        icon: <ChromeFilled />,
      }, 
      {
        path: 'games',
        name: 'games',
        icon: <ChromeFilled />,
      },
    ],
  },
  location: {
    pathname: '/',
  },
  /* appList: [ //vohvelimenu apps
    {
      icon: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
      title: 'Ant Design',
      desc: 'ant design description',
      url: 'https://ant.design',
    },
    {
      icon: 'https://gw.alipayobjects.com/zos/antfincdn/FLrTNDvlna/antv.png',
      title: 'AntV',
      desc: '蚂蚁集团全新一代数据可视化解决方案',
      url: 'https://antv.vision/',
      target: '_blank',
    },
    {
      icon: 'https://gw.alipayobjects.com/zos/antfincdn/upvrAjAPQX/Logo_Tech%252520UI.svg',
      title: 'Pro Components',
      desc: '专业级 UI 组件库',
      url: 'https://procomponents.ant.design/',
    },
    {
      icon: 'https://img.alicdn.com/tfs/TB1zomHwxv1gK0jSZFFXXb0sXXa-200-200.png',
      title: 'umi',
      desc: '插件化的企业级前端应用框架。',
      url: 'https://umijs.org/zh-CN/docs',
    },

    {
      icon: 'https://gw.alipayobjects.com/zos/bmw-prod/8a74c1d3-16f3-4719-be63-15e467a68a24/km0cv8vn_w500_h500.png',
      title: 'qiankun',
      desc: '可能是你见过最完善的微前端解决方案🧐',
      url: 'https://qiankun.umijs.org/',
    },
    {
      icon: 'https://gw.alipayobjects.com/zos/rmsportal/XuVpGqBFxXplzvLjJBZB.svg',
      title: '语雀',
      desc: '知识创作与分享工具',
      url: 'https://www.yuque.com/',
    },
    {
      icon: 'https://gw.alipayobjects.com/zos/rmsportal/LFooOLwmxGLsltmUjTAP.svg',
      title: 'Kitchen ',
      desc: 'Sketch 工具集',
      url: 'https://kitchen.alipay.com/',
    },
    {
      icon: 'https://gw.alipayobjects.com/zos/bmw-prod/d3e3eb39-1cd7-4aa5-827c-877deced6b7e/lalxt4g3_w256_h256.png',
      title: 'dumi',
      desc: '为组件开发场景而生的文档工具',
      url: 'https://d.umijs.org/zh-CN',
    },
  ], 
}; */
