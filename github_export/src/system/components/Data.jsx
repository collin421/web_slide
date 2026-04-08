import React from 'react';
import { Typography } from './Text';
import { TrendingUp, TrendingDown } from 'lucide-react';

// 데이터 그리드 (테이블) - 하이라이트 행 및 정렬 지원
export const DataGrid = ({ columns, data, highlightedRowIndex = -1 }) => {
  return (
    <div style={{ width: '100%', overflowX: 'auto', borderRadius: 'var(--sys-radius-sm)', border: '1px solid var(--sys-color-border-light)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'var(--sys-color-surface)' }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--sys-color-bg)', borderBottom: '2px solid var(--sys-color-border-strong)' }}>
            {columns.map((col, i) => (
              <th key={i} style={{ padding: 'var(--sys-space-3) var(--sys-space-4)', textAlign: col.align || 'left' }}>
                <Typography variant="body" weight={700} color="var(--sys-color-text-strong)">{col.header}</Typography>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rIdx) => {
            const isHighlighted = rIdx === highlightedRowIndex;
            return (
              <tr key={rIdx} style={{ 
                borderBottom: '1px solid var(--sys-color-border-light)',
                backgroundColor: isHighlighted ? 'var(--sys-color-primary-light)' : 'transparent'
              }}>
                {columns.map((col, cIdx) => (
                  <td key={cIdx} style={{ padding: 'var(--sys-space-3) var(--sys-space-4)', textAlign: col.align || 'left' }}>
                    <Typography variant="body" color={isHighlighted ? 'var(--sys-color-primary-dark)' : 'var(--sys-color-text-body)'} weight={isHighlighted ? 700 : 400}>
                      {row[col.accessor]}
                    </Typography>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

// 메트릭 카드 - 주요 수치 표시
export const MetricCard = ({ title, value, trend, trendValue, icon: Icon }) => {
  const isUp = trend === 'up';
  const TrendIcon = isUp ? TrendingUp : TrendingDown;
  const trendColor = isUp ? 'var(--sys-color-success)' : 'var(--sys-color-error)';
  
  return (
    <div style={{ 
      padding: 'var(--sys-space-4)', borderRadius: 'var(--sys-radius-md)', 
      backgroundColor: 'var(--sys-color-surface)', boxShadow: 'var(--sys-shadow-card)',
      display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-2)', flex: 1
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body" color="var(--sys-color-text-muted)">{title}</Typography>
        {Icon && <Icon size={20} color="var(--sys-color-text-muted)" />}
      </div>
      <Typography variant="h3">{value}</Typography>
      
      {trend && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: 'var(--sys-space-2)' }}>
          <TrendIcon size={16} color={trendColor} />
          <Typography variant="caption" color={trendColor} weight={700}>{trendValue}</Typography>
        </div>
      )}
    </div>
  );
};
