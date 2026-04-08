import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { Typography } from './Text';

// Universal Flow Node & Edge (파이프라인 표현용)
export const FlowChart = ({ nodes, direction = 'horizontal' }) => {
  const isHorizontal = direction === 'horizontal';
  const Arrow = isHorizontal ? ArrowRight : ArrowDown;

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: isHorizontal ? 'row' : 'column', 
      alignItems: 'center', 
      gap: 'var(--sys-space-3)', 
      width: '100%', 
      justifyContent: 'center' 
    }}>
      {nodes.map((node, i) => (
        <React.Fragment key={i}>
          <div style={{ 
            flex: isHorizontal ? 1 : 'none',
            minWidth: isHorizontal ? 'auto' : '200px',
            border: `2px solid ${node.highlight ? 'var(--sys-color-primary)' : 'var(--sys-color-border-strong)'}`, 
            backgroundColor: node.highlight ? 'var(--sys-color-primary-light)' : 'var(--sys-color-surface)',
            padding: 'var(--sys-space-4)', 
            borderRadius: 'var(--sys-radius-md)', 
            textAlign: 'center',
            boxShadow: 'var(--sys-shadow-card)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--sys-space-2)'
          }}>
            {node.icon && <node.icon size={24} color={node.highlight ? "var(--sys-color-primary-dark)" : "var(--sys-color-text-body)"} />}
            <Typography variant="h4" color={node.highlight ? "var(--sys-color-primary-dark)" : "var(--sys-color-text-strong)"}>{node.title}</Typography>
            {node.desc && <Typography variant="caption">{node.desc}</Typography>}
          </div>
          
          {i < nodes.length - 1 && (
            <Arrow size={32} color={nodes[i+1].highlight ? 'var(--sys-color-primary)' : 'var(--sys-color-border-strong)'} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// Architecture Block (클라우드 인프라/DB 표현용 블록)
export const ArchitectureBlock = ({ layerName, components, colorType = 'neutral' }) => {
  const borderCol = colorType === 'primary' ? 'var(--sys-color-primary)' : 'var(--sys-color-border-strong)';
  const bgCol = colorType === 'primary' ? 'rgba(241,104,84,0.05)' : 'var(--sys-color-bg)';
  
  return (
    <div style={{
      border: `2px dashed ${borderCol}`,
      backgroundColor: bgCol,
      padding: 'var(--sys-space-4)',
      borderRadius: 'var(--sys-radius-md)',
      display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-3)'
    }}>
      <Typography variant="body" weight={700} color="var(--sys-color-text-muted)">{layerName}</Typography>
      <div style={{ display: 'flex', gap: 'var(--sys-space-3)', flexWrap: 'wrap' }}>
        {components.map((comp, idx) => (
          <div key={idx} style={{ 
            border: '1px solid var(--sys-color-border-light)', backgroundColor: 'var(--sys-color-surface)', 
            padding: 'var(--sys-space-2) var(--sys-space-4)', borderRadius: 'var(--sys-radius-sm)',
            display: 'flex', alignItems: 'center', gap: 'var(--sys-space-2)'
          }}>
            {comp.icon && <comp.icon size={16} color="var(--sys-color-text-body)" />}
            <Typography variant="body" weight={500}>{comp.name}</Typography>
          </div>
        ))}
      </div>
    </div>
  );
};
