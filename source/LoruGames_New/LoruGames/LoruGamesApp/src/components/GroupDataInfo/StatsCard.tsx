import React from 'react';
import { Card, Spin, Statistic } from "antd"
import { FormattedMessage } from 'umi';

import type { StatisticProps } from 'antd/lib/statistic/Statistic';

type StatsCardProps = {
    localeTitle?: string,
    hardCodedTitle?: string,
    value: number | string | undefined,
    large?: boolean
}
export default function StatsCard({ localeTitle, value, hardCodedTitle, ...statsProps }: StatsCardProps & StatisticProps) {

    return (
        <Card className={`statistic-card ${statsProps.large ? 'large' : ''}`}>
            {value !== undefined
                ? <Statistic
                    title={hardCodedTitle || <FormattedMessage id={localeTitle} />}
                    value={value || 0}
                    {...statsProps}
                />
                : <Spin />
            }
        </Card>

    )
};