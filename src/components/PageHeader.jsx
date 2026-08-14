import React from 'react';
import { ChevronDown, MoreVertical } from 'lucide-react';

export default function PageHeader({ onToggleFilters, isFiltersOpen }) {
  return (
    <div className="tp-page-header">
      <div className="tp-title-row">
        <h1 className="tp-page-title">View logistics</h1>
        <div className="tp-page-subtitle">Thursday, August 13, 2026, 07:27:34 PM</div>
      </div>

      <div className="tp-sub-bar">
        <div className="tp-notice-text">
          Note: By Default In Transit and without logistics data show.
        </div>

        <div className="tp-sub-actions">
          <button 
            className="tp-filters-btn" 
            onClick={onToggleFilters}
            aria-expanded={isFiltersOpen}
          >
            <span>Filters</span>
            <ChevronDown size={15} style={{ transform: isFiltersOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>
          
          <div className="tp-green-dot" title="Live status active"></div>

          <button className="tp-kebab-btn" title="More options">
            <MoreVertical size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
