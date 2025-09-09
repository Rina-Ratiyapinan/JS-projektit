import React from 'react';
import { Pie } from "@ant-design/plots"

type DonutProps = {
    data: Record<string, any>[]
}
export default function DonutPie({data}: DonutProps) {
    return (
        <Pie
        style={{ margin: 0, padding: 0 }}
        data={data}
        angleField="value"
        colorField="type"
        radius={0.8}
        innerRadius={0.6}
        padding={0}
        legend={false}
        statistic={{
            title: false,
            content: false,
        }}
        label={{
            type: 'spiders',
        }}
        autoFit
        pieStyle={{
            shadowBlur: 5,
            shadowOffsetX: 2,
            shadowOffsetY: 2,
            shadowColor: '#00000050'
        }}
        height={123}
        width={123}
    />
    )
}