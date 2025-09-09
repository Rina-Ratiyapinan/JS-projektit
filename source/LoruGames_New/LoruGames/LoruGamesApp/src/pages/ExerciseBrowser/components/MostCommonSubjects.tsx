import request from '@/utils/request';
import { Button, Tooltip } from 'antd';
import React, { useEffect, useState } from 'react';
//import { FormattedMessage } from 'umi';
import { useTranslation } from 'react-i18next';
import '../mostcommonsubjects.less';

type Subject = {
  subject: string;
  count: number;
};
type MostCommonSubjectsProps = {
  language?: string;
  onSubjectClick?: (subject: string) => void;
};
export default function MostCommonSubjects(props: MostCommonSubjectsProps): JSX.Element {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const { language, onSubjectClick = () => null } = props;
  const { t } = useTranslation();
  
  useEffect(() => {
    (async function iife() {
      if (!language) return;
      const data = await request.get(`/api/exercises/commonSubjects?lang=${language}`);
      if (data.status !== 404) {
        setSubjects(data);
      }
    })();
  }, [language]);

  return (
    <div className="mcs-container">
      <h3>{t('component.lorug.exercise.sets.5-most-common-subjects')}</h3>
      {subjects.map((s) => (
        <Tooltip key={`mcs-${s.subject}`} title={s.subject} mouseEnterDelay={1.5}>
          <Button
            className="mcs-item"
            type="primary"
            size="large"
            onClick={() => onSubjectClick(s.subject)}
          >
            {s.subject}
          </Button>
        </Tooltip>
      ))}
    </div>
  );
}
