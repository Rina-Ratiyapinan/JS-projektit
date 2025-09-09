import request from '@/utils/request';
import { CloseOutlined } from '@ant-design/icons';
import { Alert, Button, Space } from 'antd';
import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'umi';
import './NewsBanner.less';

interface NewsPost {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

const NewsBanner: React.FC = () => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const [recentPost, setRecentPost] = useState<NewsPost | null>(null);

  const checkForRecentNews = useCallback(async () => {
    try {
      const response = await request.get('/api/news/recent');
      const post = response.post;

      if (post) {
        const postDate = new Date(post.createdAt);
        const now = new Date();
        const daysDiff = Math.floor((now.getTime() - postDate.getTime()) / (1000 * 60 * 60 * 24));

        // Show banner if post is less than 30 days old
        if (daysDiff <= 30) {
          const visitedKey = `news_banner_visited_${post._id}`;
          const hasVisited = localStorage.getItem(visitedKey);

          if (!hasVisited) {
            setRecentPost(post);
            setIsVisible(true);
          }
        }
      }
    } catch (error) {
      console.error('Failed to fetch recent news');
    }
  }, []);

  useEffect(() => {
    checkForRecentNews();
  }, [checkForRecentNews]);

  const handleClose = () => {
    if (recentPost) {
      const visitedKey = `news_banner_visited_${recentPost._id}`;
      localStorage.setItem(visitedKey, 'true');
    }
    setIsVisible(false);
  };

  if (!isVisible || !recentPost) {
    return null;
  }

  return (
    <div className={`news-banner ${isVisible ? 'news-banner-visible' : ''}`}>
      <Alert
        message={
          <Space>
            <strong>{recentPost.title}</strong>
          </Space>
        }
        description={
          <div>
            <Space>
              <Link to="/portal/news">
                <Button type="primary" size="small">
                  {t('component.news.read-more', 'Read More')}
                </Button>
              </Link>
              <Button size="small" onClick={handleClose}>
                {t('component.news.dismiss', 'Dismiss')}
              </Button>
            </Space>
          </div>
        }
        type="info"
        showIcon
        closable
        onClose={handleClose}
        closeIcon={<CloseOutlined />}
        style={{
          margin: 0,
          borderRadius: 0,
          borderTop: 'none',
          borderLeft: 'none',
          borderRight: 'none',
        }}
      />
    </div>
  );
};

export default NewsBanner;
