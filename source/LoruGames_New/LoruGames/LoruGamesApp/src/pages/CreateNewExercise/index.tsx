import { Button, Card, Col, Form, Input, message, Popover, Row, Select } from 'antd';
import TextArea from 'antd/lib/input/TextArea';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { connect, useParams } from 'umi';

import AutoCompleteInput from '@/components/AutoCompleteInput';
import SelectLanguageDropdown from '@/components/SelectLanguageDropdown';
import { deleteExercise } from '@/services/exercise';
import request from '@/utils/request';
import { CloseCircleOutlined, InfoCircleOutlined } from '@ant-design/icons';

import EmojiInput from './components/EmojiInput';
import QuestionTableForm from './components/QuestionTableForm';
import styles from './style.less';

import type { ConnectState } from '@/models/connect';
import type { FC } from 'react';
import type { Dispatch } from 'umi';
// import 'emoji-mart/css/emoji-mart.css'
// import { Emoji, Picker } from 'emoji-mart'

type InternalNamePath = (string | number)[];

const { Option } = Select;

interface CreateNewExerciseProps {
  dispatch: Dispatch;
  submitting: boolean;
}

interface ErrorField {
  name: InternalNamePath;
  errors: string[];
}

const CreateNewExercise: FC<CreateNewExerciseProps> = ({ submitting, dispatch, currentUser }) => {
  const [form] = Form.useForm();
  const [error, setError] = useState<ErrorField[]>([]);
  const [initialData, setInitialData] = useState<any>(null);
  const params = useParams();
  // const disableFields = initialData ? true : false
  //console.log(params);
  const { t } = useTranslation();
  const fieldLabels = {
    title: t('component.lorug.table.title'),
    description: t('component.lorug.table.description'),
    subject: t('component.lorug.table.subject'),
    subjectArea: t('component.lorug.table.topic'),
    tags: t('component.lorug.table.tags'),
    publicity: t('component.lorug.table.publicity'),
    lang: t('component.lorug.table.teachinglanguage'),
  };

  useEffect(() => {
    // loading data, used when Editing existing exercise
    if (params.page && initialData === null) {
      request.get(`/api/exercises/${params.page}`).then((r) => {
        // console.log('editing', r);
        setInitialData(r.exercise);
        form.resetFields();
      });
    }
    return () => {};
  }, [initialData]);

  let tableIntegrityCheck = () => false; // INFO intended to be replaced
  const handleDeleteExercise = async () => {
    if (!initialData || !initialData.slug) {
      message.warning(
        'En tiedä mikä setti pitäisi poistaa 😔 Tätä ei ehkä ole avattu edit-toiminnolla?',
      );
      return;
    }
    if (await deleteExercise(initialData.slug)) {
      message.success('Setti poistettu');
      // history.push('/portal/exercise-browser')
    } else {
      message.error('Jokin virhe setin poistossa');
    }
  };
  const setTableIntegrityCheckCallback = (callback) => (tableIntegrityCheck = callback);
  const getErrorInfo = (errors: ErrorField[]) => {
    const errorCount = errors.filter((item) => item.errors.length > 0).length;
    if (!errors || errorCount === 0) {
      return null;
    }
    const scrollToField = (fieldKey: string) => {
      const labelNode = document.querySelector(`label[for="${fieldKey}"]`);
      if (labelNode) {
        labelNode.scrollIntoView(true);
      }
    };
    const errorList = errors.map((err) => {
      if (!err || err.errors.length === 0) {
        return null;
      }
      const key = err.name[0] as string;
      return (
        <li key={key} className={styles.errorListItem} onClick={() => scrollToField(key)}>
          <CloseCircleOutlined className={styles.errorIcon} />
          <div className={styles.errorMessage}>{err.errors[0]}</div>
          <div className={styles.errorField}>{fieldLabels[key]}</div>
        </li>
      );
    });

    return (
      <span className={styles.errorIcon}>
        <Popover
          title="Lomakkeen tarkistustiedot"
          content={errorList}
          overlayClassName={styles.errorPopover}
          trigger="click"
          getPopupContainer={(trigger: HTMLElement) => {
            if (trigger && trigger.parentNode) {
              return trigger.parentNode as HTMLElement;
            }
            return trigger;
          }}
        >
          <CloseCircleOutlined />
        </Popover>
        {errorCount}
      </span>
    );
  };
  // TODO actual integrity check missing
  const submitForm = () => {
    tableIntegrityCheck() && form?.submit();
  };
  const onFinish = (values: Record<string, any>) => {
    setError([]);
    values.subject = values.subject.toLowerCase(); // Because mongo can't handle öåäöäöåäö
    //console.log(values);
    if (initialData) {
      // request(`/api/exercises/?id=${initialData.key}`, {
      //   method: 'PUT',
      //   data: { exercise: values },
      // });
      // if(values.questions?.length <= 4)
      // message.warning('Syötä vähintään 4 kysymystä')
      // else

      request(`/api/exercises/${initialData.slug}`, {
        method: 'PUT',
        data: { exercise: values },
      }).then((r) =>
        r == 'OK'
          ? (() => {
              //history.push('/portal/group-exercises');
              message.success(t('component.lorug.table.set.update'));
            })()
          : message.warning(t('component.lorug.table.set.update.failed')),
      );
      //location.reload(); //HACK
      //form.resetFields();
      form.setFieldsValue(values); //updates current set values without page reload
    } else {
      dispatch({
        type: 'createNewExercise/submitAdvancedForm',
        payload: { exercise: values }, // slug: initialData.key  //TODO better naming for slug & key
      });
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    //('Failed:', errorInfo);
    setError(errorInfo.errorFields);
  };

  //by Miika
  // const handleEmojiSelect = (emoji) => {
  //   return console.log(emoji.native)
  // }
  //console.log('initialData: ', initialData);
  if (initialData) {
    form.setFieldsValue(initialData); // if a question set is edited this sets original values to form
  }
  return (
    <>
      <Form
        form={form}
        layout="vertical"
        requiredMark
        initialValues={initialData} // initialData?.questions
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Card title={t('menu.lorug.exercise.info')} className={styles.card} bordered={false}>
          <Row gutter={16}>
            {/* <Col sm={24}>
              <Form.Item
                label={fieldLabels.description}
                name="url"
                rules={[{ required: true, message: '请选择' }]}
              >
                <Input
                  style={{ width: '100%' }}
                  addonBefore="https://lorugames.com/"
                  addonAfter="/kutsu"
                  placeholder="kutsumis koodi"
                />
              </Form.Item>
            </Col> */}
            <Col md={12} xs={24}>
              <Form.Item
                label={fieldLabels.title}
                name="title"
                rules={[
                  {
                    required: true,
                    message: `${fieldLabels.title} ${t('component.lorug.table.set.mandatory')}`,
                  },
                ]}
              >
                <EmojiInput placeholder={fieldLabels.title} />
                {/* <button

                  >
                    <SmileOutlined />
                  </button> */}
                {/* <Picker
                  showPreview={false}
                  onClick={handleEmojiSelect(emoji)}
                  /> */}
              </Form.Item>
            </Col>

            <Col md={{ span: 12 }} xs={24}>
              <Form.Item
                label={fieldLabels.publicity}
                name="publicity"
                initialValue="public"
                rules={[
                  {
                    required: true,
                    message: `${fieldLabels.publicity} ${t('component.lorug.table.set.mandatory')}`,
                  },
                ]}
              >
                <Select placeholder="Valitse jakoasetus">
                  <Option value="private">{t('component.lorug.settings.private')}</Option>
                  <Option value="public">{t('component.lorug.settings.public')}</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col md={12} xs={24}>
              <Form.Item
                label={fieldLabels.subject}
                name="subject"
                rules={[
                  {
                    required: true,
                    message: `${fieldLabels.subject} ${t('component.lorug.table.set.mandatory')}`,
                  },
                ]}
              >
                <AutoCompleteInput
                  placeholder={fieldLabels.subject}
                  endPoint="/api/exercises/searchSubjects?search="
                />
              </Form.Item>
            </Col>
            <Col md={12} xs={24}>
              <Form.Item
                label={fieldLabels.subjectArea}
                name="subjectArea"
                rules={[
                  {
                    required: false,
                    message: `${fieldLabels.subjectArea} ${t(
                      'component.lorug.table.tags.placeholder',
                    )}`,
                  },
                ]}
              >
                <Input placeholder={fieldLabels.subjectArea} />
              </Form.Item>
            </Col>

            <Col xs={24}>
              <Form.Item
                label={fieldLabels.description}
                name="description"
                rules={[
                  {
                    required: false,
                    message: `${fieldLabels.description} ${t(
                      'component.lorug.table.tags.placeholder',
                    )}`,
                  },
                ]}
              >
                <TextArea autoSize placeholder={fieldLabels.description} />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label={fieldLabels.lang} style={{ maxWidth: '200px' }} name="lang">
                <SelectLanguageDropdown showRecentSelections />
              </Form.Item>
            </Col>
            <Col xs={24}>
              <Form.Item label={fieldLabels.tags} name="tags" rules={[{ required: false }]}>
                {/* <EditableTagGroup /> */}
                <Select
                  mode="tags"
                  style={{ width: '100%' }}
                  // onChange={handleChange}
                  tokenSeparators={[',', ';', ' ']}
                  placeholder={t('component.lorug.table.tags.placeholder')}
                />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        <Card
          title={t('menu.lorug.exercise.more')}
          bordered={false}
          styles={{
            body: {
              padding: '2px',
            },
          }}
        >
          <Form.Item name="questions">
            {/* kysymykset */}
            <QuestionTableForm onSubmitCallbackSetter={setTableIntegrityCheckCallback} />
          </Form.Item>
          {getErrorInfo(error)}
          <Button type="primary" onClick={submitForm} loading={submitting}>
            {t('component.lorug.exercise.save')}
          </Button>
          <Button
            disabled
            style={{ marginTop: 0, marginBottom: 0, height: 41, cursor: 'default' }}
            type="text"
          >
            <InfoCircleOutlined />
            {t('component.lorug.exercise.warning')}
          </Button>
        </Card>
        {/* <FooterToolbar>
          {getErrorInfo(error)}
          {currentUser.currentAuthority === 'admin' && (
            <Popconfirm onConfirm={handleDeleteExercise} title="Poistetaanko varmasti?">
              <Button type="primary" danger>
                Delete
              </Button>
            </Popconfirm>
          )}
          <Button type="primary" onClick={submitForm} loading={submitting}>
            {t('component.lorug.exercise.save')}
          </Button>
        </FooterToolbar> */}
      </Form>
      <span />
    </>
  );
};

export default connect(({ loading, user }: ConnectState): any => ({
  submitting: loading.effects['createNewExercise/submitAdvancedForm'],
  currentUser: user.currentUser,
}))(CreateNewExercise);
