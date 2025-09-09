import { Button, Checkbox, Collapse, Form, Input, message, Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { canCreateGroup, hasValidLicense } from '@/utils/premiumUtils';
import request from '@/utils/request';

import PremiumUpgradePrompt from './PremiumUpgradePrompt';

import type { ExerciseDataType, UsersGroups } from '@/globalDataTypes';
type ActivateSetModalProps = {
  set: ExerciseDataType;
  visible?: boolean;
  onCancel: () => void;
  onOk: (response: OnOkResponse) => void;
};
type OnOkResponse = {
  groupsModified: number;
  selectedGroups: UsersGroups[];
};
interface UsersGroupsWithSelected extends UsersGroups {
  selected: boolean | undefined;
}
/**
 * ### Modal which allows user to active set.
 * @param set single set (or exercise)
 * @param visible Modal visible, default = true
 */
const ActivateSetModal = ({ set, visible = true, onCancel, onOk }: ActivateSetModalProps) => {
  const [myGroups, setMyGroups] = useState<UsersGroupsWithSelected[]>();
  const [form] = Form.useForm();

  const { t } = useTranslation();

  // Fetch user's groups and store them
  const loadUsersGroups = async () => {
    const res = await request.get('/api/groups');
    setMyGroups(res);
  };
  const handleGroupClick = (id: string) => {
    // Find group with id ^^ and flip selected
    if (!myGroups) return;
    setMyGroups(myGroups.map((g) => (g.id === id ? { ...g, selected: !g.selected || false } : g)));
  };
  const handleCancelClick = () => {
    onCancel();
  };
  const handleOkClick = async () => {
    if (!set || !myGroups) return;
    // Filter only selected groups and map id
    const selectedGroups = myGroups.filter((g) => g.selected);
    const groupIds = selectedGroups.map((g) => g.id);

    // If no groups selected and user clicks OK, send warning message (force user to press cancel)
    if (groupIds.length === 0) {
      message.warning('Select at least one group or press cancel');
      return;
    }
    try {
      let id = set._id;
      if (set.key) id = set.key;
      const response = await request('/api/groups/activateExercises', {
        method: 'POST',
        data: {
          groupIds,
          exerciseIds: [id],
        },
      });
      onOk({
        groupsModified: response,
        selectedGroups: selectedGroups,
      });
    } catch (e) {
      message.error('Error while adding set(s) to group(s) 😔');
    }
  };
  const handleCreateClass = () => {
    // Validate form data
    form.validateFields().then((values) => {
      const { name, description } = values as { name: string; description: string };
      if (!myGroups) return;
      // Send api request to create new class
      request('/api/groups/create', {
        method: 'POST',
        data: {
          name,
          description,
        },
        // If success, add it to myGroups state with selected = true
      })
        .then((res: UsersGroups) => {
          //console.log(res);
          setMyGroups(myGroups.concat({ ...res, activesCount: 0, selected: true }));

          // TODO: Stupid "hack"
          (window.user as any).createdGroups.push(res.id);
        })
        .catch((e) => {
          message.error('Class creation failed');
          console.error(e);
        })
        .finally(() => form.resetFields());
    });
  };

  useEffect(() => {
    // Fetch data only if modal is visible
    if (visible) loadUsersGroups();
  }, [visible]);
  return (
    <Modal
      title={t('component.lorug.question.set.activate-to-group')}
      open={visible}
      onCancel={handleCancelClick}
      onOk={handleOkClick}
    >
      {t('component.lorug.question.set.activate-to-group')}{' '}
      <b>
        <i>{set?.title}</i>
      </b>
      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        {myGroups && myGroups.length > 0 ? (
          <>
            {myGroups.map((g) => (
              <SingleGroup g={g} key={g.id} onClick={handleGroupClick} />
            ))}
          </>
        ) : (
          <>
            <span>
              <i>No active classes</i>
            </span>
          </>
        )}
      </div>
      <Collapse>
        <Collapse.Panel header={t('component.lorug.group.create')} key="new-class-collapse">
          {canCreateGroup(myGroups?.length || 0, hasValidLicense()) ? (
            <Form form={form} layout="vertical">
              <Form.Item
                name="name"
                label={t('component.lorug.group.name')}
                rules={[{ required: true }]}
              >
                <Input />
              </Form.Item>
              <Form.Item name="description" label={t('component.lorug.group.info')}>
                <Input />
              </Form.Item>
              <Button onClick={handleCreateClass} type="primary">
                {t('component.lorug.group.create')}
              </Button>
            </Form>
          ) : (
            <PremiumUpgradePrompt />
          )}
        </Collapse.Panel>
      </Collapse>
    </Modal>
  );
};
function SingleGroup({ g, onClick }: { g: any; onClick: (e: string) => void }) {
  const handleChange = () => {
    // When checkbox clicked, call parent's onClick with group's id
    onClick(g.id);
  };
  return (
    <div style={{ marginTop: '5px' }}>
      <Checkbox name={g.id} checked={g.selected} onChange={handleChange} /> {g.name} ({g.code})
    </div>
  );
}
export default ActivateSetModal;
