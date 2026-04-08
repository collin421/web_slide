import React from 'react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Typography } from './Text';

// 공통 차트 설정
const commonChartMargin = { top: 10, right: 20, bottom: 0, left: 0 };
const commonAxisProps = { axisLine: false, tickLine: false, tick: { fill: 'var(--sys-color-text-muted)', fontSize: 12 } };
const commonGridProps = { strokeDasharray: "3 3", vertical: false, stroke: "var(--sys-color-border-light)" };
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ backgroundColor: 'var(--sys-color-surface)', padding: 'var(--sys-space-2) var(--sys-space-3)', border: '1px solid var(--sys-color-border-light)', borderRadius: 'var(--sys-radius-sm)', boxShadow: 'var(--sys-shadow-card)' }}>
        <Typography variant="caption" weight={700}>{label}</Typography>
        {payload.map((entry, index) => (
          <div key={index} style={{ color: entry.color, fontSize: '14px', marginTop: '4px', fontWeight: 700 }}>
            {entry.name}: {entry.value}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Line Chart (추이, 트렌드 시각화 - ex: 시간별 트래픽 인입량)
export const LineChartBox = ({ data, title, dataKey = 'value', nameKey = 'name', height = 300 }) => {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-2)' }}>
      {title && <Typography variant="h4">{title}</Typography>}
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={commonChartMargin}>
            <CartesianGrid {...commonGridProps} />
            <XAxis dataKey={nameKey} {...commonAxisProps} />
            <YAxis {...commonAxisProps} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey={dataKey} stroke="var(--sys-color-primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--sys-color-primary)' }} activeDot={{ r: 8 }} animationDuration={1000} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// Bar Chart (카테고리 비교 시각화 - ex: 부서별 스토리지 사용량)
export const BarChartBox = ({ data, title, dataKey = 'value', nameKey = 'name', height = 300 }) => {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-2)' }}>
      {title && <Typography variant="h4">{title}</Typography>}
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={commonChartMargin}>
            <CartesianGrid {...commonGridProps} />
            <XAxis dataKey={nameKey} {...commonAxisProps} />
            <YAxis {...commonAxisProps} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey={dataKey} fill="var(--sys-color-primary)" radius={[4, 4, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// Area Chart (누적/연속 데이터 시각화 - ex: 데이터 레이크 누적 용량)
export const AreaChartBox = ({ data, title, dataKey = 'value', nameKey = 'name', height = 300 }) => {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-2)' }}>
      {title && <Typography variant="h4">{title}</Typography>}
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={commonChartMargin}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--sys-color-primary)" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="var(--sys-color-primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid {...commonGridProps} />
            <XAxis dataKey={nameKey} {...commonAxisProps} />
            <YAxis {...commonAxisProps} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey={dataKey} stroke="var(--sys-color-primary)" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" animationDuration={1000} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
