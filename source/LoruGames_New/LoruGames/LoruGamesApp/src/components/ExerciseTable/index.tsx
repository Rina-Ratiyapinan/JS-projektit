import { Button, Collapse, Divider, message, Popconfirm, Table, Tooltip } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'umi';

import { favoriteExercise, unfavoriteExercise } from '@/services/exercise';
import request from '@/utils/request';
import { PlayCircleOutlined } from '@ant-design/icons';

import ActivateSetModal from '../ActivateSetModal';
import ExercisePreviewDrawer from '../ExercisePreviewDrawer';

import type { ExerciseDataType } from '@/globalDataTypes';
// TODO remove need for forceupdate
const ExerciseTable: React.FC<any> = () => {
  const { t } = useTranslation();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [data, setData] = useState<ExerciseDataType[]>([]);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>();
  const [selectedExercise, setSelectedExercise] = useState<ExerciseDataType>();

  // if address bar has ?setCreated, activateSetModal = true
  const [activateSetModal, setActivateSetModal] = useState<boolean>(
    false,
    //'setCreated' in (location as any).query,
  );

  const handleExpandExercise = (exerciseSlug: string) => {
    setSelectedExerciseId(() => exerciseSlug);
    setDrawerVisible(true);
  };

  const sorterFunction = (a: ExerciseDataType, b: ExerciseDataType, field: any) => {
    if (!a[field]) return 1;
    if (!b[field]) return -1;
    return a[field].toLocaleLowerCase() < b[field].toLocaleLowerCase() ? -1 : 1;
  };
  const columns = [
    {
      title: t('component.lorug.table.title'),
      dataIndex: 'title',
      //width: '40%',
      render: (text: unknown, record: ExerciseDataType) => (
        <a onClick={() => handleExpandExercise(record.slug)}>{record.title}</a>
      ),
      sorter: (a: ExerciseDataType, b: ExerciseDataType) => sorterFunction(a, b, 'title'),
    },
    {
      title: '',
      render: (text: unknown, record: ExerciseDataType) => {
        if (record.isEditable && !record.favorited) return null; // Hide use button from archived sets
        return (
          <Tooltip title={t('menu.lorug.activateQuestionsToolTip')}>
            <Button
              icon={<PlayCircleOutlined />}
              onClick={() => {
                setSelectedExercise(record);
                setActivateSetModal(true);
              }}
            >
              {/*<FormattedMessage id='component.lorug.exercise.sets.use' />*/}
            </Button>
          </Tooltip>
        );
      },
    },
    {
      title: t('component.lorug.table.subject'),
      dataIndex: 'subject',
      responsive: ['sm'],
      sorter: (a: ExerciseDataType, b: ExerciseDataType) => sorterFunction(a, b, 'subject'),
    },
    {
      title: t('component.lorug.table.topic'),
      dataIndex: 'subjectArea',
      responsive: ['sm'],
      sorter: (a: ExerciseDataType, b: ExerciseDataType) => sorterFunction(a, b, 'subjectArea'),
    },
    {
      title: t('component.lorug.answer.actions'),
      dataIndex: 'operation',
      responsive: ['sm'],
      render: (text: unknown, record: ExerciseDataType) =>
        data.length >= 1 && !(record.isEditable && !record.favorited) ? (
          <>
            <Popconfirm
              title={t('component.lorug.exercise.remove')}
              onConfirm={async () => {
                await unfavoriteExercise(record);
                setData(data.filter((i) => i.slug !== record.slug));
              }}
            >
              <a>
                {record.isEditable
                  ? t('component.lorug.question.set.archive')
                  : t('component.lorug.question.set.follow-stop')}
              </a>
            </Popconfirm>
            <Divider type="vertical" />
            {record?.isEditable && (
              <Link to={`/portal/exercises/${record.slug}`}>
                {t('component.lorug.exercise.edit')}
              </Link>
            )}
          </>
        ) : (
          <>
            <a
              onClick={async () => {
                await favoriteExercise(record);
                setData(data.concat({ ...record, favorited: true }));
              }}
            >
              {t('component.lorug.question.set.restore')}
            </a>
          </>
        ),
    },
  ];

  useEffect(() => {
    request.get('/api/exercises/favorited').then((d) => {
      setData(d.exercises);
      setSelectedRowKeys(d.actives);
    });
  }, []);

  return (
    <>
      <ActivateSetModal
        visible={activateSetModal}
        onCancel={() => setActivateSetModal(false)}
        set={
          selectedExercise ||
          data?.reduce((newest, current) => {
            if (!current.createdAt) return newest;
            if (!newest?.createdAt) return current;
            if (new Date(current.createdAt).getTime() > new Date(newest.createdAt).getTime()) {
              return current;
            }
            return newest;
          }, {} as ExerciseDataType)
        }
        onOk={() => {
          message.success('Set activated!');
          setActivateSetModal(false);
        }}
      />
      <ExercisePreviewDrawer
        visible={drawerVisible}
        selectedExerciseId={selectedExerciseId}
        onClose={() => setDrawerVisible(false)}
        hideCopyAndFollowButtons
      />
      <h2>{t('menu.lorug.exercise.mine')}</h2>
      <Table
        columns={columns}
        defaultSortOrder="descend"
        dataSource={data?.filter((e) => e.isEditable)}
        locale={window.locales.table}
        pagination={false}
      />
      <h2 style={{ marginTop: '2vh' }}>{t('component.lorug.exercise.sets.followed')}</h2>
      <Table
        columns={columns}
        defaultSortOrder="descend"
        dataSource={data?.filter((e) => !e.isEditable)}
        locale={window.locales.table}
        pagination={false}
      />

      <Collapse style={{ marginTop: '3vh' }} destroyInactivePanel>
        <Collapse.Panel
          key="archived-sets"
          header={t('component.lorug.question.set.archived-sets')}
        >
          <ArvhivedExercises columns={columns} key="collapse" data={data} />
        </Collapse.Panel>
      </Collapse>
    </>
  );
};
// Create exercise table for archived sets. 'data' is used to trigger rerendering when parent data changes
function ArvhivedExercises({ columns, data }: { columns: any[]; data: ExerciseDataType[] }) {
  const [archivedSets, setArchivedSets] = useState<ExerciseDataType[]>([]);

  useEffect(() => {
    request.get('/api/exercises/archived').then((res) => {
      if (res.status !== 404) setArchivedSets(res);
    });
  }, [data]);

  if (!archivedSets || archivedSets.length < 1) {
    return null;
  }
  // console.log('Data:', archivedSets)
  return (
    <Table
      columns={columns}
      dataSource={archivedSets}
      pagination={false}
      locale={window.localStorage.table}
    />
  );
}
export default ExerciseTable;
