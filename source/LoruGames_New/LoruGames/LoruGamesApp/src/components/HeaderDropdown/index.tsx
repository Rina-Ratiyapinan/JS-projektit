import { Dropdown } from 'antd';
import { DropDownProps } from 'antd/es/dropdown';
import classNames from 'classnames';
import React from 'react';

import styles from './index.less';

declare type MenuFunc = () => React.ReactNode;

export interface HeaderDropdownProps extends Omit<DropDownProps, 'menu'> {
  overlayClassName?: string;
  overlay?: React.ReactNode | MenuFunc | any; // Keep for backward compatibility
  menu?: React.ReactNode | MenuFunc | any;
  placement?: 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topCenter' | 'topRight' | 'bottomCenter';
}

const HeaderDropdown: React.FC<HeaderDropdownProps> = ({
  overlayClassName: cls,
  overlay,
  menu,
  ...restProps
}) => (
  <Dropdown
    overlayClassName={classNames(styles.container, cls)}
    menu={menu || (overlay ? { items: overlay } : undefined)}
    {...restProps}
  />
);

export default HeaderDropdown;
