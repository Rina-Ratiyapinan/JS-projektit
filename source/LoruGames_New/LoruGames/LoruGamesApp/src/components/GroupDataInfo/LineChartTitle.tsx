import React from 'react';
import { Divider, Dropdown, Menu, Spin } from 'antd';

type LineChartTitleProps = {
    users: string[],
    onStudentChange: () => void,
}
export default function LineChartTitle({ users, onStudentChange }: LineChartTitleProps) {
    if (!users) {
        return <Spin />
    }
    const menuItems = users.map(u => <Menu.Item onClick={onStudentChange} key={u}>{u}</Menu.Item>)
    const menu = (
        <Menu>
            {menuItems}
        </Menu>
    )
    return (
        <>
            <div>
                Oppilas:&nbsp;
                <Dropdown.Button overlay={menu}>
                    Valikko
                </Dropdown.Button>
                <Divider type='vertical' />
                Setti:&nbsp;
                <Dropdown.Button overlay={menu}>
                    Toka valikko
                </Dropdown.Button>
            </div>
        </>
    );
}