import { Avatar } from 'antd';
import React from 'react';
import moment from 'moment';
import styles from './index.less';
import type { ExerciseDataType } from '../../../../globalDataTypes';

const ArticleListContent: React.FC<ExerciseDataType> = ({
  description,
  updatedAt,
  author,
  href,
}) => (
  <div className={styles.listContent}>
    <div className={styles.description}>{description}</div>
    <div className={styles.extra}>
      <Avatar src={author.avatar} size="large" />
      <a href={href}>{author.username}</a> <em> {moment(updatedAt).format('YYYY-MM-DD HH:mm')}</em>
      {/* <br/><br/>  <h3><a href={href}> Avaa</a></h3>  */}
    </div>
  </div>
);

export default ArticleListContent;
