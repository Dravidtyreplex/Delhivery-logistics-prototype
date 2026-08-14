import React from 'react';
import { X, CheckCircle2, Truck, MapPin, Package, Clock } from 'lucide-react';

export default function ViewLogisticsModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="tp-modal-overlay" onClick={onClose}>
      <div className="tp-modal-card" style={{ maxWidth: '640px' }} onClick={e => e.stopPropagation()}>
        <div className="tp-modal-header">
          <div>
            <h3>Delhivery Logistics Tracking - Ref #{item.refNo}</h3>
            <span style={{ fontSize: '12px', color: '#64748b' }}>Logistic ID: {item.logisticId} | Trip ID: {item.tripId}</span>
          </div>
          <button className="tp-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="tp-modal-body">
          {/* Status highlight bar */}
          <div style={{
            background: '#f0fdf4',
            border: '1px solid #bbf7d0',
            borderRadius: '6px',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '20px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle2 color="#16a34a" size={24} />
              <div>
                <div style={{ fontWeight: 600, color: '#15803d', fontSize: '14px' }}>Status: {item.logisticStatus}</div>
                <div style={{ fontSize: '12px', color: '#4ade80' }}>Verified by {item.verifiedBy}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right', fontSize: '12px', color: '#166534' }}>
              <div><strong>Ack Date:</strong> {item.ackDate}</div>
              <div><strong>EWB:</strong> {item.ewbNo}</div>
            </div>
          </div>

          {/* Shipment Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '12.5px', marginBottom: '6px', color: '#1e293b' }}>
                <MapPin size={15} color="#2563eb" /> Pickup / Origin
              </div>
              <div style={{ fontWeight: 600, fontSize: '12px', color: '#0f172a' }}>{item.supplier.name} ({item.supplier.id})</div>
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '4px', lineHeight: 1.35 }}>{item.supplier.address}</div>
              <div style={{ fontSize: '11.5px', color: '#2563eb', marginTop: '4px' }}>Phone: {item.supplier.phone}</div>
            </div>

            <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600, fontSize: '12.5px', marginBottom: '6px', color: '#1e293b' }}>
                <Truck size={15} color="#16a34a" /> Destination / Delivery
              </div>
              <div style={{ fontWeight: 600, fontSize: '12px', color: '#0f172a' }}>{item.buyer.name} ({item.buyer.id})</div>
              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '4px', lineHeight: 1.35 }}>{item.buyer.billing}</div>
              <div style={{ fontSize: '11.5px', color: '#2563eb', marginTop: '4px' }}>Phone: {item.buyer.phone}</div>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div style={{ marginTop: '16px' }}>
            <h4 style={{ fontSize: '13px', fontWeight: 600, color: '#1e293b', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} color="#64748b" /> Movement Timeline
            </h4>

            <div style={{ position: 'relative', paddingLeft: '24px', borderLeft: '2px solid #e2e8f0', marginLeft: '8px' }}>
              <div style={{ position: 'relative', marginBottom: '16px' }}>
                <div style={{ position: 'absolute', left: '-31px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#16a34a', border: '2px solid #fff' }}></div>
                <div style={{ fontWeight: 600, fontSize: '12.5px', color: '#0f172a' }}>Shipment Delivered Successfully</div>
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>{item.ackDate} - Remarks: {item.remarks}</div>
              </div>

              <div style={{ position: 'relative', marginBottom: '16px' }}>
                <div style={{ position: 'absolute', left: '-31px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#2563eb', border: '2px solid #fff' }}></div>
                <div style={{ fontWeight: 600, fontSize: '12.5px', color: '#0f172a' }}>Out for Delivery</div>
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>2026-07-22 09:30:00 - Assigned to Delhivery Fleet Van #KA51-9021</div>
              </div>

              <div style={{ position: 'relative', marginBottom: '16px' }}>
                <div style={{ position: 'absolute', left: '-31px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#64748b', border: '2px solid #fff' }}></div>
                <div style={{ fontWeight: 600, fontSize: '12.5px', color: '#0f172a' }}>Picked Up from Supplier</div>
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>{item.pickupTime} - Bannerghatta Hub</div>
              </div>

              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-31px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', background: '#94a3b8', border: '2px solid #fff' }}></div>
                <div style={{ fontWeight: 600, fontSize: '12.5px', color: '#0f172a' }}>Order Placed & Logistics Assigned</div>
                <div style={{ fontSize: '11.5px', color: '#64748b' }}>{item.date}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="tp-modal-footer">
          <button className="tp-btn-cancel" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
