import React, { useEffect, useState } from 'react';
import { Line } from '@ant-design/plots';
import { Card } from 'antd';
import LineChartTitle from './LineChartTitle';

type LineChartProps = {
    users: string[]
}
export default function LineChart({ users }: LineChartProps) {
    const [data, setData] = useState<{ value: number, number: number}[]>([]);

    const makeData = () => {
        const dd = []
        for (let i = 0; i < 50; i++) {
            dd.push({ value: i + (Math.floor((Math.random() * 8)) - 4), number: i })
        }
        setData(dd);
    }
    
    useEffect(() => {
        makeData();
    }, [])

    return (
        <Card className="statistic-card groupdata-line-chart"
            title={<LineChartTitle onStudentChange={makeData} users={users} />}
        >
            <h3>Veetin kehittyminen</h3>
            <Line
                data={data}
                xField='number'
                yField='value'
                smooth
                padding='auto'
            />
        </Card>
    )
}

