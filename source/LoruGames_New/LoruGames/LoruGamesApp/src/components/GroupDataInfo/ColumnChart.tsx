import React from "react";
import { Column } from "@ant-design/plots";

const ColumnChart = ({ data }: { data: any }) => {
    const pData = [];
    const { setTotals } = data;
    for (const key in setTotals) {
        const { skill, count } = setTotals[key];
        const wrongAnswers = (count - skill) / 2
        const rightAnswers = count - wrongAnswers;
        pData.push({ set: key, value: rightAnswers, type: '✔️' })
        pData.push({ set: key, value: wrongAnswers, type: "❌" })
    }
    return (
        <>
        <Column
            style={{ maxWidth: '1200px' }}
            isStack={true}
            maxColumnWidth={70}
            autoFit
            label={{ position: 'middle' }}
            xField='set'
            yField='value'
            seriesField="type"
            data={pData}
        />
        </>
    )
}

export default ColumnChart;