import { useDetectClickOutside } from '@/hooks/useDetectClickOutside';
import {
  CameraOutlined,
  DeleteOutlined,
  ExportOutlined,
  ImportOutlined,
  PlusOutlined,
  SwapOutlined,
} from '@ant-design/icons';
import { Button, Form, Input, message, Modal, Popconfirm, Space, Table, Tooltip } from 'antd';
import 'emoji-picker-element';
import type { FC } from 'react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FiSmile } from 'react-icons/fi';

import { useTranslation } from 'react-i18next';
import styles from '../style.less';
import AddImageModal from './AddImageModal';

interface TableFormDateType {
  key: number;
  question: string;
  answer: string;
  wrongAnswer1: string;
  wrongAnswer2: string;
  wrongAnswer3: string;
  editable: boolean;
  isNew: boolean;
}
interface TableFormProps {
  value: TableFormDateType[];
  onChange?: (value: TableFormDateType[]) => void;
  onSubmitCallbackSetter?: () => boolean;
}

// Unity-safe EmojiPicker wrapper component
const EmojiPicker: React.FC<{
  onEmojiClick: (event: any) => void;
  style?: React.CSSProperties;
}> = ({ onEmojiClick, style }) => {
  const ref = useRef<any>();
  const { t } = useTranslation();

  useEffect(() => {
    const picker = ref.current;

    if (picker) {
      picker.addEventListener('emoji-click', onEmojiClick);

      // Configure Unity-safe emoji settings
      picker.setAttribute('emoji-version', '12.0'); // Limit to Unicode 12.0 emojis
      picker.setAttribute('skin-tone-emoji', ' '); // Example: Set skin tone emoji

      // Set custom localization using the translation system
      const emojiPickerLocalization = {
        categories: {
          custom: t('custom'),
          'smileys-emotion': t('smileys-emotion'),
          'people-body': t('people-body'),
          'animals-nature': t('animals-nature'),
          'food-drink': t('food-drink'),
          'travel-places': t('travel-places'),
          activities: t('activities'),
          objects: t('objects'),
          symbols: t('symbols'),
          flags: t('flags'),
        },
        categoriesLabel: t('categoriesLabel'),
        emojiUnsupportedMessage: t('emojiUnsupportedMessage'),
        favoritesLabel: t('favoritesLabel'),
        loadingMessage: t('loadingMessage'),
        networkErrorMessage: t('networkErrorMessage'),
        regionLabel: t('regionLabel'),
        searchDescription: t('searchDescription'),
        searchLabel: t('searchLabel'),
        searchResultsLabel: t('searchResultsLabel'),
        skinToneDescription: t('skinToneDescription'),
        skinToneLabel: t('skinToneLabel'),
        skinTones: [
          t('skinTones.0'),
          t('skinTones.1'),
          t('skinTones.2'),
          t('skinTones.3'),
          t('skinTones.4'),
          t('skinTones.5'),
        ],
        skinTonesLabel: t('skinTonesLabel'),
      };
      picker.i18n = emojiPickerLocalization;

      picker.className = 'light';
    }
    return () => {
      if (picker) {
        picker.removeEventListener('emoji-click', onEmojiClick);
      }
    };
  }, [onEmojiClick, t]);
  return React.createElement('emoji-picker', {
    ref,
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      zIndex: 1000,
      ...style,
    },
  });
};

// EmojiTextArea component that combines TextArea with emoji functionality
const EmojiTextArea: React.FC<any> = ({ onChange, value, ...props }) => {
  const [showEmojis, setShowEmojis] = useState(false);
  const textAreaRef = useRef<any>();

  const handleEmojisEvent = useCallback(
    (event: any) => {
      let emojiUnicode = event.detail.unicode;

      // Force replace skin tone variants with default yellow versions for Unity compatibility
      // Remove all skin tone modifiers to get default yellow emoji
      emojiUnicode = emojiUnicode
        .replace(/[\u{1F3FB}-\u{1F3FF}]/gu, '') // Remove all skin tone modifiers
        .replace(/\u{200D}[\u{1F3FB}-\u{1F3FF}]/gu, ''); // Remove zero-width joiner + skin tone

      onChange({
        target: {
          value: value + emojiUnicode,
        },
      });
    },
    [onChange, value],
  );

  const ref = useDetectClickOutside({ onTriggered: () => setShowEmojis(false) });

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {showEmojis && <EmojiPicker onEmojiClick={handleEmojisEvent} />}
      <Input.TextArea
        ref={textAreaRef}
        {...props}
        value={value}
        autoSize={{ minRows: 2, maxRows: 2 }}
        style={{ ...props.style, paddingRight: '30px' }}
        onChange={(e) => onChange(e)}
      />
      {!window.isMobile && (
        <Tooltip title="Emojis">
          <div
            onClick={() => setShowEmojis(!showEmojis)}
            style={{
              position: 'absolute',
              right: '8px',
              top: '4px',
              cursor: 'pointer',
              zIndex: 1,
            }}
          >
            <FiSmile size={20} style={{ strokeWidth: 1 }} />
          </div>
        </Tooltip>
      )}
    </div>
  );
};

const QuestionTableForm: FC<TableFormProps> = ({ value, onChange, onSubmitCallbackSetter }) => {
  const { t } = useTranslation();
  const [clickedCancel, setClickedCancel] = useState(false);
  const [loading, setLoading] = useState(false);
  const [index, setIndex] = useState(0);
  const [cacheOriginData, setCacheOriginData] = useState({});
  const [data, setData] = useState<TableFormDateType[]>(value);

  const [addImageModalVisible, setAddImageModalVisible] = useState(false);
  const currentQuestion = useRef<number>();

  const getRowByKey = (key: number, newData?: TableFormDateType[]) =>
    (newData || data)?.filter((item) => item.key === key)[0];

  useEffect(() => {
    if (data && index === 0) {
      setIndex(
        Math.max(
          ...data.map((i) => {
            return i.key;
          }),
        ) + 1,
      );
    }
    return () => {};
  }, [data]);

  // TEMP HACK temp solution to make things work
  const onSubmitHook = () => {
    let noIssuesDetected = true;

    if (!data) {
      noIssuesDetected = false;
      message.warning(t('component.lorug.table.set.mandatory.long'));
      return noIssuesDetected;
    }
    const filteredData = data.filter(
      (d) =>
        !(d.question === '' && d.answer === '') ||
        (d.answer && d.wrongAnswer1 && d.wrongAnswer2 && d.wrongAnswer3),
    );
    if (filteredData.length < 6) {
      noIssuesDetected = false;
      message.warning(t('component.lorug.table.set.mandatory.questions-min'));
    }
    if (filteredData.find((d) => !(d.answer && d.question))) {
      noIssuesDetected = false;
      message.warning(t('component.lorug.table.set.mandatory.long'));
    }

    const newData = [...(filteredData as TableFormDateType[])];
    setData(newData);
    if (onChange) {
      onChange(newData);
    }
    return noIssuesDetected;
  };

  onSubmitCallbackSetter(onSubmitHook);

  const toggleEditable = (e: React.MouseEvent | React.KeyboardEvent, key: number) => {
    e.preventDefault();
    const newData = data?.map((item) => ({ ...item }));
    const target = getRowByKey(key, newData);
    if (target) {
      // 进入编辑状态时保存原始数据
      if (!target.editable) {
        cacheOriginData[key] = { ...target };
        setCacheOriginData(cacheOriginData);
      }
      target.editable = !target.editable;
      setData(newData);
    }
  };

  const newMember = () => {
    const newData = data?.map((item) => ({ ...item })) || [];

    newData.push({
      key: index,
      question: '',
      answer: '',
      wrongAnswer1: '',
      wrongAnswer2: '',
      wrongAnswer3: '',
      editable: true,
      isNew: true,
    });

    setIndex(index + 1);
    setData(newData);

    const scrollTo = document.scrollingElement?.scrollHeight ?? 0 - window.innerHeight;
    if (scrollTo > 300) scroll(0, scrollTo);
  };

  const swapQuestionAnswer = () => {
    const newDataSwapped = data?.map((item) => {
      const answer = item.answer;
      item.answer = item.question;
      item.question = answer;
      return item;
    });

    setData(newDataSwapped);
  };

  const importNewMembers = (members: []) => {
    const newData = data?.map((item) => ({ ...item })) || [];
    let localIndex = index;
    members.forEach((m) => {
      newData.push({
        key: localIndex,
        question: m[0] ?? '',
        answer: m[1] ?? '',
        wrongAnswer1: m[2] ?? '',
        wrongAnswer2: m[3] ?? '',
        wrongAnswer3: m[4] ?? '',
        editable: true,
        isNew: true,
      }),
        (localIndex += 1);
    });

    setIndex(localIndex);
    setData(newData);

    const scrollTo = document.scrollingElement?.scrollHeight ?? 0 - window.innerHeight;
    if (scrollTo > 300) scroll(0, scrollTo);
  };

  const remove = (key: number) => {
    const newData = data?.filter((item) => item.key !== key) as TableFormDateType[];
    setData(newData);
    if (onChange) {
      onChange(newData);
    }
  };

  const handleFieldChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: string,
    key: number,
  ) => {
    const newData = [...(data as TableFormDateType[])];

    const target = getRowByKey(key, newData);
    if (target) {
      target[fieldName] = e.target.value;
      setData(newData);
    }
  };

  const saveRow = (e: React.MouseEvent | React.KeyboardEvent, key: number) => {
    e.persist();
    setLoading(true);
    setTimeout(() => {
      if (clickedCancel) {
        setClickedCancel(false);
        return;
      }
      const target = getRowByKey(key) || ({} as any);
      if (!target.question || !target.answer) {
        message.error(t('component.lorug.question-message'));
        (e.target as HTMLInputElement).focus();
        setLoading(false);
        return;
      }
      delete target.isNew;
      toggleEditable(e, key);
      if (onChange) {
        onChange(data as TableFormDateType[]);
      }
      setLoading(false);
    }, 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent, key: number) => {
    if (e.key === 'Enter') {
      saveRow(e, key);
    }
  };

  const cancel = (e: React.MouseEvent, key: number) => {
    setClickedCancel(true);
    e.preventDefault();
    const newData = [...(data as TableFormDateType[])];
    // 编辑前的原始数据
    let cacheData = [];
    cacheData = newData.map((item) => {
      if (item.key === key) {
        if (cacheOriginData[key]) {
          const originItem = {
            ...item,
            ...cacheOriginData[key],
            editable: false,
          };
          delete cacheOriginData[key];
          setCacheOriginData(cacheOriginData);
          return originItem;
        }
      }
      return item;
    });
    setData(cacheData);
    setClickedCancel(false);
  };
  const handleAddImageClick = (key: number) => {
    setAddImageModalVisible(true);
    currentQuestion.current = key;
  };
  const columns = [
    {
      title: '',
      key: 'content',
      render: (text: string, record: TableFormDateType) => {
        const isImage = record.question.startsWith('https://storage.googleapis.com/loruplay');

        return (
          <div style={{ width: '100%', paddingBottom: '16px' }}>
            {/* Action buttons positioned at top right */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '-20px' }}>
              {!!record.editable && loading ? null : record.editable ? (
                record.isNew ? (
                  <Popconfirm
                    title={t('component.lorug.exercise.remove')}
                    onConfirm={() => remove(record.key)}
                  >
                    <Button type="text" danger size="small">
                      <DeleteOutlined />
                    </Button>
                  </Popconfirm>
                ) : (
                  <Space size="small">
                    <Button type="link" size="small" onClick={(e) => saveRow(e, record.key)}>
                      {t('component.lorug.exercise.ok')}
                    </Button>
                    <Button type="link" size="small" onClick={(e) => cancel(e, record.key)}>
                      {t('component.lorug.exercise.undo')}
                    </Button>
                  </Space>
                )
              ) : (
                <Space size="small">
                  <Button type="link" size="small" onClick={(e) => toggleEditable(e, record.key)}>
                    {t('component.lorug.exercise.edit')}
                  </Button>
                  <Popconfirm
                    title={t('component.lorug.exercise.remove')}
                    onConfirm={() => remove(record.key)}
                  >
                    <Button type="link" size="small" danger>
                      {t('component.noticeIcon.clear')}
                    </Button>
                  </Popconfirm>
                </Space>
              )}
            </div>

            {/* First Row: Question and Correct Answer */}
            <div
              style={{
                display: 'flex',
                gap: '16px',
                marginBottom: '12px',
                alignItems: 'flex-start',
                flexDirection: window.isMobile ? 'column' : 'row',
              }}
            >
              <div
                style={{
                  flex: window.isMobile ? 1 : 2.07,
                  width: window.isMobile ? '100%' : 'auto',
                }}
              >
                <div
                  style={{
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    color: '#1890ff',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  {t('component.lorug.question')} *
                  {record.editable && (
                    <a
                      onClick={() => handleAddImageClick(record.key)}
                      style={{
                        cursor: 'pointer',
                        color: '#1890ff',
                      }}
                      title="Add image"
                    >
                      <CameraOutlined />
                    </a>
                  )}
                </div>
                {isImage ? (
                  <img src={record.question} style={{ maxHeight: 100, maxWidth: '100%' }} />
                ) : record.editable ? (
                  <EmojiTextArea
                    value={record.question}
                    maxLength={120}
                    showCount
                    autoFocus
                    onChange={(e) => handleFieldChange(e as any, 'question', record.key)}
                    onKeyPress={(e) => handleKeyPress(e as any, record.key)}
                    placeholder={t('component.lorug.question')}
                    style={{ width: '100%', minHeight: window.isMobile ? '80px' : 'auto' }}
                    rows={window.isMobile ? 3 : 2}
                  />
                ) : (
                  <div
                    style={{
                      padding: '4px 8px',
                      background: '#f5f5f5',
                      borderRadius: '4px',
                      minHeight: window.isMobile ? '72px' : '52px',
                      lineHeight: '1.4',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {record.question}
                  </div>
                )}
              </div>

              <div
                style={{ flex: window.isMobile ? 1 : 1, width: window.isMobile ? '100%' : 'auto' }}
              >
                <div style={{ fontWeight: 'bold', marginBottom: '4px', color: '#52c41a' }}>
                  {t('component.lorug.answer.correct')} *
                </div>
                {record.editable ? (
                  <EmojiTextArea
                    value={record.answer}
                    maxLength={75}
                    showCount
                    onChange={(e) => handleFieldChange(e as any, 'answer', record.key)}
                    onKeyPress={(e) => handleKeyPress(e as any, record.key)}
                    placeholder={t('component.lorug.answer.correct')}
                    style={{ width: '100%', minHeight: window.isMobile ? '80px' : 'auto' }}
                    rows={window.isMobile ? 3 : 2}
                  />
                ) : (
                  <div
                    style={{
                      padding: '4px 8px',
                      background: '#f6ffed',
                      borderRadius: '4px',
                      minHeight: window.isMobile ? '72px' : '52px',
                      border: '1px solid #b7eb8f',
                      lineHeight: '1.4',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {record.answer}
                  </div>
                )}
              </div>
            </div>

            {/* Second Row: Wrong Answers */}
            <div
              style={{
                display: 'flex',
                gap: '16px',
                paddingLeft: '8px',
                borderLeft: '3px solid #f0f0f0',
                flexDirection: window.isMobile ? 'column' : 'row',
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    color: '#8f8f8fff',
                    fontSize: '12px',
                  }}
                >
                  {t('component.lorug.answer.incorrect')} 1
                </div>
                {record.editable ? (
                  <Tooltip placement="top" title={t('component.lorug.exercise.info')}>
                    <EmojiTextArea
                      value={record.wrongAnswer1}
                      maxLength={75}
                      showCount
                      onChange={(e) => handleFieldChange(e as any, 'wrongAnswer1', record.key)}
                      onKeyPress={(e) => handleKeyPress(e as any, record.key)}
                      placeholder={t('component.lorug.answer.incorrect')}
                      style={{ width: '100%', minHeight: window.isMobile ? '80px' : 'auto' }}
                      size="small"
                      rows={window.isMobile ? 3 : 2}
                    />
                  </Tooltip>
                ) : (
                  <div
                    style={{
                      padding: '2px 6px',
                      background: '#fff2f0',
                      borderRadius: '4px',
                      minHeight: window.isMobile ? '72px' : '40px',
                      fontSize: '12px',
                      border: '1px solid #ffccc7',
                      lineHeight: '1.4',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {record.wrongAnswer1}
                  </div>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    color: '#8f8f8fff',
                    fontSize: '12px',
                  }}
                >
                  {t('component.lorug.answer.incorrect')} 2
                </div>
                {record.editable ? (
                  <Tooltip placement="top" title={t('component.lorug.exercise.info')}>
                    <EmojiTextArea
                      value={record.wrongAnswer2}
                      maxLength={75}
                      showCount
                      onChange={(e) => handleFieldChange(e as any, 'wrongAnswer2', record.key)}
                      onKeyPress={(e) => handleKeyPress(e as any, record.key)}
                      placeholder={t('component.lorug.answer.incorrect')}
                      style={{ width: '100%', minHeight: window.isMobile ? '80px' : 'auto' }}
                      size="small"
                      rows={window.isMobile ? 3 : 2}
                    />
                  </Tooltip>
                ) : (
                  <div
                    style={{
                      padding: '2px 6px',
                      background: '#fff2f0',
                      borderRadius: '4px',
                      minHeight: window.isMobile ? '72px' : '40px',
                      fontSize: '12px',
                      border: '1px solid #ffccc7',
                      lineHeight: '1.4',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {record.wrongAnswer2}
                  </div>
                )}
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 'bold',
                    marginBottom: '4px',
                    color: '#8f8f8fff',
                    fontSize: '12px',
                  }}
                >
                  {t('component.lorug.answer.incorrect')} 3
                </div>
                {record.editable ? (
                  <Tooltip placement="top" title={t('component.lorug.exercise.info')}>
                    <EmojiTextArea
                      value={record.wrongAnswer3}
                      maxLength={75}
                      showCount
                      onChange={(e) => handleFieldChange(e as any, 'wrongAnswer3', record.key)}
                      onKeyPress={(e) => handleKeyPress(e as any, record.key)}
                      placeholder={t('component.lorug.answer.incorrect')}
                      style={{ width: '100%', minHeight: window.isMobile ? '80px' : 'auto' }}
                      size="small"
                      rows={window.isMobile ? 3 : 2}
                    />
                  </Tooltip>
                ) : (
                  <div
                    style={{
                      padding: '2px 6px',
                      background: '#fff2f0',
                      borderRadius: '4px',
                      minHeight: window.isMobile ? '72px' : '40px',
                      fontSize: '12px',
                      border: '1px solid #ffccc7',
                      lineHeight: '1.4',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {record.wrongAnswer3}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <AddImageModal
        visible={addImageModalVisible}
        onCancel={() => setAddImageModalVisible(false)}
        onOk={(uid: string) => {
          const eventti = {
            target: {
              value: uid,
            },
          };
          if (currentQuestion.current !== undefined) {
            // "Hack"
            // Give google cloud storage some time to process (or something) the newly uploaded image,
            setTimeout(() => {
              handleFieldChange(
                eventti as React.ChangeEvent<HTMLInputElement>,
                'question',
                currentQuestion.current as number,
              );
            }, 1000); // second should be enough
          }
          setAddImageModalVisible(false);
        }}
      />

      {/* <Space size="middle" style={{ marginBottom: 8 }}>
        <Button style={{ width: '100%', height: '42px' }} type="dashed" onClick={newMember}>
          <PlusOutlined />
          {t('component.lorug.exercise.add')}
        </Button>
        </Space> */}

      {/* <Button
          style={{ marginTop: 16, marginBottom: 16, height: 48 }}
          type="dashed"
          onClick={() => {
            setData([]);
          }}
        >
          <DeleteOutlined />
          Poista Kaikki Kysymykset
        </Button> */}

      <Table<TableFormDateType>
        loading={loading}
        columns={columns}
        dataSource={data}
        locale={window.locales.table}
        pagination={false}
        rowClassName={(record) => (record.editable ? styles.editable : '')}
        size="middle"
        showHeader={false}
        rowKey="key"
      />
      <Button
        style={{ width: '100%', marginTop: 16, marginBottom: 8, height: '48px' }}
        type="primary"
        onClick={newMember}
      >
        <PlusOutlined />
        {t('component.lorug.exercise.add')}
      </Button>
      <Space size={[8, 16]} wrap>
        <Button type="text" onClick={swapQuestionAnswer}>
          <SwapOutlined />
          {t('menu.lorug.exercise.swap')}
        </Button>
        <QuestionSetImportButton onCreate={importNewMembers} />
        <QuestionSetExportButton data={data} />
      </Space>
    </>
  );
};

export default QuestionTableForm;

const ImportForm: React.FC<any> = ({ visible, onCreate, onCancel }) => {
  const [form] = Form.useForm();
  const { t } = useTranslation();
  useEffect(() => {
    if (visible && navigator.clipboard.readText)
      navigator.clipboard.readText().then((r) => {
        form.setFieldsValue({ questions: r });
      });
  }, [visible]);

  return (
    <Modal
      open={visible}
      title={t('component.lorug.exercise.import')}
      okText="Ok"
      cancelText={t('component.lorug.exercise.undo')}
      onCancel={onCancel}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            form.resetFields();
            onCreate(values);
          })
          .catch((info) => {
            console.log('Validate Failed:', info);
          });
      }}
    >
      <Form
        form={form}
        layout="vertical"
        name="form_in_modal"
        // initialValues={{ modifier: 'public' }}
      >
        <Form.Item
          name="questions"
          label={t('component.question.copied')}
          rules={[{ required: true, message: t('component.question.add') }]}
        >
          <Input.TextArea autoSize={{ minRows: 3, maxRows: 12 }} autoFocus />
        </Form.Item>
      </Form>
      {/* <Form.Item name="modifier" className="collection-create-form_last-form-item">
        <Radio.Group>
          <Radio value="public">Public</Radio>
          <Radio value="private">Private</Radio>
        </Radio.Group>
      </Form.Item> */}
    </Modal>
  );
};

const QuestionSetImportButton = ({ onCreate }) => {
  const [visible, setVisible] = useState(false);
  const { t } = useTranslation();

  const onCreateTranspassing: (values: Values) => void = (values) => {
    values = values.questions.split(/\r?\n/).map((newLine) => newLine.split('\t'));
    onCreate(values);

    setVisible(false);
  };

  return (
    <div>
      <Button
        style={{ marginTop: 0, marginBottom: 0, color: 'grey' }}
        type="text"
        onClick={() => {
          setVisible(true);
        }}
      >
        <ImportOutlined />
        {t('component.lorug.exercise.import')}
      </Button>
      <ImportForm
        visible={visible}
        onCreate={onCreateTranspassing}
        onCancel={() => {
          setVisible(false);
        }}
      />
    </div>
  );
};

const QuestionSetExportButton = ({ data }: any) => {
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState('');
  const textArea = useRef(null);
  const { t } = useTranslation();
  const transformDataToString = () => {
    const stringData = data
      ?.map(
        (r: TableFormDateType) =>
          `${r?.question ?? ''}\t${r?.answer ?? ''}\t${r?.wrongAnswer1 ?? ''}\t${
            r?.wrongAnswer2 ?? ''
          }\t${r?.wrongAnswer3 ?? ''}`,
      )
      .join('\n');
    setText(stringData);
    return stringData;
  };
  const copyTextAreaToClipboard = () => {
    if (text) {
      navigator.clipboard.writeText(text);
      message.success(t('component.lorug.text-success'));
    } else message.info(t('component.lorug.text-message'));

    setVisible(false);
  };
  return (
    <div>
      <Button
        onClick={() => {
          transformDataToString();
          setVisible(true);
        }}
        style={{ marginTop: 0, marginBottom: 0, color: 'grey' }}
        type="text"
      >
        <ExportOutlined />
        {t('component.lorug.exercise.export')}
      </Button>
      <Modal
        title={t('component.lorug.exercise.export')}
        okText={t('component.lorug.close-copy')}
        cancelText={t('component.lorug.close')}
        onCancel={() => setVisible(false)}
        open={visible}
      >
        <Input.TextArea ref={textArea} autoSize={{ minRows: 3, maxRows: 12 }} value={text} />
      </Modal>
    </div>
  );
};
