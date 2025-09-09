import { Outlet } from '@/.umi/exports';
import React from 'react';

const Layout: React.FC = ({ children }) => (
  <>
    <Outlet />
  </>
);

export default Layout;
