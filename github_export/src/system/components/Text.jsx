import React from 'react';
import { Info, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';

export const Typography = ({ variant = 'body', weight, color, children, align = 'left', style = {} }) => {
  const map = {
    h1: { size: 'var(--sys-text-h1)', defaultWeight: 900, defaultColor: 'var(--sys-color-primary)' },
    h2: { size: 'var(--sys-text-h2)', defaultWeight: 800, defaultColor: 'var(--sys-color-text-strong)' },
    h3: { size: 'var(--sys-text-h3)', defaultWeight: 700, defaultColor: 'var(--sys-color-text-strong)' },
    h4: { size: 'var(--sys-text-h4)', defaultWeight: 700, defaultColor: 'var(--sys-color-text-strong)' },
    body: { size: 'var(--sys-text-body)', defaultWeight: 400, defaultColor: 'var(--sys-color-text-body)' },
    caption: { size: 'var(--sys-text-caption)', defaultWeight: 400, defaultColor: 'var(--sys-color-text-muted)' }
  };
  const config = map[variant] || map['body'];

  return (
    <div style={{
      fontSize: config.size,
      fontWeight: weight || config.defaultWeight,
      color: color || config.defaultColor,
      textAlign: align,
      lineHeight: variant.startsWith('h') ? 1.2 : 1.6,
      letterSpacing: variant === 'h1' ? '1px' : 'normal',
      ...style
    }}>
      {children}
    </div>
  );
};

export const Badge = ({ children, variant = 'solid', colorType = 'primary' }) => {
  let bg, border, color;
  
  if (colorType === 'primary') {
    bg = variant === 'solid' ? 'var(--sys-color-primary)' : 'transparent';
    border = `2px solid var(--sys-color-primary)`;
    color = variant === 'solid' ? 'var(--sys-color-text-on-primary)' : 'var(--sys-color-primary)';
  } else if (colorType === 'neutral') {
    bg = variant === 'solid' ? 'var(--sys-color-text-muted)' : 'transparent';
    border = `2px solid var(--sys-color-text-muted)`;
    color = variant === 'solid' ? 'var(--sys-color-surface)' : 'var(--sys-color-text-muted)';
  }

  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--sys-space-1) var(--sys-space-3)',
      borderRadius: 'var(--sys-radius-full)',
      backgroundColor: bg,
      border: border,
      color: color,
      fontSize: 'var(--sys-text-caption)',
      fontWeight: 700
    }}>
      {children}
    </span>
  );
};

export const Callout = ({ children, type = 'info', title }) => {
  const config = {
    info: { color: 'var(--sys-color-primary)', icon: Info, bg: 'var(--sys-color-surface)' },
    warning: { color: 'var(--sys-color-warning)', icon: AlertTriangle, bg: '#FFFAF0' },
    error: { color: 'var(--sys-color-error)', icon: AlertCircle, bg: '#FEF2F2' },
    success: { color: 'var(--sys-color-success)', icon: CheckCircle, bg: '#F0FDF4' },
  };
  const c = config[type] || config.info;
  const Icon = c.icon;

  return (
    <div style={{
      display: 'flex', gap: 'var(--sys-space-3)',
      padding: 'var(--sys-space-4)',
      backgroundColor: c.bg,
      borderLeft: `6px solid ${c.color}`,
      borderRadius: '4px',
      boxShadow: 'var(--sys-shadow-card)',
      alignItems: 'flex-start'
    }}>
      <Icon size={24} color={c.color} style={{ flexShrink: 0, marginTop: '2px' }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-1)' }}>
        {title && <Typography variant="body" weight={700} color={c.color}>{title}</Typography>}
        <Typography variant="body">{children}</Typography>
      </div>
    </div>
  );
};
