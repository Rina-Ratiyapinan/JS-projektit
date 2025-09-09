import { Button, Card, Form, Input, Modal, Space, Table, message, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import React, { useEffect, useState, useCallback } from 'react';
import request from '@/utils/request';
import { renderMarkdown } from '@/utils/utils';

const { TextArea } = Input;

interface NewsPost {
  _id?: string;
  title: string;
  content: string;
  createdAt: string;
  creator: string;
}

const NewsManagement: React.FC = () => {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPost, setEditingPost] = useState<NewsPost | null>(null);
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [previewContent, setPreviewContent] = useState('');

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await request.get('/api/admin/news');
      setPosts(response.posts || []);
    } catch (error) {
      message.error('Failed to fetch news posts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleAddPost = () => {
    setEditingPost(null);
    form.resetFields();
    setPreviewContent('');
    setIsModalVisible(true);
  };

  const handleEditPost = (post: NewsPost) => {
    setEditingPost(post);
    form.setFieldsValue({
      title: post.title,
      content: post.content,
    });
    setPreviewContent(post.content);
    setIsModalVisible(true);
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await request.delete(`/api/admin/news/${postId}`);
      message.success('News post deleted successfully');
      fetchPosts();
    } catch (error) {
      message.error('Failed to delete news post');
    }
  };

  const handleSubmit = async (values: { title: string; content: string }) => {
    try {
      setLoading(true);
      if (editingPost) {
        // Edit existing post
        await request.put(`/api/admin/news/${editingPost._id}`, {
          method: 'PUT',
          data: {
            title: values.title,
            content: values.content,
          },
        });
        message.success('News post updated successfully');
      } else {
        // Create new post
        await request.post('/api/admin/news', {
          method: 'POST',
          data: {
            title: values.title,
            content: values.content,
          },
        });
        message.success('News post created successfully');
      }
      setIsModalVisible(false);
      form.resetFields();
      fetchPosts();
    } catch (error) {
      message.error(`Failed to ${editingPost ? 'update' : 'create'} news post`);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      width: '30%',
    },
    {
      title: 'Creator',
      dataIndex: 'creator',
      key: 'creator',
      width: '20%',
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: '20%',
      render: (date: string) => new Date(date).toLocaleDateString('fi-FI'),
      sorter: (a: NewsPost, b: NewsPost) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      defaultSortOrder: 'descend' as const,
    },

    {
      title: 'Actions',
      key: 'actions',
      width: '10%',
      render: (_: any, record: NewsPost) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEditPost(record)}
          />
          <Popconfirm
            title="Are you sure you want to delete this news post?"
            onConfirm={() => handleDeletePost(record._id!)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="primary" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Card
        title="News Management"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAddPost}>
            Add New Post
          </Button>
        }
      >
        <Table
          dataSource={posts}
          columns={columns}
          loading={loading}
          rowKey="_id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingPost ? 'Edit News Post' : 'Add New News Post'}
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={800}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            name="title"
            label="Title"
            rules={[{ required: true, message: 'Please enter a title' }]}
          >
            <Input placeholder="Enter news title" />
          </Form.Item>
          
          <Form.Item
            name="content"
            label="Content (Markdown supported)"
            rules={[{ required: true, message: 'Please enter content' }]}
          >
            <TextArea
              rows={8}
              placeholder="Enter news content. You can use markdown formatting:

**Bold text**
*Italic text*
[Link text](https://example.com)
- List item
- Another item

## Subheading"
              onChange={(e) => setPreviewContent(e.target.value)}
            />
          </Form.Item>

          <div style={{ marginBottom: 16 }}>
            <h4>Preview:</h4>
            <div style={{ border: '1px solid #d9d9d9', padding: 16, borderRadius: 6, minHeight: 100 }}>
              <div dangerouslySetInnerHTML={{ 
                __html: previewContent ? renderMarkdown(previewContent) : 'Content preview will appear here...'
              }} />
            </div>
          </div>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={loading}>
                {editingPost ? 'Update Post' : 'Create Post'}
              </Button>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default NewsManagement;
