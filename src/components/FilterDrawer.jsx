import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

export default function FilterDrawer({ filters, setFilters, onReset, onApply }) {
  const handleChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="tp-filter-panel">
      <div className="tp-input-group">
        <label className="tp-input-label">Ref ID / Order #</label>
        <input
          type="text"
          className="tp-input"
          placeholder="e.g. 1275965"
          value={filters.refId || ''}
          onChange={(e) => handleChange('refId', e.target.value)}
        />
      </div>

      <div className="tp-input-group">
        <label className="tp-input-label">Logistic ID / Trip ID</label>
        <input
          type="text"
          className="tp-input"
          placeholder="e.g. 59656 / 273355185039"
          value={filters.logisticId || ''}
          onChange={(e) => handleChange('logisticId', e.target.value)}
        />
      </div>

      <div className="tp-input-group">
        <label className="tp-input-label">Logistic Status</label>
        <select
          className="tp-select"
          value={filters.status || ''}
          onChange={(e) => handleChange('status', e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Delivered">Delivered</option>
          <option value="In Transit">In Transit</option>
          <option value="Pending">Pending</option>
          <option value="Dispatched">Dispatched</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="tp-input-group">
        <label className="tp-input-label">Dealer / Buyer Name</label>
        <input
          type="text"
          className="tp-input"
          placeholder="e.g. Arya Automobiles / MVSY"
          value={filters.dealerName || ''}
          onChange={(e) => handleChange('dealerName', e.target.value)}
        />
      </div>

      <div className="tp-input-group">
        <label className="tp-input-label">Date From</label>
        <input
          type="date"
          className="tp-input"
          value={filters.dateFrom || ''}
          onChange={(e) => handleChange('dateFrom', e.target.value)}
        />
      </div>

      <div className="tp-input-group">
        <label className="tp-input-label">Date To</label>
        <input
          type="date"
          className="tp-input"
          value={filters.dateTo || ''}
          onChange={(e) => handleChange('dateTo', e.target.value)}
        />
      </div>

      <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '4px' }}>
        <button
          className="tp-btn-cancel"
          onClick={onReset}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          <RotateCcw size={14} />
          Reset Filters
        </button>
        <button
          className="tp-btn-primary"
          onClick={onApply}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          <Search size={14} />
          Apply Filters
        </button>
      </div>
    </div>
  );
}
