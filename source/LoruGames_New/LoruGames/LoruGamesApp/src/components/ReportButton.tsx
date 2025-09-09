import request from '@/utils/request';
import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Button, message, Tooltip } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
type ReportButtonProps = {
  slug: string;
};
const ReportButton = ({ slug }: ReportButtonProps) => {
  const [enabled, setEnabled] = useState(true);

  const { t } = useTranslation();

  const handleButtonClick = async () => {
    const linkToExercise = `https://www.lorugames.com/portal/exercises/${slug}`;
    try {
      await request.post('/api/slack/proto-feedback', {
        data: {
          type: 'Setti ilmiannettu',
          url: linkToExercise,
          text: `Setti ${slug} raportoitu asiattomaksi`,
        },
      });
      message.success(t('component.lorug.question.set.report-success'));

      // Disable report button when reported succesfully. Prevents spamming
      setEnabled(false);
    } catch (e) {
      message.error('Error');
    }
  };
  return (
    <div style={{ marginTop: 10 }}>
      <Tooltip title={t('component.lorug.question.set.report-inappropriate-set')}>
        <Button
          icon={<ExclamationCircleOutlined />}
          type="dashed"
          danger
          onClick={handleButtonClick}
          disabled={!enabled}
        >
          {t('component.lorug.question.set.report')}
        </Button>
      </Tooltip>
    </div>
  );
};

export default ReportButton;
