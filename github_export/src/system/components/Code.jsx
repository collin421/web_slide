import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Terminal } from 'lucide-react';
import { Typography } from './Text';

// 코드 블록 (Syntax Highlighting)
export const CodeBlock = ({ language = 'python', code, title }) => {
  return (
    <div style={{
      width: '100%',
      borderRadius: 'var(--sys-radius-sm)',
      overflow: 'hidden',
      border: '1px solid var(--sys-color-border-light)',
      boxShadow: 'var(--sys-shadow-card)'
    }}>
      {title && (
        <div style={{
          backgroundColor: '#F3F4F6',
          padding: 'var(--sys-space-2) var(--sys-space-4)',
          borderBottom: '1px solid var(--sys-color-border-light)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Typography variant="caption" weight={700} color="var(--sys-color-text-body)">{title}</Typography>
          <Typography variant="caption">{language}</Typography>
        </div>
      )}
      <SyntaxHighlighter 
        language={language} 
        style={vs} 
        customStyle={{ margin: 0, padding: 'var(--sys-space-4)', fontSize: 'var(--sys-text-code)', backgroundColor: 'var(--sys-color-surface)' }}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </div>
  );
};

// 터미널 모니터 UI (검은색 배경의 CLI 결과창)
export const TerminalMonitor = ({ command, output }) => {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#1E1E1E',
      borderRadius: 'var(--sys-radius-sm)',
      overflow: 'hidden',
      fontFamily: 'monospace',
      boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
    }}>
      <div style={{ 
        backgroundColor: '#323233', padding: 'var(--sys-space-2) var(--sys-space-4)', 
        display: 'flex', alignItems: 'center', gap: 'var(--sys-space-2)' 
      }}>
        <Terminal size={14} color="#CCCCCC" />
        <span style={{ color: '#CCCCCC', fontSize: '12px' }}>bash</span>
      </div>
      <div style={{ padding: 'var(--sys-space-4)', display: 'flex', flexDirection: 'column', gap: 'var(--sys-space-2)' }}>
        {command && (
          <div style={{ color: '#569CD6', fontSize: 'var(--sys-text-code)' }}>
            <span style={{ color: '#E51400', marginRight: '8px' }}>$</span>
            {command}
          </div>
        )}
        {output && (
          <div style={{ color: '#D4D4D4', fontSize: 'var(--sys-text-code)', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
            {output}
          </div>
        )}
      </div>
    </div>
  );
};
