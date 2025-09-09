import { Badge, Button, Divider, Form, Input, Modal, notification, Table } from 'antd';
import TextArea from 'antd/lib/input/TextArea';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { connect, Link } from 'umi';

import PremiumUpgradePrompt from '@/components/PremiumUpgradePrompt';
import { canCreateGroup, hasValidLicense } from '@/utils/premiumUtils';
import request from '@/utils/request';
import { PlusOutlined, ShareAltOutlined } from '@ant-design/icons';

import type { GroupData } from '@/globalDataTypes';

interface GroupWithCounts extends GroupData {
  activesCount: number;
  usersCount: number;
}

interface GroupCreationButtonProps {
  onCreate: (values: Values) => void;
  groupsData: GroupWithCounts[];
}

const GroupsManagementPage = ({ currentUser }): React.ReactNode => {
  const [groupsData, setGroupData] = useState<GroupWithCounts[]>([]);

  const getGroupData = () => {
    if (true)
      //groupCreated
      request('/api/groups/', {
        // method: 'POST',
        // data: { groupId: groupCreated },
      }).then((r) => {
        // Always update the state, even if the array is empty
        setGroupData(r || []);
      });
  };
  const { t } = useTranslation();

  useEffect(() => {
    getGroupData();
  }, []);

  const onGroupCreate: (values: Values) => void = (formValues) => {
    request('/api/groups/create', {
      method: 'POST',
      data: { name: formValues.name, description: formValues.description },
    })
      .then((r) => {
        if (r.status === 402) return;
        setGroupData([...groupsData, { ...r, activesCount: 0 }]);
        // HACK
        window.user.createdGroups.push(r.id);
      })
      .catch((e) => {
        console.error(e);
      });
  };

  const handleShareClick = (id) => {
    Modal.confirm({
      title: t('component.lorug.group.share-message') + groupsData.find((g) => g.id === id)?.name,
      content: (
        <>
          <p>{t('component.lorug.group.share-message.email')}</p>
          <Input
            type="email"
            id="share-email-container"
            placeholder="firstname.lastname@schoolname.com"
            required
          />
        </>
      ),
      icon: <ShareAltOutlined />,
      okText: t('component.lorug.group.share'),
      okType: 'danger',
      onOk: () => handleShare(id),
    });
  };

  const handleShare = (id) => {
    const email = document.getElementById('share-email-container')?.value;
    if (!email) {
      notification.warning({
        message: t('component.lorug.group.share-message.email-message'),
      });
      return;
    }

    Modal.confirm({
      title: t('component.lorug.group.share-confirm') + ' ' + email,
      content: <strong style={{ color: 'red' }}>{email}</strong>,
      okType: 'danger',
      onOk: () => handleFinalShareConfirm(email, id),
    });
  };

  const handleFinalShareConfirm = (email, id) => {
    request
      .post(`/api/groups/${groupsData.find((g) => g.id === id)?.code}/share?email=${email}`)
      .then((r) => {
        if (r === 'Created')
          notification.success({
            description: t('component.lorug.group.share-success'),
            message: t('component.lorug.group.share-prompt'),
          });
        else if (r === 'OK')
          notification.info({
            description: t('component.lorug.group.share-warning'),
            message: t('component.lorug.group.share-warning-accept'),
          });
        else console.log(r);
      });
  };

  const handleRemove = (id) => {
    Modal.confirm({
      title: t('component.lorug.exercise.remove'),
      content: (
        <>
          {t('component.lorug.group.remove-message')}{' '}
          <strong style={{ color: 'red' }}>{groupsData.find((g) => g.id === id)?.name}</strong>
        </>
      ),
      okType: 'danger',
      onOk: () => {
        return request
          .delete(`/api/groups/${groupsData.find((g) => g.id === id)?.code}/remove`)
          .then((r) => {
            if (r == 'OK') getGroupData();
            else console.error(r);
          });
      },
    });
  };

  const columns = [
    {
      title: t('component.lorug.group.name'),
      dataIndex: 'id',
      key: 'id',
      width: '20%',
      render: (id: string) => (
        <Link to={`/portal/group-view/${groupsData.find((g) => g.id === id)?.code}`}>
          {/* {console.log(groupsData.find((g) => g.id === id))} */}
          {groupsData.find((g) => g.id === id)?.name}
        </Link>
      ),
    },

    {
      title: t('component.lorug.group.info'),
      dataIndex: 'description',
      key: 'description',
      width: '30%',
      responsive: ['sm'],
    },
    {
      title: t('component.lorug.group.actives'),
      dataIndex: 'activesCount',
      key: 'activesCount',
      width: '10%',
      responsive: ['sm'],
      render: (count: number) =>
        count === 0 ? (
          <strong style={{ color: 'red' }}>{t('component.lorug.group.actives-message')}</strong>
        ) : (
          count
        ),
    },
    {
      title: t('component.lorug.group.users'),
      dataIndex: 'usersCount',
      key: 'usersCount',
      width: '10%',
      responsive: ['sm'],
    },
    {
      title: t('component.lorug.group.code'),
      dataIndex: 'code',
      render: (code: string) => <Link to={`/groups/${code}/join`}>{code.toUpperCase()}</Link>,
      key: 'code',
      width: '10%',
      responsive: ['sm'],
    },
    {
      title: t('component.lorug.answer.actions'),
      dataIndex: 'id',
      width: '20%',
      render: (id: string) => (
        <>
          <Link to={`/portal/group-view/${groupsData.find((g) => g.id === id)?.code}`}>
            {t('app.settings.open')}
          </Link>
          <Divider type="vertical" />

          <Button
            type="link"
            style={{ paddingLeft: '0px', paddingRight: '0px' }}
            onClick={() => handleShareClick(id)}
          >
            {t('component.lorug.group.share')}
          </Button>

          <Divider type="vertical" />
          {/* TODO TEMP will change to archiving */}
          <Button
            type="link"
            style={{ paddingLeft: '0px', paddingRight: '0px' }}
            onClick={() => handleRemove(id)}
          >
            {/* request.delete('/api/groups/'+groupsData.find((g) => g.id === id)?.code) */}
            {/* <Button disabled type="link" style={{ paddingLeft: '0px' }} onClick={() => request.delete('/api/groups', {data:{groupId:id}})}> */}
            {t('component.noticeIcon.clear')}
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      <GroupCreationButton onCreate={onGroupCreate} groupsData={groupsData} />
      {groupsData ? (
        <>
          <Table
            dataSource={groupsData}
            columns={columns}
            locale={window.locales.table}
            pagination={false}
          />
        </>
      ) : null}
      {!canCreateGroup(groupsData?.length || 0, hasValidLicense()) && <PremiumUpgradePrompt />}
      {/* <p style={{ textAlign: 'center', marginTop: 24 }}>
        Haluatko saada tarkempaa ohjetta? Käy tutustumassa{' '}
        <Link to="#ohjeet" target="_blank" rel="noopener noreferrer">
          ohjeet
        </Link>{' '}
        sivulla。
      </p> */}
    </>
  );
};

export default connect(({ user }: any) => ({
  currentUser: user.currentUser,
}))(GroupsManagementPage);

interface Values {
  name: string;
  description: string;
}

interface CollectionCreateFormProps {
  visible: boolean;
  onCreate: (values: Values) => void;
  onCancel: () => void;
}

const GroupCreationForm: React.FC<CollectionCreateFormProps> = ({
  visible,
  onCreate,
  onCancel,
}) => {
  const [form] = Form.useForm();
  const { t } = useTranslation();
  return (
    <Modal
      open={visible}
      title={t('component.lorug.group.name')}
      okText={t('component.lorug.group.create')}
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
          name="name"
          label={t('component.lorug.group.name')}
          rules={[
            {
              required: true,
              message: t('component.lorug.group.name-message'),
            },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item name="description" label={t('component.lorug.group.info')}>
          <TextArea autoSize />
        </Form.Item>
        {/* <Form.Item name="modifier" className="collection-create-form_last-form-item">
          <Radio.Group>
            <Radio value="public">Public</Radio>
            <Radio value="private">Private</Radio>
          </Radio.Group>
        </Form.Item> */}
      </Form>
    </Modal>
  );
};

const GroupCreationButton: React.FC<GroupCreationButtonProps> = ({ onCreate, groupsData }) => {
  const [visible, setVisible] = useState(false);

  const onCreateTranspassing: (values: Values) => void = (values) => {
    onCreate(values);
    setVisible(false);
  };
  const { t } = useTranslation();

  // Use the global utility for premium validation
  const canCreate = canCreateGroup(groupsData?.length || 0, hasValidLicense());
  const isDisabled = !canCreate;

  return (
    <div>
      <div style={{ display: 'inline-block' }}>
        {isDisabled ? (
          <Badge.Ribbon text="premium" color="gold">
            <Button
              style={{ marginTop: 16, marginBottom: 8, height: 48 }}
              type="dashed"
              disabled={isDisabled}
              onClick={() => {
                setVisible(true);
              }}
            >
              <PlusOutlined />
              {t('component.lorug.group.create')}
            </Button>
          </Badge.Ribbon>
        ) : (
          <Button
            style={{ marginTop: 16, marginBottom: 8, height: 48 }}
            type="dashed"
            disabled={isDisabled}
            onClick={() => {
              setVisible(true);
            }}
          >
            <PlusOutlined />
            {t('component.lorug.group.create')}
          </Button>
        )}
      </div>
      <GroupCreationForm
        visible={visible}
        onCreate={onCreateTranspassing}
        onCancel={() => {
          setVisible(false);
        }}
      />
    </div>
  );
};

// const config = {
//   title: 'Luo ryhmä',
//   content: (
//     <div>
//       <p>asd</p>
//     </div>
//   ),
// };

// const MyModal = () => {
//   const [modal, contextHolder] = Modal.useModal();

//   return (
//         <Space>
//           <Button
//             onClick={() => {
//               modal.confirm(config);
//             }}
//           >
//             Confirm
//           </Button>
//           {contextHolder}
//         </Space>
//   );
// };
//   );
// };
