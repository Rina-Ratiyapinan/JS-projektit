/** @jsxRuntime classic */

import 'dayjs/locale/fi';

import { Button, message, Table, Tooltip } from 'antd';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
// import { jsx } from '@emotion/react';
// jsx;
// export function GridiWrapper({
//   onCellClick = (cellData) => console.log(cellData),
//   groupId,
//   exercisesToGetType = 'actives',
// }) {
//   return Gridi(...arguments);
// }
import { useTranslation } from 'react-i18next';

import request from '@/utils/request';
import {
  CaretDownOutlined,
  CaretUpOutlined,
  CloseCircleTwoTone,
  SyncOutlined,
} from '@ant-design/icons';
import { css } from '@emotion/css';

const gridiProperties: any = {
  data: [],
  columns: [],
  // keys: [],
};
let preparedData = null;
let titleSkillSortDesc = false;
let originalEmails;

interface GroupData {
  id: string;
  name: string;
  code: string;
  actives: [string];
  users: [string];
}

interface Skills {
  id: string;
  userId: {
    _id: string;
    fullName: string;
    email: string;
  };
  exerciseId: {
    _id: string;
    title: string;
  };
  skillData: {
    id: number;
    skill: number;
    count: number;
  }[];
  updatedAt: Date;
}

interface SkillData {
  skills: Skills[];
  sets: [];
  users: [
    {
      email: string;
      fullName: string;
    },
  ];
}
interface PreparedData {
  data: [{ title: string }];
  users: [string];
}
const findFeelingValue = (email: string) => {};
const VerticalTitle = (email: string, translator: Function) => {
  // const { t } = useTranslation();
  return (
    <div
      // dangerouslySetInnerHTML={{
      //   __html: `<div style="-ms-writing-mode: tb-rl; -webkit-writing-mode: vertical-rl; writing-mode: vertical-rl; transform: rotate(-170deg); white-space: nowrap;">${email}</div>`,
      // }}
      style={{
        writingMode: 'vertical-rl',
        transform: 'rotate(-170deg)',
        whiteSpace: 'nowrap',
        textTransform: 'capitalize',
        marginLeft: 8,
      }}
    >
      {!window.user.hasValidLicense
        ? email == translator('component.lorug.data.group-score')
          ? email
          : email.substring(0, 3) + '...' // TEMP t( 'component.lorug.student' )
        : email}
    </div>
  );
};

const Gridi = ({
  onCellClick = (cellData) => console.log(cellData),
  groupId,
  exercisesToGetType = 'actives',
}) => {
  const { t } = useTranslation();
  const [tableWidth, setTableWidth] = useState(null);
  let [userEmails, setUserEmails] = useState<string[]>([]);

  const [feelingValues, setFeelingValues] = useState<Feeling[]>([]);

  const genericColumnWidth = 54;
  // INFO affects width of a gridi Title
  const titleWidth = window.isMobile ? 175 : 250;
  // console.log('gridissä!');

  useEffect(() => {
    fetchGridData();
    // console.log('gridieffectissä!');
  }, []);

  useEffect(() => {
    if (userEmails?.length > 0) generateTableData();
    // console.log('toisessa gridieffectissä!');
  }, [userEmails]);

  const colorBasedOnSkill = (a: number) => {
    return a === null
      ? '#EAEAEA' //grey
      : a < -4
        ? '#FF3E3C' //red
        : a <= -2
          ? '#FF9336' //orange
          : a <= 1.2
            ? '#F5D249' //yellow
            : a <= 2.6
              ? '#A6DB4A' //light green
              : '#5CCC52'; //green
  };

  const adjustColorSaturation = (col, amt) =>
    '#' + (+('0x' + col.substring(1, 8)) + amt * 0x010101).toString(16).padStart(6, 0);

  //TODO not in use??
  const transformDataForGridTable = ({ skills, sets, users }: SkillData) => {
    // console.log('griditransform: ', skills, sets, users);

    const groupResultsColumnTitle = t('component.lorug.data.group-score');
    originalEmails = [groupResultsColumnTitle, ...users?.map((u) => u.email)];
    userEmails = originalEmails;

    skills = skills.filter((sb) => sb.skillData?.length !== 0 && Array.isArray(sb?.skillData));

    // INFO class sum skillblock calculation
    const classSkillBlockId = 'class';
    const skillsClone = window.deepClone(skills);
    const sumSkillsBlock = sets.map((exercise) => {
      const exerciseSkillBlocks = skillsClone.filter(
        (seg) => seg?.exerciseId?._id === exercise?._id,
      );
      if (exerciseSkillBlocks?.length < 2) return null; //class progress - active sets/followed sets
      // if (exerciseSkillBlocks.length === 1) return exerciseSkillBlocks[0];

      const ClassSkillBlock = exerciseSkillBlocks[0];

      //TODO missing id could cause problems at some point
      ClassSkillBlock.userId = {
        _id: null,
        email: groupResultsColumnTitle,
        fullName: groupResultsColumnTitle,
      };
      ClassSkillBlock.id = classSkillBlockId;
      ClassSkillBlock.updatedAt = null;

      ClassSkillBlock.skillData = exerciseSkillBlocks.reduce((sum, e, i) => {
        if (i !== 0) {
          e.skillData.forEach((sD) => {
            // console.log('skillData: ', sD);
            const skillAtIndex = sum.find((s) => s.id == sD.id);
            sD.skill /= exerciseSkillBlocks?.length;
            if (skillAtIndex) {
              skillAtIndex.skill += sD.skill;
              skillAtIndex.count += sD.count;
            } else sum.push(sD);
            // let index = sum.findIndex((s) => s.id == sD.id);
            // if (sum[index]) {
            //   sum[index].skill += sD.skill;
            //   sum[index].count += sD.count;
            // } else sum.push(sD);
          });
        }
        return sum;
      }, exerciseSkillBlocks[0].skillData);
      skills.push(ClassSkillBlock);
      return ClassSkillBlock;
    });

    // console.log('transformDataForGridTable -> skills', JSON.stringify(skills));
    let processedSkills = skills?.map((skillDataBlock) => {
      return {
        userId: skillDataBlock.userId._id,
        email: skillDataBlock.userId.email,
        updatedAt: skillDataBlock.updatedAt,
        _id: skillDataBlock.exerciseId?._id ?? 'Not Found',
        exerciseTitle: skillDataBlock.exerciseId?.title ?? 'Not Found',
        totalCount: skillDataBlock.skillData.reduce((sum, d) => sum + d.count, 0),
        avgSkill: Number(
          skillDataBlock.skillData.reduce((sum, d) => sum + d.skill, 0) /
            skillDataBlock.skillData?.length,
        ).toFixed(1),
        //# TODO next line wont work after optimization
        viewedPerc:
          skillDataBlock.skillData?.length > 0
            ? Math.min(
                skillDataBlock.skillData?.length /
                  sets.find((exercise) => exercise._id === skillDataBlock.exerciseId?._id)
                    ?.questions?.length,
                1,
              )
            : 0,
        hardest: skillDataBlock.skillData
          .sort((a, b) => a.skill - a.count / 10000 - (b.skill - b.count / 10000))
          // .slice(0, 10)
          .map((skillD) => {
            //# TODO OPTIMIZATION correspondingQuestionData
            const correspondingQuestionData = sets
              .find((exercise) => exercise._id === skillDataBlock.exerciseId?._id)
              ?.questions.find((q) => q.key === skillD.id);

            return {
              ...correspondingQuestionData,
              skill: skillD.skill.toFixed(skillDataBlock.id === classSkillBlockId ? 1 : 0),
              count: skillD.count,
            };
          }),
      };
    });
    processedSkills = processedSkills.filter((ssi) => ssi != null);

    const reshapedData = sets.map((exercise) => {
      const exerciseData = processedSkills.filter((seg) => seg._id === exercise._id);
      const finalObject = {
        // title used by the Gridi table
        exerciseTitle: exercise.title,
      };
      exerciseData.forEach(
        (sf) =>
          (finalObject[sf.email] = {
            //# INFO added extra info for nav on Grid click
            exerciseTitle: sf?.exerciseTitle,
            email: sf?.email,
            exerciseId: sf?._id,
            userId: sf?.userId,

            totalCount: sf.totalCount,
            avgSkill: Number(sf.avgSkill),
            viewedPerc: sf.viewedPerc,
            hardest: sf.hardest,
            updatedAt: sf.updatedAt,
          }),
      );

      return finalObject;
    }); //data: ssi.filter(sii => sii.title === a.title)
    return { count: processedSkills?.length, users: originalEmails, data: reshapedData };
  };

  const fetchGridData = () => {
    setTableWidth(null);
    request
      .get('/api/skills/data/' + exercisesToGetType + '?groupId=' + groupId)
      .then((data: SkillData) => {
        preparedData = transformDataForGridTable(data);
        generateTableData(undefined, data);
        // console.log('fetchgriddata: ', data, preparedData);
      })
      .catch((e) => console.log(e));
  };

  //AI generated
  const deactivateSet = async (exerciseId) => {
    try {
      if (!exerciseId) {
        return;
      }

      const response = await request.delete(`/api/groups/actives/`, {
        data: { groupId, exerciseId },
      });
      console.log(response);

      if (response.status !== 'error') {
        // Check for success property in response

        fetchGridData();
      } else {
        // Handle specific error messages from the backend if needed
        message.error(response.message || t('component.lorug.general-error'));
      }
    } catch (error) {
      console.error('Error deactivating set:', error);
      message.error(t('component.lorug.general-error'));
    }
  };

  const generateTableData = (tableData = preparedData, rawData) => {
    console.log(tableData);
    console.log(rawData);
    gridiProperties.data = tableData.data;
    gridiProperties.columns = [
      {
        // title: 'Otsikko', //VerticalTitle('Otsikko'),
        title: (
          <>
            <Button
              onClick={(e) => {
                fetchGridData();
                e.preventDefault();
                e.stopPropagation();
              }}
              style={{ marginRight: 16 }}
            >
              <SyncOutlined />
            </Button>

            <>{t('component.lorug.table.title')}</>
          </>
        ),
        sorter: (a, b) =>
          a.exerciseTitle.toLowerCase().localeCompare(b.exerciseTitle.toLowerCase()),
        sortDirections: ['descend', 'ascend'],
        filters: tableData.data.map((d) => {
          return { value: d.exerciseTitle, text: d.exerciseTitle, exerciseId: d._id };
        }),
        onFilter: (value, record) => record.exerciseTitle === value,
        dataIndex: 'exerciseTitle',
        key: 'exerciseTitle', // Key is important

        render: (title: string, record: any) => {
          const rawSetData = rawData?.sets?.find((s) => s.title === record.exerciseTitle);
          const id = rawSetData?._id;
          return (
            <div
              style={{ cursor: 'pointer' }}
              onClick={() => {
                const usersWithData = {
                  ...gridiProperties.data.find((d) => d.exerciseTitle === title),
                };
                if (Object.keys(usersWithData)?.length < 2) return;
                delete usersWithData.exerciseTitle;
                const usersWDSorted = Object.keys(usersWithData).sort(function (a, b) {
                  return titleSkillSortDesc
                    ? usersWithData[a]?.avgSkill - usersWithData[b]?.avgSkill
                    : usersWithData[b]?.avgSkill - usersWithData[a]?.avgSkill;
                });
                const missingNames = originalEmails.filter((name) => !usersWDSorted.includes(name));
                // HACK does not update on second click without setting to null
                setTableWidth(null);
                setUserEmails([...usersWDSorted, ...missingNames]);
                titleSkillSortDesc = !titleSkillSortDesc;
                // setTableWidth(350);
              }}
            >
              <div style={{ position: 'absolute', right: 5, color: 'rgb(191, 191, 191)' }}>
                <CaretDownOutlined style={{ width: 10 }} rotate={90} />
                <CaretUpOutlined rotate={90} />
              </div>
              <div style={{ overflowX: 'hidden', textOverflow: 'ellipsis', marginRight: 32 }}>
                {title}
                <Button
                  onClick={() => deactivateSet(id)}
                  style={{ position: 'absolute', right: 5, top: 10 }}
                >
                  <CloseCircleTwoTone twoToneColor={window.colors.warning} />
                </Button>
              </div>
            </div>
          );
        },
        key: 'key',
        // width: tableWidth,
        textWrap: 'word-break',
        ellipsis: true,
        fixed: window.isMobile ? '' : 'left',
      },
      ...(userEmails?.map((userEmail, index) => {
        // console.log('useremail: ', userEmail, index);
        return {
          title: () => (
            <div className="gridi-emoji-email">
              {index > 0 && (
                <span className="gridi-emoji">
                  {rawData?.users?.find((u) => u.email === userEmail)?.feeling?.value}
                </span>
              )}
              {/* translaattori propsina jee */}
              {VerticalTitle(userEmail.split('@')[0].split('.').join(' '), t)}
            </div>
          ),

          sortDirections: ['descend', 'ascend'],
          sorter: (a, b) => a[userEmail]?.avgSkill ?? -99 - b[userEmail]?.avgSkill ?? -99,
          dataIndex: userEmail,
          key: userEmail,
          width: genericColumnWidth,
          textWrap: 'word-break',
          ellipsis: true,
          render: (cellData) => (
            <Tooltip
              //# TODO TEMP remove
              // trigger={cellData?.totalCount > 0 ? 'hover' : 'click'}
              color={adjustColorSaturation(colorBasedOnSkill(cellData?.avgSkill), -25)}
              overlayStyle={{ maxWidth: 1050 }}
              placement="topLeft"
              title={
                !window.user.hasValidLicense ? (
                  <>See the full data and names with the premium license</>
                ) : !cellData ? (
                  <p>{t('component.lorug.data.info-message')}</p>
                ) : (
                  <div
                    style={{
                      whiteSpace: 'pre-wrap',
                      fontWeight: 400,
                      width: '100%',
                      marginRight: 16,
                    }}
                  >
                    {userEmail + ' - '}
                    {cellData?.exerciseTitle ?? ''}
                    {cellData?.updatedAt
                      ? t('component.lorug.data.played') + moment(cellData?.updatedAt).fromNow()
                      : ''}
                    {/* {moment(cellData?.updatedAt).format('YYYY-MM-DD HH:mm')} */}
                    <div style={{ whiteSpace: 'pre-wrap', fontWeight: 600 }}>
                      {`${Number(cellData?.avgSkill).toFixed(2)} ${t(
                        'component.lorug.data.average',
                      )}
                      ${(Number(cellData?.viewedPerc) * 100).toPrecision(3)}% ${t(
                        'component.lorug.data.completed',
                      )}
                      ${Number(cellData?.totalCount)} ${t('component.lorug.given.answers')}

                      ${t('component.lorug.data.lowest')}`}
                    </div>
                    <div>
                      {`${t('component.lorug.data.proficiency')}\t  ${t(
                        'component.lorug.data.answ',
                      )}`}{' '}
                    </div>
                    <div
                      css={css`
                        &::-webkit-scrollbar {
                          width: 11px;
                        }
                        &::-webkit-scrollbar-track {
                          background: ${colorBasedOnSkill(cellData?.avgSkill)};
                          border-radius: 6px;
                        }
                        &::-webkit-scrollbar-thumb {
                          background-color: ${adjustColorSaturation(
                            colorBasedOnSkill(cellData?.avgSkill),
                            -25,
                          )};
                          border: 3px solid ${colorBasedOnSkill(cellData?.avgSkill)};
                          border-radius: 6px;
                        }
                      `}
                      style={{ maxHeight: 200, overflowY: 'auto', scrollbarColor: 'white' }}
                    >
                      {`${cellData?.hardest
                        ?.map(
                          ({ question, answer, skill, count }) =>
                            // INFO space + tab, temp spolution - helps to minimize row shifting
                            `${skill}\t \t  ${count}${' '}${' '}\t${' '}\t${
                              question ?? t('component.lorug.question')
                            }    =  ${answer ?? t('component.lorug.answer')}`,
                        )
                        .join('\n')}`}
                    </div>
                  </div>
                )
              }
            >
              {/* INFO  Gridi Cell */}
              <div
                style={{ cursor: 'pointer' }}
                onClick={() =>
                  !window.user.hasValidLicense
                    ? null
                    : onCellClick({
                        ...cellData,
                        shownExercisesType: exercisesToGetType,
                        userEmail: userEmail,
                      })
                }
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: genericColumnWidth,
                    width: genericColumnWidth + 1,
                    backgroundColor: '#F9F9F9',
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    borderRadius: '5px',
                    left: 1,
                    top: 0,
                    height: genericColumnWidth,
                    width:
                      genericColumnWidth *
                      (cellData?.viewedPerc > 1 ? 1 : cellData?.viewedPerc ?? 1),
                    backgroundColor: colorBasedOnSkill(cellData?.avgSkill ?? null),
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 16,
                    left: 11,
                  }}
                >
                  <p style={{ backgroundColor: '#F9F9F9cc', paddingLeft: 4, paddingRight: 4 }}>
                    {cellData?.avgSkill?.toFixed(1)}
                  </p>
                </div>
              </div>
            </Tooltip>
          ),
        };
      }) ?? []),
    ];
    setTableWidth((gridiProperties.columns?.length - 1) * (genericColumnWidth + 1) + titleWidth);
  };

  return (
    <>
      {tableWidth ? (
        <Table
          size="large"
          style={{ maxWidth: tableWidth + 17 }}
          dataSource={gridiProperties.data}
          columns={gridiProperties.columns}
          scroll={{ x: tableWidth }} // y: 600
          locale={{
            ...window.locales.table,
            emptyText: (
              <strong style={{ color: 'red' }}>{t('component.lorug.group.exercise-empty')}</strong>
            ),
          }}
          pagination={false}
        />
      ) : null}
    </>
  );
};

export default Gridi;
