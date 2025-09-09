import ExercisePreview from '@/pages/ExercisePreview';
import { Drawer } from 'antd';
import React from 'react';
import { FormattedMessage } from 'umi';

type ExercisePreviewDrawerProps = {
  visible: boolean;
  selectedExerciseId: string | undefined;
  onClose?: () => void;
  hideCopyAndFollowButtons?: boolean;
};
/**
 * ### Displays selected exercie in a drawer
 */
const ExercisePreviewDrawer = ({
  visible,
  selectedExerciseId,
  onClose,
  hideCopyAndFollowButtons = false,
}: ExercisePreviewDrawerProps) => {
  return (
    <Drawer
      title={<FormattedMessage id="menu.lorug.exercise.more" />} //ELINA translationfeedback
      placement="right"
      closable
      destroyOnClose
      onClose={onClose}
      open={visible}
      width={
        window.innerWidth > 1300
          ? window.innerWidth * 0.5
          : window.innerWidth > 900
          ? 800
          : window.innerWidth - 100
      }
    >
      {selectedExerciseId && (
        <ExercisePreview
          hideCopyAndFollowButtons={hideCopyAndFollowButtons}
          selectedExerciseId={selectedExerciseId}
        />
      )}
    </Drawer>
  );
};

export default ExercisePreviewDrawer;
