import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const MathRenderer = ({ children }) => {
  if (!children) return <span>{children}</span>;
  
  const text = String(children);
  
  // Check for display math ($$...$$)
  if (text.includes('$$')) {
    const parts = text.split(/(\$\$[^$]+\$\$)/);
    return (
      <span style={{ display: 'inline', lineHeight: '1.2' }}>
        {parts.map((part, index) => {
          if (part.startsWith('$$') && part.endsWith('$$')) {
            const math = part.slice(2, -2);
            return <BlockMath key={index} math={math} />;
          }
          return <span key={index}>{part}</span>;
        })}
      </span>
    );
  }
  
  // Check for inline math ($...$)
  if (text.includes('$')) {
    const parts = text.split(/(\$[^$]+\$)/);
    return (
      <span style={{ display: 'inline', lineHeight: '1.2' }}>
        {parts.map((part, index) => {
          if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
            const math = part.slice(1, -1);
            return (
              <span key={index} style={{ display: 'inline-block', margin: 0, padding: 0 }}>
                <InlineMath math={math} />
              </span>
            );
          }
          return <span key={index} style={{ margin: 0, padding: 0 }}>{part}</span>;
        })}
      </span>
    );
  }
  
  return <span>{children}</span>;
};

export default MathRenderer;