import request from '@/utils/request';
import { Divider, message, Popconfirm, Table } from 'antd';
import React, { useEffect, useState } from 'react';
import { history, Link } from 'umi';

import { unfavoriteExercise } from '@/services/exercise';
import { useTranslation } from 'react-i18next';

const VerticalTitle = (title: string) => (
  <div
    dangerouslySetInnerHTML={{
      __html: `<div style="-ms-writing-mode: tb-rl; -webkit-writing-mode: vertical-rl; writing-mode: vertical-rl; transform: rotate(0deg); white-space: nowrap;">${title}</div>`,
    }}
   />
);
// TODO remove need for forceupdate
const ExerciseTable: React.FC<any> = (props) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [data, setData] = useState([]);
  const { t } = useTranslation();

  const columns = [
    {
      title: t('component.lorug.table.title'),
      dataIndex: 'title',
      width: '100px',
    },
    {
      title: VerticalTitle(t('component.lorug.table.subject')),
      dataIndex: 'subject',
      width: '10px',
    },
    {
      title: t('component.lorug.table.topic'),
      dataIndex: 'subjectArea',
    },
    {
      title: t('component.lorug.answer.actions'),
      dataIndex: 'operation',
      render: (text, record) =>
        data.length >= 1 ? (
          <>
            <Popconfirm
              title={t('component.lorug.exercise.remove')}
              onConfirm={() => {
                setData(data.filter((i) => i.slug !== record.slug));
                unfavoriteExercise(record);
              }}
            >
              <a>{t('component.noticeIcon.clear')}</a>
            </Popconfirm>
            <Divider type="vertical" />
            <Link to={`/portal/exercises/${record.slug}`}>
              {t('component.lorug.exercise.edit')}
            </Link>
          </>
        ) : null,
    },
  ];

  // handleDelete = (key) => {
  //   const dataSource = [...this.state.dataSource];
  //   this.setState({
  //     dataSource: dataSource.filter((item) => item.key !== key),
  //   });
  // };

  useEffect(() => {
    request.get('/api/exercises/favorited').then((d) => {
      setData(d.exercises);
      setSelectedRowKeys(d.actives);
    });
  }, []);

  const onSelectChange = (selectedRowKeys: any) => {
    return request('/api/groups/actives', {
      method: 'POST',
      data: { actives: selectedRowKeys },
    }).then((r) => {
      // TODO LOCALIZATION
      if (r === 'OK') {
        message.warn(t('component.lorug.groupjoin.first'));
        history.push('/portal/groups-management');
      } else if (r === 'Created') setSelectedRowKeys(selectedRowKeys);
    });
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    hideDefaultSelections: true,
  };
  return (
    <Table
      rowSelection={rowSelection}
      columns={columns}
      dataSource={data}
      locale={window.locales.table}
    />
  );
};

export default ExerciseTable;
