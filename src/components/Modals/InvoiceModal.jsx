import React from 'react';
import { X, Printer, Download, CheckCircle } from 'lucide-react';

export default function InvoiceModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="tp-modal-overlay" onClick={onClose}>
      <div className="tp-modal-card" style={{ maxWidth: '680px' }} onClick={e => e.stopPropagation()}>
        <div className="tp-modal-header">
          <div>
            <h3>Tax Invoice & Purchase Summary - {item.purchaseId}</h3>
            <span style={{ fontSize: '12px', color: '#64748b' }}>Ref #{item.refNo} | Logistic ID: {item.logisticId}</span>
          </div>
          <button className="tp-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="tp-modal-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px', marginBottom: '16px' }}>
            <div>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#dc2626' }}>TYREPLEX B2B LOGISTICS</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>GSTIN: 29AABCT1332M1Z5</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Invoice Date: {item.ackDate?.split(' ')[0] || '2026-07-22'}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a' }}>Invoice Total: {item.totalPrice}</div>
              <div style={{ fontSize: '12px', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px', marginTop: '4px' }}>
                <CheckCircle size={14} /> Received: {item.purchaseReceived}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px', fontSize: '12px' }}>
            <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '6px' }}>
              <strong>Supplier (Billed From):</strong>
              <div>{item.supplier.name} ({item.supplier.id})</div>
              <div style={{ color: '#64748b', fontSize: '11px', marginTop: '2px' }}>{item.supplier.address}</div>
            </div>
            <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '6px' }}>
              <strong>Buyer (Shipped To):</strong>
              <div>{item.buyer.name} ({item.buyer.id})</div>
              <div style={{ color: '#64748b', fontSize: '11px', marginTop: '2px' }}>{item.buyer.billing}</div>
            </div>
          </div>

          {/* Line items table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '16px' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', borderBottom: '1px solid #cbd5e1' }}>
                <th style={{ textAlign: 'left', padding: '8px' }}>Item Description</th>
                <th style={{ textAlign: 'right', padding: '8px' }}>Unit Price</th>
                <th style={{ textAlign: 'center', padding: '8px' }}>Qty</th>
                <th style={{ textAlign: 'right', padding: '8px' }}>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {item.products.map((p, idx) => {
                const numericPrice = parseFloat(p.price.replace(/[^\d.]/g, '')) || 0;
                const subtotal = numericPrice * p.qty;
                return (
                  <tr key={idx} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '8px', color: '#1e293b' }}>{p.name}</td>
                    <td style={{ textAlign: 'right', padding: '8px' }}>{p.price}</td>
                    <td style={{ textAlign: 'center', padding: '8px', fontWeight: 600 }}>{p.qty}</td>
                    <td style={{ textAlign: 'right', padding: '8px', fontWeight: 500 }}>
                      ₹ {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Credit note deduction box if any */}
          {item.creditRequest && (
            <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '6px', padding: '10px 14px', fontSize: '12px', color: '#92400e', marginBottom: '14px' }}>
              <strong>Credit Note Adjustment:</strong> ₹ {item.creditRequest.amount} ({item.creditRequest.reason}) - Status: {item.creditRequest.cnStatus}
            </div>
          )}
        </div>

        <div className="tp-modal-footer">
          <button className="tp-btn-cancel" onClick={() => window.print()} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Printer size={15} /> Print
          </button>
          <button className="tp-btn-cancel" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
