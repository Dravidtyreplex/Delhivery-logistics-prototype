import React, { useState } from 'react';
import { X, UploadCloud, CheckCircle2, FileText } from 'lucide-react';

export default function UploadDocModal({ item, onClose }) {
  const [docType, setDocType] = useState('POD');
  const [file, setFile] = useState(null);
  const [isUploaded, setIsUploaded] = useState(false);

  if (!item) return null;

  const handleUpload = (e) => {
    e.preventDefault();
    if (file) {
      setIsUploaded(true);
      setTimeout(() => {
        onClose();
      }, 1200);
    }
  };

  return (
    <div className="tp-modal-overlay" onClick={onClose}>
      <div className="tp-modal-card" onClick={e => e.stopPropagation()}>
        <div className="tp-modal-header">
          <div>
            <h3>Upload Document - Ref #{item.refNo}</h3>
            <span style={{ fontSize: '12px', color: '#64748b' }}>Logistic ID: {item.logisticId}</span>
          </div>
          <button className="tp-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {isUploaded ? (
          <div className="tp-modal-body" style={{ textAlign: 'center', padding: '40px 20px' }}>
            <CheckCircle2 size={48} color="#16a34a" style={{ margin: '0 auto 12px auto' }} />
            <h3 style={{ fontSize: '16px', color: '#15803d', marginBottom: '6px' }}>Document Uploaded Successfully!</h3>
            <p style={{ fontSize: '13px', color: '#64748b' }}>The document has been attached to Ref #{item.refNo}.</p>
          </div>
        ) : (
          <form onSubmit={handleUpload}>
            <div className="tp-modal-body">
              <div className="tp-input-group">
                <label className="tp-input-label">Document Type</label>
                <select className="tp-select" value={docType} onChange={e => setDocType(e.target.value)}>
                  <option value="POD">Proof of Delivery (POD) / Signed LR</option>
                  <option value="INVOICE">Tax Invoice Copy</option>
                  <option value="EWB">E-Way Bill (EWB)</option>
                  <option value="INSPECTION">Inspection Sheet / Quality Slip</option>
                  <option value="OTHER">Other Verification Document</option>
                </select>
              </div>

              <div className="tp-input-group">
                <label className="tp-input-label">Select File (PDF, PNG, JPG)</label>
                <div
                  style={{
                    border: '2px dashed #cbd5e1',
                    borderRadius: '6px',
                    padding: '28px 16px',
                    textAlign: 'center',
                    backgroundColor: '#f8fafc',
                    cursor: 'pointer'
                  }}
                  onClick={() => document.getElementById('file-upload-input').click()}
                >
                  <UploadCloud size={32} color="#64748b" style={{ margin: '0 auto 8px auto' }} />
                  <div style={{ fontSize: '13px', fontWeight: 500, color: '#334155' }}>
                    {file ? file.name : 'Click to browse or drag file here'}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#94a3b8', marginTop: '4px' }}>
                    Supports files up to 10MB
                  </div>
                  <input
                    id="file-upload-input"
                    type="file"
                    style={{ display: 'none' }}
                    onChange={e => setFile(e.target.files[0])}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="tp-modal-footer">
              <button type="button" className="tp-btn-cancel" onClick={onClose}>Cancel</button>
              <button type="submit" className="tp-btn-primary" disabled={!file} style={{ opacity: file ? 1 : 0.6 }}>
                Upload Now
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
