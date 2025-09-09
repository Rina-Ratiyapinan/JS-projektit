import { useAppData, useModel } from 'umi';

export default function () {
  // const { isAdmin, hasRoutes = [] } = initialState;
  const { initialState, loading, setInitialState } = useModel('@@initialState');
  if (loading) {
    return null;
  }

  const { routes } = useAppData();
  const routesToList = Object.values(routes);
  // console.log(routesToList);
  // setInitialState({ testi: true, ...initialState });

  const isAdmin = initialState?.currentUser?.currentAuthority === 'admin';
  const isController = initialState?.currentUser?.currentAuthority === 'controller';
  const isUser = true;

  const portalRoutes = routesToList.filter((route) => {
    if (
      route?.path?.includes('portal') ||
      route?.path?.includes('games') ||
      route?.path?.includes('about')
    ) {
      if (route.access) {
        if (route.access === 'admin' && isAdmin) {
          return true;
        } else if (route.access === 'controller' && (isController || isAdmin)) {
          return true;
        }
        return false;
      }
      return true;
    }
    return false;
  });
  setInitialState({ ...initialState, portalMenuRoutes: { routes: portalRoutes } });
  // console.log('access initialstate: ', initialState, isAdmin, isController, portalRoutes);
  return {
    admin: isAdmin, // Only admin can access it
    controller: isController || isAdmin,
    user: isUser,
    // normalRouteFilter: (route: any) => routesToList.includes(route.name), // Only the routes included in the initialState are accessible
    // canReadFoo: true,
    // canUpdateFoo: () => true,
    // canDeleteFoo: (data) => data?.status < 1, // Make any definition as you need
  };
}
