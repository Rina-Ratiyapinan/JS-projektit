import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Card, Spin, Statistic } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * ### Calculates average viewed percentage of a set at data.data[setIndex]
 */
export default function SetAverageViewedPerc({ data }: { data?: AvgSkills }) {
  const [setIndex, setSetIndex] = useState(0);
  const { t } = useTranslation();

  if (!data) {
    return <Spin />;
  } else if (data.data.length < 1) {
    return null;
  }

  const handleChangePage = (step: number) => {
    const newPage = setIndex + step;
    if (newPage >= 0 && newPage < data?.data.length) {
      setSetIndex(newPage);
    }
  };

  // Sum and count all viewedPercs in setIndex
  const obj = Object.values(data.data[setIndex]).reduce(
    (total, player) => {
      if (typeof player === 'object') {
        const viewedPerc = (player as any).viewedPerc;
        if (!isNaN(viewedPerc)) {
          return {
            total: total.total + viewedPerc,
            count: total.count + 1,
          };
        }
      }
      return total;
    },
    { total: 0, count: 0 },
  );

  const average = Math.round((obj.total / obj.count) * 10000) / 100;
  if (isNaN(average)) return null;
  return (
    <Card
      className="statistic-card"
      actions={[
        <Button icon={<LeftOutlined />} key="left" onClick={() => handleChangePage(-1)} />,
        <Button icon={<RightOutlined />} key="right" onClick={() => handleChangePage(1)} />,
      ]}
    >
      <Statistic
        title={
          <>
            {t('component.lorug.group.questions-shown')}{' '}
            <b>
              <i>{data.data[setIndex].title}</i>
            </b>
          </>
        }
        value={average}
        suffix="%"
      />
    </Card>
  );
}
