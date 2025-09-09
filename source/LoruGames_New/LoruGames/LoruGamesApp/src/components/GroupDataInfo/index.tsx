import React, { useEffect, useState } from 'react';

import request from '@/utils/request';
import { Card, Collapse, Spin } from 'antd';

import './index.less';
import { parseSkillData } from './parserFunctions';

import { TeamOutlined } from '@ant-design/icons';
import { FormattedMessage } from 'umi';
import ColumnChart from './ColumnChart';
import SetViewedPercAverage from './SetAverageViewedPerc';
import StatsCard from './StatsCard';

type GroupDataInfoProps = {
  groupId: string;
};
/**
 * ### Creates and displays info widgets from the group's active sets
 * @param groupId
 */
const GroupDataInfo = ({ groupId }: GroupDataInfoProps) => {
  const [statsData, setStatsData] = useState<ParsedSkillData>(); // parsed raw groupData
  const [avgData, setAvgData] = useState<AvgSkills>();

  // eslint-disable-next-line no-param-reassign
  //groupId = '5ed637f1d5991f0007f03bab';   // LoruTeam groupId

  const fetchDataFromServer = async () => {
    try {
      const response = await request.get('/api/skills/data/actives?groupId=' + groupId);
      // Parse and store statistics to stasData
      setStatsData(parseSkillData(response));
      const avgResponse = await request.get('/api/skills/actives/stats?groupId=' + groupId);
      setAvgData(avgResponse);
    } catch (e) {}
  };
  useEffect(() => {
    fetchDataFromServer();

    // refresh data every x milliseconds
    // eslint-disable-next-line no-var
    var intervalId = setInterval(fetchDataFromServer, 1000 * 120); // 2 minutes
    return () => {
      // clear interval when unmounting
      clearInterval(intervalId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // If data is not ready
  if (!statsData) {
    return <Spin />;
  }
  const wrongAnswers = (statsData.totalCount - statsData.totalSkill) / 2;
  const rightAnswers = statsData.totalCount - wrongAnswers;
  //console.log('statsdata: ', statsData);
  return (
    <div className="groupdatainfo-collapse" style={{ backgroundColor: '#fff' }}>
      <StatsCard
        localeTitle="component.lorug.group.number-of-students"
        value={avgData?.users?.length}
        prefix={<TeamOutlined />}
      />
      <StatsCard
        localeTitle="component.lorug.group.correct-total-answers"
        value={`${rightAnswers} / ${statsData.totalCount}`}
      />
      {/*<StatsCard localeTitle="component.lorug.group.results" value={statsData.totalSkillData} />*/}

      {/* <Card className="statistic-card">
                <h4><FormattedMessage id="component.lorug.group.rightWrong" /></h4>
                <DonutPie
                    data={[
                        { type: '✔️', value: Math.floor(rightAnswers / statsData.totalCount * 100) || 0 },
                        { type: '❌', value: Math.floor(wrongAnswers / statsData.totalCount * 100) || 0 }
                    ]}
                />
            </Card> */}

      <Collapse>
        <Collapse.Panel
          header={
            <>
              <FormattedMessage id="component.lotug.group.show-reports" />
              {!window.user.hasValidLicense && ' (Premium only)'}
            </>
          }
          key="dataCollapse"
          collapsible="disabled" //disabled={!window.user.hasValidLicense}
        >
          <div className="groupdatainfo-container">
            <h2>
              <FormattedMessage id="component.lorug.group.actives" /> data
            </h2>
            <SetViewedPercAverage data={avgData} />
            <StatsCard
              localeTitle="component.lorug.group.skill-average"
              value={Math.round((statsData.totalSkill / statsData.totalSkillData) * 100) / 100}
            />
            {/* avgData && <SetAverage data={avgData.data} />}
                        {avgData && <SetAverage data={avgData.data} findBest={false} /> */}
            <Card
              className="statistic-card"
              style={{ width: 200 * Object.keys(statsData.setTotals)?.length }}
            >
              <h4>
                <FormattedMessage id="component.lorug.group.rightWrong" />
                &nbsp;/&nbsp;
                <FormattedMessage id="menu.lorug.question.set" />
              </h4>
              <ColumnChart data={statsData} />
            </Card>
          </div>
        </Collapse.Panel>
      </Collapse>
    </div>
  );
};

export default GroupDataInfo;
