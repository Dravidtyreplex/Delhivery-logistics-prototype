import React, { useState } from 'react';
import { LayoutGrid, Layers, RefreshCw, Download, Settings } from 'lucide-react';

export default function FloatingWaffleButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 99 }}>
      {isOpen && (
        <div style={{
          position: 'absolute',
          bottom: '54px',
          right: '0',
          background: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.2)',
          border: '1px solid #e2e8f0',
          padding: '8px',
          width: '180px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          animation: 'slideUp 0.15s ease-out'
        }}>
          <button
            onClick={() => { window.location.reload(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              background: 'none',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12.5px',
              color: '#334155',
              cursor: 'pointer',
              textAlign: 'left'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#f1f5f9'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <RefreshCw size={14} /> Refresh Data
          </button>

          <button
            onClick={() => { alert('Exporting logistics reports...'); setIsOpen(false); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              background: 'none',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12.5px',
              color: '#334155',
              cursor: 'pointer',
              textAlign: 'left'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#f1f5f9'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <Download size={14} /> Export CSV / Excel
          </button>

          <button
            onClick={() => { alert('Portal configurations'); setIsOpen(false); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 12px',
              background: 'none',
              border: 'none',
              borderRadius: '4px',
              fontSize: '12.5px',
              color: '#334155',
              cursor: 'pointer',
              textAlign: 'left'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#f1f5f9'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <Settings size={14} /> Logistics Settings
          </button>
        </div>
      )}

      <button
        className="tp-floating-fab"
        onClick={() => setIsOpen(!isOpen)}
        title="Quick Menu"
      >
        <LayoutGrid size={20} />
      </button>
    </div>
  );
}
