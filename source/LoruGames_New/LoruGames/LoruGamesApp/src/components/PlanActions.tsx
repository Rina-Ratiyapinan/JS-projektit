import { PayModalContext } from '@/layouts/GlobalWrapper';
import { stripeDoPurchase } from '@/stripe-functions-consent';
import request from '@/utils/request';
import { Button, Card, Divider, Form, Input, message, Modal, Space, Switch } from 'antd';
import React, { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

// export default ({ modalVisible, setModalVisible }) => {
export default () => {
  const [form] = Form.useForm();
  const [count, setCount] = useState<number>(1);
  const [price, setPrice] = useState<number>(3.25);
  const [typeYearly, setTypeYearly] = useState<boolean>(true);
  const { t } = useTranslation();

  // const [state, dispatch] = useContext(GlobalContext);
  const { payModalVisible, setPayModalVisible } = useContext(PayModalContext);

  //   var price = 3;
  useEffect(() => {
    setPrice(count * (typeYearly ? 3.25 : 4.5));
  }, [count, typeYearly]);
  // function changeCountValue(value) {
  //     setCount(Math.max(1, value))
  // }

  const activateTrialLicense = async () => {
    request.post('/api/license/activate-trial').then((r) => {
      r === 'Created'
        ? message.success('Trial Activated') && location.reload()
        : message.error('Something went wrong');
    });
  };

  const onFinish = (values) => {
    stripeDoPurchase(count, typeYearly ? 'yearly' : 'monthly');
    // request.post('/api/license/create', { data: values }).then((r) => {
    //   if (r._id) {
    //     let link = window.document.location.origin + '/portal/' + r._id + '/join';
    // });
  };

  // function setModalVisible(b: boolean) {
  //   b ? dispatch({ type: 'OPEN' }) : dispatch({ type: 'CLOSE' });
  // }
  // function setModalVisible(b: boolean) {
  //   setValue({ payModalVisible: b });
  // }

  return (
    <Modal
      // width="900px"
      //  title={'Osaamistiedot - ' + userEmail}
      // title={t( 'menu.lorug.skilldata' ) + ' - '}
      // alttranslation title={t( 'menu.lorug.skillinfo' ) + ' - ' + userEmail}
      open={payModalVisible}
      onOk={() => setPayModalVisible(false)}
      onCancel={() => setPayModalVisible(false)}
      footer={
        <Button onClick={() => setPayModalVisible(false)}>{t('component.lorug.close')}</Button>
      }
    >
      <Card style={{ maxWidth: 500 }} bordered={false}>
        <Form layout="vertical" form={form} name="control-hooks" onFinish={onFinish}>
          <div
          // css={css`
          //   display: flex;
          //   flex-wrap: wrap;
          //   /* justify-content: end; */
          //   /* align-items: center; */
          // `}
          >
            <Space direction="vertical" align="center" style={{ width: '100%' }}>
              <Divider style={{ fontWeight: 600 }}>
                Get Free Trial (No Credit Card Required)
              </Divider>
              <Button
                onClick={activateTrialLicense}
                type="primary"
                disabled={window.user.trialActivated}
              >
                Activate 30 Day Free Trial{' '}
              </Button>
              {/* <p style={{ alignSelf: '' }}>OR</p> */}
              <div
                style={{
                  backgroundColor: window.colors.backgroundColor,
                  borderBottom: '2px dashed white',
                  width: '500px',
                  marginTop: 32,
                }}
              />
              <Divider style={{ fontWeight: 600, marginBottom: 8 }}>
                <Space align="start">
                  <div style={{ marginTop: 1 }}>Get a Plan</div>
                  <Switch
                    onChange={(b) => setTypeYearly(b)}
                    checkedChildren="Yearly"
                    unCheckedChildren="Monthly"
                    defaultChecked
                  />
                </Space>
              </Divider>
              Teachers
              <Form.Item
                style={{ marginBottom: 8 }}
                name="seats"
                // label="Opettajien paikkojen määrä"
                rules={[{ required: true }]}
                initialValue={1}
              >
                <Button onClick={() => setCount(Math.max(1, count - 1))}>-</Button>
                <Input
                  style={{ width: 64, textAlign: 'end' }}
                  type="number"
                  value={count}
                  onChange={(v) => setCount(Math.max(1, v.target.value))}
                />
                <Button onClick={() => setCount(count + 1)}>+</Button>
              </Form.Item>
              <Button htmlType="submit" type="primary">
                Order for {price}$ / Month
              </Button>
              <p style={{ whiteSpace: 'pre-wrap' }}>{`Opening Introductory offer
For the first 1000 teachers!`}</p>
            </Space>
          </div>
        </Form>
      </Card>
    </Modal>
  );
};
