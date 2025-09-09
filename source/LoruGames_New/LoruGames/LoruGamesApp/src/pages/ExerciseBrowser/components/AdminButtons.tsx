import { Button, Popconfirm } from 'antd';
import { history } from 'umi';
import type { ExerciseDataType } from '@/globalDataTypes';
// import React from 'react';

type AdminButtonsProps = {
  userAuthority: string;
  exercise: ExerciseDataType;
  onDeleteExercise: (set: ExerciseDataType) => void;
};

const AdminButtons = ({ userAuthority, exercise, onDeleteExercise }: AdminButtonsProps) => {
  //const history = useHistory();
  if (userAuthority !== 'admin') return null; // Hide buttons if user != admin
  const handleEditClick = () => {
     history.push(`/portal/exercises/${exercise.slug}`);
  };
  const handleDeleteSet = () => {
    onDeleteExercise(exercise);
  };
  return (
    <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative' }}>
      <p>Visible for Admins only:</p>
      <Button danger type="link" onClick={handleEditClick}>
        Edit
      </Button>
      <Popconfirm onConfirm={handleDeleteSet} title={`Poistetaanko ${exercise.title}`}>
        <Button danger type="link">
          {' '}
          Delete{' '}
        </Button>
      </Popconfirm>
    </div>
  );
};

export default AdminButtons;
