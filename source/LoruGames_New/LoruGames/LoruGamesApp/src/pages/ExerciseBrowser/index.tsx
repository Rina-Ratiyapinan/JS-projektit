/** @jsxRuntime classic */
import { connect, history } from 'umi';

import type { ExerciseDataType } from '@/globalDataTypes';
import request from '@/utils/request';
import {
  CopyOutlined,
  LoadingOutlined,
  PlayCircleOutlined,
  SearchOutlined,
  StarOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Card,
  Drawer,
  FloatButton,
  Input,
  List,
  message,
  Tag,
  Tooltip,
} from 'antd';
import Paragraph from 'antd/lib/typography/Paragraph';
import Text from 'antd/lib/typography/Text';
import moment from 'moment';
import type { Dispatch, FC } from 'react';
import React, { useEffect, useState } from 'react';
import ExercisePreview from '../ExercisePreview';
import type { StateType } from './model';
/** @jsx jsx */
import ActivateSetModal from '@/components/ActivateSetModal';
import SelectLanguageDropdown from '@/components/SelectLanguageDropdown';
import { languages } from '@/components/SelectLanguageDropdown/languages';
import type { ConnectState } from '@/models/connect';
import { jsx } from '@emotion/react';
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';
// import { getLocale } from 'umi';
import AdminButtons from './components/AdminButtons';
import MostCommonSubjects from './components/MostCommonSubjects';
jsx;

const pageSize = 5;
interface ExerciseBrowserProps {
  dispatch: Dispatch<any>;
  exerciseBrowser: StateType;
  loading: boolean;
}

const IconText = ({ icon, text, tooltip }) => (
  <Tooltip title={tooltip}>
    <span>
      {React.createElement(icon, { style: { marginRight: 8 } })}
      {text}
    </span>
  </Tooltip>
);

const ExerciseBrowser: FC<ExerciseBrowserProps> = ({
  dispatch,
  location,
  // exerciseBrowser: { list },
  loading,
  currentUser,
}) => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [selectedExercise, setExercise] = useState<ExerciseDataType>();
  const [list, setList] = useState<ExerciseDataType[]>([]);

  // State for activateSetModal
  const [showActivateSetModal, setShowActivateSetModal] = useState<boolean>(false);

  const [searchString, setSearchString] = useState('');
  const [searchLanguage, setSearchLanguage] = useState('');

  const [setsLoading, setSetsLoading] = useState(false);

  //const translate = useIntl();

  const fetchSets = async (search?: string, lang?: string) => {
    try {
      setSetsLoading(true);
      const sets = await request.get(
        // `/api/exercises/`,
        `/api/exercises/browse?search=${search || searchString}&lang=${lang || searchLanguage}`,
      );
      //console.log('sets: ', sets, search, searchString === '');
      if (!sets.status) setList(sets.exercises); // !sets.status = not error
      setSetsLoading(false);
    } catch (e) { }
  };
  const handleDeleteSet = async (set: ExerciseDataType) => {
    const result = await request.delete(`/api/exercises/${set.slug}`);
    if (result === 'ok') {
      setList(list.filter((exercise) => exercise.slug !== set.slug)); // Filter deleted set from the list
      message.success('Setti ' + set.title + ' poistettu');
    } else {
      message.error('Virhe setin poistossa');
    }
  };

  const getUserLanguage = () => {
    // const langCode = getLocale().split('-')[0]; // Get the language code. fi-FI -> fi
    const langCode = i18n.language;
    if (languages.find((l) => l.code === langCode)) {
      // Check if the language exists in languages
      return langCode;
    }
    return 'en';
  };

  useEffect(() => {
    // if search language is not set, use browser's language
    if (searchLanguage === '') {
      setSearchLanguage(() => getUserLanguage());
    }
    if (searchLanguage !== '' || searchString !== '') fetchSets();
    //    fetchProperSets();
    //console.log('useEffectissä');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchLanguage]);

  // i18n.language.split('-')[0] !== searchLanguage
  //   ? setSearchLanguage(i18n.language.split('-')[0])
  //   : false;
  /*
    const fetchStart = () => {
      dispatch({
        type: 'exerciseBrowser/fetch',
        payload: {
          // count: 5,
        },
      });
    };
  */

  //FIX
  const fetchMore = () => {
    dispatch({
      type: 'exerciseBrowser/appendFetch',
      payload: {
        count: pageSize,
      },
    });
  };

  /*
    const checkForFetchMore = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop ===
        document.scrollingElement?.scrollHeight
      ) {
        fetchMore();
      }
    };
  */
  /*
   const fetchProperSets = () => {
     let searchQuery = location.query.search ? `?search=${location.query.search}` : '';

     request.get(`/api/exercises${searchQuery}`).then((r) => {
       setList(r.exercises);
     });
   };
   */
  /*
      useEffect(() => {
        fetchProperSets();
        // fetchStart()
        // window.addEventListener('scroll', checkForFetchMore);
        // return function clenup() {
        //   window.removeEventListener('scroll', checkForFetchMore);
        // };
      }, [location]);
    */
  const showDrawer = (item: ExerciseDataType) => {
    setExercise(item);
    setVisible(true);

  };

  const onDrawerClose = () => {
    setVisible(false);
  };
  /* const Search = (text: string) => {
     // let searchQuery = text ? `?search=${text}` : '';
     // history.push(`/portal/exercise-browser${searchQuery}`);
     fetchSets();
   };
 */
  /*
      const formItemLayout = {
        wrapperCol: {
          xs: {
            span: 24,
          },
          sm: {
            span: 24,
          },
          md: {
            span: 12,
          },
        },
      };
    */
  const loadMore = list.length > 0 && (
    <div
      style={{
        textAlign: 'center',
        marginTop: 16,
      }}
    >
      <Button
        onClick={fetchMore}
        //disabled
        style={{
          paddingLeft: 48,
          paddingRight: 48,
        }}
      >
        {loading ? (
          <span>
            <LoadingOutlined /> {t('component.lorug.loading')}
          </span>
        ) : (
          t('component.lorug.load')
        )}
      </Button>
    </div>
  );

  return (
    <>
      {selectedExercise && (
        <ActivateSetModal
          onCancel={() => setShowActivateSetModal(false)}
          visible={showActivateSetModal}
          set={selectedExercise}
          onOk={(val) => {
            // If only one group was selected, redirect to that group's dashboard
            if (val.selectedGroups.length === 1) {
              history.push(`/portal/group-view/${val.selectedGroups[0].code}`);
              // otherwise just close the modal
            } else {
              setShowActivateSetModal(false);
            }
          }}
        />
      )}

      <Card
      // style={{
      //   marginTop: 64,
      // }}
      // bordered={false}
      // bodyStyle={{
      //   padding: '32px 0px 32px 0px',
      // }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchSets();
          }}
        >
          <Input
            placeholder={t('menu.lorug.exercise.search')}
            size="large"
            style={{ width: '33vw' }}
            onChange={(e) => setSearchString(e.target.value)}
            value={searchString}
          />
          &nbsp;
          <SelectLanguageDropdown
            showRecentSelections
            size="large"
            onChange={(value) => setSearchLanguage(value)}
            value={searchLanguage}
          />
          &nbsp;
          <Button icon={<SearchOutlined />} size="large" type="primary" htmlType="submit" />
        </form>
        <MostCommonSubjects
          language={searchLanguage}
          onSubjectClick={(subject) => {
            setSearchString(subject);
            fetchSets(subject);
          }}
        />
        <List
          size="large"
          loading={setsLoading}
          rowKey="id"
          itemLayout="vertical"
          loadMore={loadMore}
          dataSource={list}
          renderItem={(item: ExerciseDataType) => (
            <List.Item
              onClick={() => { showDrawer(item) }}
              style={{ cursor: 'pointer', marginTop: 0, paddingTop: 16, borderBottomWidth: 2 }}
              key={item.key}
              actions={[
                <IconText
                  tooltip={t('component.lorug.followers')}
                  icon={StarOutlined}
                  text={item.likes}
                  key="list-vertical-star-o"
                />,
                <IconText
                  tooltip={t('component.lorug.copied')}
                  icon={CopyOutlined}
                  text={item.clones}
                  key="list-vertical-like-o"
                />,
                <Button
                  name="use-button"
                  key="buttoni"
                  icon={<PlayCircleOutlined />}
                  onClick={(event) => {
                    setExercise(item);
                    setShowActivateSetModal(true);
                    event.stopPropagation();
                  }}
                >
                  {t('component.lorug.exercise.sets.use')}
                </Button>,
                <Text type="secondary" key="language-code">
                  {item.lang?.toUpperCase() || '-'}
                </Text>,
                // <IconText
                //   icon={MessageOutlined}
                //   text={item.comments}
                //   key="list-vertical-message"
                // />,
                <Text type="secondary" key="list-item-updated">
                  {t('component.lorug.updated' /*oh no shows fromNow only in ENG */)}{' '}
                  {moment(item.updatedAt).fromNow()}
                </Text>,
                <AdminButtons
                  key="admin-buttons"
                  userAuthority={currentUser.currentAuthority}
                  exercise={item}
                  onDeleteExercise={handleDeleteSet}
                />,
              ]}
              extra={
                <span>
                  {item.tags?.map((v) => (
                    <Tag color="blue" key={`item-tag-${v}`}>
                      {v}
                    </Tag>
                  ))}
                </span>
              }
            >{item.author ? <List.Item.Meta
              avatar={
                <Avatar
                  src={(item.author as ExerciseDataType['author'] & { image: string })?.image}
                />
              }
              title={
                <>
                  <a href={item.href}>{item.title}</a> - <a href="#">{item.author?.username}</a>
                </>
              }
              description={
                item.subject
                  ? `${item.subject}${item.subjectArea ? ` - ${item.subjectArea}` : ''}`
                  : null
              }
            /> : <></>}

              <Paragraph
                ellipsis={{
                  rows: 1,
                  expandable: true,
                  onExpand: (e) => e.stopPropagation(),
                }}
              >
                {item.description}
              </Paragraph>
            </List.Item>
          )}
        />
      </Card>
      {visible && selectedExercise ? (
        <Drawer
          title={t('menu.lorug.exercise.more')} //ELINA translationfeedback
          placement="right"
          closable
          onClose={onDrawerClose}
          open={visible}
          width={
            window.innerWidth > 1300
              ? window.innerWidth * 0.5
              : window.innerWidth > 900
                ? 800
                : window.innerWidth - 100
          }
        >
          <ExercisePreview selectedExerciseId={selectedExercise.slug} />
        </Drawer>
      ) : (
        ''
      )}
      <FloatButton.BackTop />
    </>
  );
};

export default connect(
  ({
    exerciseBrowser,
    loading,
    user,
  }: {
    exerciseBrowser: StateType;
    user: ConnectState['user'];
    loading: {
      models: any;
      //  {

      // [key: string]: boolean;
      // };
    };
  }) => ({
    exerciseBrowser,
    currentUser: user.currentUser,
    loading: loading.models.exerciseBrowser,
  }),
)(ExerciseBrowser);
