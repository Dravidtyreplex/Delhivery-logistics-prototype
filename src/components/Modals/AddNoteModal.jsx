import React, { useState } from 'react';
import { X, MessageSquarePlus } from 'lucide-react';

export default function AddNoteModal({ item, onClose, onSave }) {
  const [note, setNote] = useState('');

  if (!item) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (note.trim()) {
      onSave(item.id, note.trim());
    }
    onClose();
  };

  return (
    <div className="tp-modal-overlay" onClick={onClose}>
      <div className="tp-modal-card" onClick={e => e.stopPropagation()}>
        <div className="tp-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquarePlus size={18} color="#2563eb" />
            <h3 style={{ margin: 0 }}>Add Logistics Note - Ref #{item.refNo}</h3>
          </div>
          <button className="tp-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="tp-modal-body">
            <div style={{ marginBottom: '14px', fontSize: '12.5px', color: '#475569' }}>
              Add an operational or tracking note for <strong>Logistic ID: {item.logisticId}</strong> (Trip: {item.tripId}).
            </div>

            <div className="tp-input-group">
              <label className="tp-input-label">Note Description</label>
              <textarea
                className="tp-textarea"
                rows={4}
                placeholder="Enter details about delivery instructions, vehicle delay, or receiver confirmation..."
                value={note}
                onChange={e => setNote(e.target.value)}
                required
                autoFocus
              ></textarea>
            </div>
          </div>

          <div className="tp-modal-footer">
            <button type="button" className="tp-btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="tp-btn-primary">Save Note</button>
          </div>
        </form>
      </div>
    </div>
  );
}
