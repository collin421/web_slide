import React from 'react';
import { Typography } from './Text';
import { Badge } from './Text';

export const Slide = ({ children, theme = 'light' }) => {
  const bg = theme === 'light' ? 'var(--sys-color-base)' : (theme === 'dark' ? 'var(--sys-color-inverse)' : 'var(--sys-color-primary)');
  const color = theme === 'light' ? 'var(--sys-color-text-body)' : 'var(--sys-color-text-on-primary)';
  
  return (
    <div style={{
      width: '1280px', height: '720px', margin: '40px auto', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', backgroundColor: bg, color: color,
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)', boxSizing: 'border-box'
    }}>
      {children}
    </div>
  );
};

export const SlideHeader = ({ title, badge, subtitle }) => (
  <div style={{ width: '100%', padding: 'var(--sys-space-6) var(--sys-space-8) var(--sys-space-4) var(--sys-space-8)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--sys-space-3)' }}>
      <div>
        <Typography variant="h2">{title}</Typography>
        {subtitle && <Typography variant="h4" color="var(--sys-color-text-muted)" style={{marginTop: 'var(--sys-space-2)'}}>{subtitle}</Typography>}
      </div>
      {badge && <Badge variant="outline">{badge}</Badge>}
    </div>
    <div style={{ borderBottom: '2px solid var(--sys-color-primary)' }} />
  </div>
);

export const SlideContent = ({ children }) => (
  <div style={{ padding: '0 var(--sys-space-8) var(--sys-space-6) var(--sys-space-8)', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
    {children}
  </div>
);

export const Grid = ({ children, cols = 2, gap = 'var(--sys-space-6)' }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap, width: '100%', flex: 1 }}>
    {children}
  </div>
);

export const Flex = ({ children, direction = 'row', gap = 'var(--sys-space-4)', align = 'center', justify = 'flex-start', flex = 1 }) => (
  <div style={{ display: 'flex', flexDirection: direction, gap, alignItems: align, justifyContent: justify, flex }}>
    {children}
  </div>
);
