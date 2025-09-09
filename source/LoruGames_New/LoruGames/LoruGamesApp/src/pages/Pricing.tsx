import request from '@/utils/request';
import { Button, Card, Col, Divider, Form, Input, Row, Typography } from 'antd';
import React, { useState } from 'react';
const base = { textAlign: 'center', padding: 8, borderBottom: '1px solid #F0F2F5' };
const dataRow = { ...base, ...{ background: window.colors.pink + '11' } };
const freeTitle = { ...base, ...{ background: window.colors.pink, color: 'white' } };
const freeData = { ...base, ...{ background: window.colors.pink + '33' } };
const premiumTitle = { ...base, ...{ background: window.colors.teal, color: 'white' } };
const premiumData = { ...base, ...{ background: window.colors.teal + '33' } };

const resGutter = { xs: 8, sm: 16, md: 24, lg: 32 };
const dataRows = [
  ['Games', 'Unlimited', 'Unlimited'],
  ['Playtime', 'Unlimited', 'Unlimited'],
  ['Questions Sets', 'Unlimited', 'Unlimited'],
];
export default () => {
  const colSpan = 8;

  return (
    <div style={{ marginLeft: 0, marginTop: 24 }}>
      <Row gutter={0}>
        <Col className="gutter-row" span={4} />

        <Col className="gutter-row" span={colSpan}>
          <div style={freeTitle}>
            <Typography.Title level={1} style={{ color: 'inherit' }}>
              Starter
            </Typography.Title>
            <Typography.Title level={2} style={{ color: 'inherit' }}>
              0$
            </Typography.Title>
          </div>
        </Col>
        <Col className="gutter-row" span={colSpan}>
          <div style={premiumTitle}>
            <Typography.Title level={1} style={{ color: 'inherit' }}>
              Premium
            </Typography.Title>
            <Typography.Title level={2} style={{ color: 'inherit' }}>
              3$ / Teacher
            </Typography.Title>
          </div>
        </Col>
      </Row>
      {dataRows.map((row) => (
        <Row gutter={0}>
          <Col className="gutter-row" span={0} />
          <Col style={dataRow} className="gutter-row" span={4}>
            <div>{row[0]}</div>
          </Col>
          <Col style={freeData} className="gutter-row" span={colSpan}>
            <div style={{ color: window.colors.pinkDark }}> {row[1]}</div>
          </Col>
          <Col style={premiumData} className="gutter-row" span={colSpan}>
            <div style={{ color: window.colors.tealDark }}>{row[2]}</div>
          </Col>
        </Row>
      ))}

      <Row gutter={16} justify="center" style={{ marginTop: 256 }}>
        <Col span={colSpan}>
          <Card type="inner" title={<Typography.Title level={2}>Free</Typography.Title>}>
            <strong>games</strong> Unlimited
          </Card>
        </Col>
        <Col span={colSpan}>
          <Card type="inner" title={<Typography.Title level={2}>Premium</Typography.Title>}>
            Card Content
          </Card>
        </Col>
      </Row>
    </div>
  );
};
