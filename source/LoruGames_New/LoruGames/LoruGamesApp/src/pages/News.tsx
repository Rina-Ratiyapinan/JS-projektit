import { Card, List, Skeleton, Typography, Space } from 'antd';
import { CalendarOutlined } from '@ant-design/icons';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import request from '@/utils/request';
import { renderMarkdown } from '@/utils/utils';

const { Title } = Typography;

interface NewsPost {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
}

const NewsPage: React.FC = () => {
  const { t } = useTranslation();
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await request.get('/api/news');
      setPosts(response.posts || []);
    } catch (error) {
      console.error('Failed to fetch news posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '24px' }}>
        <Card>
          <Skeleton active />
          <Skeleton active />
          <Skeleton active />
        </Card>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>{t('menu.lorug.news', 'News')}</Title>
      
      {posts.length === 0 ? (
        <Card>
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Typography.Text type="secondary">
              {t('component.news.no-posts', 'No news posts available at the moment.')}
            </Typography.Text>
          </div>
        </Card>
      ) : (
        <List
          itemLayout="vertical"
          size="large"
          dataSource={posts}
          renderItem={(item) => (
            <List.Item key={item._id}>
              <Card>
                <List.Item.Meta
                  title={
                    <Title level={3} style={{ marginBottom: 8 }}>
                      {item.title}
                    </Title>
                  }
                  description={
                    <Space style={{ marginBottom: 16 }}>
                      <CalendarOutlined />
                      <span>{new Date(item.createdAt).toLocaleDateString('fi-FI')}</span>
                    </Space>
                  }
                />
                <div 
                  style={{ lineHeight: '1.6' }}
                  dangerouslySetInnerHTML={{ 
                    __html: renderMarkdown(item.content)
                  }} 
                />
              </Card>
            </List.Item>
          )}
        />
      )}
    </div>
  );
};

export default NewsPage;
