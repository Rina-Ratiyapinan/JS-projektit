import type { Dispatch, FC} from 'react';
import React, { useEffect, useState } from 'react';

import { CopyOutlined, FileAddOutlined, FileExcelOutlined } from '@ant-design/icons';
import { PageHeader } from '@ant-design/pro-layout';
import {
  Button,
  Divider,
  notification,
  Row,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { useTranslation } from 'react-i18next';
import { connect } from 'umi';

import ReportButton from '@/components/ReportButton';
import type { StateType } from '@/models/exercise';
import request from '@/utils/request';

import './index.less';

const { Paragraph } = Typography;

const Content = ({ children, extraContent }) => {
  return (
    <Row>
      <div style={{ flex: 1 }}>{children}</div>
      <div className="image">{extraContent}</div>
    </Row>
  );
};

interface ExercisePreviewProps {
  selectedExerciseId: string;
  dispatch: Dispatch<any>;
  selectedExercise: StateType;

  loading: boolean;

  hideCopyAndFollowButtons?: boolean;
}

// TODO cleanup required
const ExercisePreview: FC<ExercisePreviewProps> = ({
  selectedExerciseId,
  dispatch,
  loading,
  selectedExercise: { item, isFavorited },
  hideCopyAndFollowButtons = false,
}) => {
  const { t } = useTranslation();
  const [cloneLoading, setCloneLoading] = useState(false);
  useEffect(() => {
    // if (typeof selectedExerciseId !== 'undefined')
    dispatch({
      type: 'selectedExercise/fetch',
      payload: {
        slug: selectedExerciseId,
      },
    });
  }, []);

  const favorite = () => {
    dispatch({
      type: 'selectedExercise/favorite',
      payload: {
        slug: selectedExerciseId,
      },
    });
  };

  const unfavorite = () => {
    dispatch({
      type: 'selectedExercise/unfavorite',
      payload: {
        slug: selectedExerciseId,
      },
    });
  };

  const clone = () => {
    setCloneLoading(true);
    request.post('/api/exercises/' + selectedExerciseId + '/clone').then((r) => {
      if (r === 'OK')
        notification.success({
          message: t('component.lorug.question.set.copy-success'),
        });
      else
        notification.error({
          message: t('component.lorug.question.set.copy-fail'),
        });
      setCloneLoading(false);
    });
  };

  return item != null ? (
    <div id="components-page-header-demo-content">
      <PageHeader
        title={
          <>
            {item.title} - <a href="#">{item.author.username}</a>
          </>
        }
        // subTitle={`${item.subject} - ${item.subjectArea}`}
        extra={
          [
            // <Button key="3">Anna Tähti</Button>,
            // <Button key="2">Tee kopio</Button>,
            // <Button key="1" type="primary">
            //   Pelaa
            // </Button>,
            // <DropdownMenu key="more" />,
          ]
        }
        avatar={{ src: item.author.avatar }}
      >
        <Content
        // extraContent={
        //   <img
        //     src="https://gw.alipayobjects.com/zos/antfincdn/K%24NnlsB%26hz/pageHeader.svg"
        //     alt="content"
        //     width="100%"
        //   />
        // }
        >
          <p>
            {t("component.lorug.table.subject") }: <b>{item.subject}</b> <br />
            {t("component.lorug.table.topic" ) }: <b>{item.subjectArea}</b>
          </p>
          <Divider />
          {item.description}
        </Content>
        <Row style={{ marginTop: 16, marginBottom: 32 }}>
          {item.tags.map((v) => (
            <Tag color="">{v}</Tag>
          ))}
        </Row>
{/* 
        //TODO remove as useless  if not 
        */}
        {/* {!hideCopyAndFollowButtons && (
          <Row style={{ marginTop: 0, marginBottom: 32 }}>
            <Space>
              <Tooltip title={t('component.lorug.question.set.current-message')}>
                {isFavorited ? (
                  <Button icon={<FileExcelOutlined />} type="primary" danger onClick={unfavorite}>
                    {t('component.lorug.question.set.follow-stop')}
                  </Button>
                ) : (
                  <Button icon={<FileAddOutlined />} type="primary" onClick={favorite}>
                    {t('component.lorug.question.set.follow')}
                  </Button>
                )}
              </Tooltip>
              <Tooltip title={t('component.lorug.question.set.current-copy')}>
                <Button
                  icon={<CopyOutlined />}
                  type="primary"
                  onClick={clone}
                  loading={cloneLoading}
                >
                  {t('component.lorug.question.set.copy')}
                </Button>
              </Tooltip>
            </Space>
          </Row>
        )} */}
        <Divider
          orientation="left"
          style={{ color: '#333', fontWeight: 'normal', marginBottom: '0px' }}
        >
          {t('component.lorug.question.set')}
        </Divider>

        <Table
          size="small"
          pagination={false} //{{ position: ['topLeft'] }}
          dataSource={item.questions}
          columns={[
            {
              title: t('component.lorug.question'),
              dataIndex: 'question',
              render: (value: string) => {
                // if question is an image
                if (value.startsWith('https://storage.googleapis.com/loruplay')) {
                  return <img src={value} className="exercise-image" />;
                } else return <span>{value}</span>;
              },
            },
            {
              title: t('component.lorug.answer.correct'),
              dataIndex: 'answer',
            },
            // {
            //   title: t('component.lorug.answer.incorrect'),
            //   dataIndex: 'wrongAnswer1',
            // },
            // {
            //   title: t('component.lorug.answer.incorrect'),
            //   dataIndex: 'wrongAnswer2',
            // },
            // {
            //   title: t('component.lorug.answer.incorrect'),
            //   dataIndex: 'wrongAnswer3',
            // },
          ]}
          locale={window.locales.table}
        />
        <ReportButton slug={item.slug} />
      </PageHeader>
    </div>
  ) : null;
};

// export default ExercisePreview;

export default connect(
  ({
    selectedExercise,
    loading,
  }: {
    selectedExercise: StateType;
    loading: { models: Record<string, boolean> };
  }) => ({
    selectedExercise,
    loading: loading.models.selectedExercise,
  }),
)(ExercisePreview);
