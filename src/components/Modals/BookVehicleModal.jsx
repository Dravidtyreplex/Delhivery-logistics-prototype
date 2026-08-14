import React, { useState } from 'react';
import { 
  X, 
  Truck, 
  Check, 
  Star, 
  Clock, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck 
} from 'lucide-react';

export default function BookVehicleModal({ item, onClose, onConfirmBooking }) {
  if (!item) return null;

  const [selectedVehicleType, setSelectedVehicleType] = useState('all');
  const [sortBy, setSortBy] = useState('price_asc');
  const [selectedVendorId, setSelectedVendorId] = useState('porter-ace');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [confirmedDetails, setConfirmedDetails] = useState(null);

  const distanceKm = 38;
  const totalWeightKg = 280;

  // Clean, focused vendors list
  const vendors = [
    {
      id: 'porter-ace',
      name: 'Porter',
      vehicle: 'Tata Ace (850 kg)',
      category: 'ace',
      capacity: 'Up to 45 Tyres',
      eta: '20 mins',
      rating: 4.8,
      basePrice: 1250,
      perKm: 18,
      gst: 18
    },
    {
      id: 'blowhorn-express',
      name: 'Blowhorn',
      vehicle: 'Tata Ace / Dost (1.0 T)',
      category: 'ace',
      capacity: 'Up to 40 Tyres',
      eta: '40 mins',
      rating: 4.6,
      basePrice: 1380,
      perKm: 19,
      gst: 18
    },
    {
      id: 'delhivery-direct',
      name: 'Delhivery Fleet',
      vehicle: 'Bolero Maxi (1.2 T)',
      category: 'bolero',
      capacity: 'Up to 70 Tyres',
      eta: '35 mins',
      rating: 4.9,
      basePrice: 1420,
      perKm: 20,
      gst: 18
    },
    {
      id: 'shadowfax-enterprise',
      name: 'Shadowfax',
      vehicle: 'Bolero Pickup (1.2 T)',
      category: 'bolero',
      capacity: 'Up to 70 Tyres',
      eta: '15 mins',
      rating: 4.7,
      basePrice: 1550,
      perKm: 22,
      gst: 18
    },
    {
      id: 'rivigo-express',
      name: 'Rivigo',
      vehicle: 'Eicher 14ft (3.5 T)',
      category: 'truck',
      capacity: 'Up to 250 Tyres',
      eta: '55 mins',
      rating: 4.9,
      basePrice: 2200,
      perKm: 28,
      gst: 18
    }
  ];

  // Calculate pricing
  const calculateTotal = (vendor) => {
    const kmCharges = Math.max(0, (distanceKm - 10) * vendor.perKm);
    const subtotal = vendor.basePrice + kmCharges;
    const gstAmt = Math.round(subtotal * (vendor.gst / 100));
    return {
      subtotal,
      gstAmt,
      total: subtotal + gstAmt
    };
  };

  // Filter vendors
  let filteredVendors = vendors.filter(v => {
    if (selectedVehicleType === 'all') return true;
    return v.category === selectedVehicleType;
  });

  // Sort vendors
  filteredVendors.sort((a, b) => {
    const priceA = calculateTotal(a).total;
    const priceB = calculateTotal(b).total;
    if (sortBy === 'price_asc') return priceA - priceB;
    if (sortBy === 'price_desc') return priceB - priceA;
    if (sortBy === 'rating_desc') return b.rating - a.rating;
    if (sortBy === 'eta_asc') return parseInt(a.eta) - parseInt(b.eta);
    return 0;
  });

  // Lowest price
  const lowestPriceVal = Math.min(...filteredVendors.map(v => calculateTotal(v).total));

  // Selected vendor
  const activeSelectedVendor = vendors.find(v => v.id === selectedVendorId) || filteredVendors[0];
  const activeSelectedPricing = activeSelectedVendor ? calculateTotal(activeSelectedVendor) : null;

  const handleBooking = (vendor) => {
    const pricing = calculateTotal(vendor);
    const bookingData = {
      bookingId: `BK-${Math.floor(100000 + Math.random() * 900000)}`,
      vendorName: vendor.name,
      vehicleType: vendor.vehicle,
      driverName: 'Ramesh Kumar',
      driverPhone: '98450-88123',
      vehicleNumber: 'KA-05-MQ-4821',
      otp: Math.floor(1000 + Math.random() * 9000),
      totalAmount: pricing.total,
      etaPickup: vendor.eta,
      refNo: item.refNo,
      logisticId: item.logisticId,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConfirmedDetails(bookingData);
    setBookingConfirmed(true);
    if (onConfirmBooking) {
      onConfirmBooking(item.id, bookingData);
    }
  };

  return (
    <div className="tp-modal-overlay" onClick={onClose}>
      <div 
        className="tp-clean-modal-container"
        style={{ maxWidth: '900px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="tp-clean-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="tp-clean-icon-badge">
              <Truck size={18} />
            </div>
            <div>
              <h2 className="tp-clean-modal-title">
                Transporter Price Comparison Table
              </h2>
              <div className="tp-clean-modal-subtitle">
                Ref #{item.refNo} • <strong>{item.totalQty} Tyres (~{totalWeightKg} kg)</strong> • Route: <strong>{distanceKm} km</strong>
              </div>
            </div>
          </div>
          <button className="tp-clean-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {bookingConfirmed ? (
          /* Confirmation Success Screen */
          <div className="tp-clean-modal-body" style={{ textAlign: 'center', padding: '32px 20px' }}>
            <div className="tp-success-circle">
              <CheckCircle2 size={32} color="#16a34a" />
            </div>

            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#111827', marginBottom: '4px' }}>
              Vehicle Successfully Booked
            </h3>
            <p style={{ fontSize: '12.5px', color: '#6b7280', marginBottom: '20px' }}>
              Driver assigned and dispatch notification sent to {item.supplier.name}.
            </p>

            <div className="tp-clean-confirm-card">
              <div className="tp-confirm-row-top">
                <div>
                  <span className="tp-confirm-lbl">Booking ID</span>
                  <span className="tp-confirm-val">{confirmedDetails.bookingId}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="tp-confirm-lbl">Pickup OTP</span>
                  <span className="tp-confirm-otp">{confirmedDetails.otp}</span>
                </div>
              </div>

              <div className="tp-confirm-grid">
                <div>
                  <span className="tp-confirm-lbl">Transporter</span>
                  <span className="tp-confirm-subval">{confirmedDetails.vendorName}</span>
                </div>
                <div>
                  <span className="tp-confirm-lbl">Vehicle</span>
                  <span className="tp-confirm-subval">{confirmedDetails.vehicleType}</span>
                </div>
                <div>
                  <span className="tp-confirm-lbl">Driver</span>
                  <span className="tp-confirm-subval">{confirmedDetails.driverName} ({confirmedDetails.driverPhone})</span>
                </div>
                <div>
                  <span className="tp-confirm-lbl">Vehicle Reg. No</span>
                  <span className="tp-confirm-subval" style={{ fontWeight: 700 }}>{confirmedDetails.vehicleNumber}</span>
                </div>
              </div>

              <div className="tp-confirm-eta-banner">
                <span>Driver Arrival at Pickup Location:</span>
                <strong>In {confirmedDetails.etaPickup}</strong>
              </div>
            </div>

            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button className="tp-clean-btn-secondary" onClick={onClose}>
                Close
              </button>
              <button className="tp-clean-btn-primary" onClick={onClose}>
                <ShieldCheck size={16} />
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Clean Grid Table Comparison View */
          <>
            {/* Minimal Filter Bar */}
            <div className="tp-clean-controls-strip">
              <div className="tp-filter-sort-row">
                <div className="tp-pill-group">
                  {[
                    { id: 'all', label: 'All Vehicles' },
                    { id: 'ace', label: 'Tata Ace' },
                    { id: 'bolero', label: 'Bolero / 8ft' },
                    { id: 'truck', label: '14ft Truck' }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      className={`tp-pill-btn ${selectedVehicleType === tab.id ? 'active' : ''}`}
                      onClick={() => setSelectedVehicleType(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="tp-sort-wrapper">
                  <span style={{ fontSize: '12px', color: '#6b7280' }}>Sort:</span>
                  <select
                    className="tp-clean-select"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                  >
                    <option value="price_asc">Price: Low to High (Cheapest)</option>
                    <option value="rating_desc">Highest Rated</option>
                    <option value="eta_asc">Fastest Pickup</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Structured Table with Full Horizontal & Vertical Lines */}
            <div className="tp-clean-modal-body" style={{ padding: '16px' }}>
              <div className="tp-grid-table-container">
                <table className="tp-grid-table">
                  <thead>
                    <tr>
                      <th style={{ width: '40px', textAlign: 'center' }}>#</th>
                      <th style={{ width: '150px' }}>Transporter</th>
                      <th style={{ width: '170px' }}>Vehicle Model</th>
                      <th style={{ width: '120px' }}>Capacity</th>
                      <th style={{ width: '90px', textAlign: 'center' }}>Pickup ETA</th>
                      <th style={{ width: '75px', textAlign: 'center' }}>Rating</th>
                      <th style={{ width: '90px', textAlign: 'right' }}>Base Fare</th>
                      <th style={{ width: '80px', textAlign: 'right' }}>Per Km</th>
                      <th style={{ width: '110px', textAlign: 'right' }}>Total (Net)</th>
                      <th style={{ width: '85px', textAlign: 'center' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredVendors.map(vendor => {
                      const pricing = calculateTotal(vendor);
                      const isSelected = selectedVendorId === vendor.id;
                      const isCheapest = pricing.total === lowestPriceVal;

                      return (
                        <tr
                          key={vendor.id}
                          className={`tp-grid-row ${isSelected ? 'row-active' : ''} ${isCheapest ? 'row-lowest' : ''}`}
                          onClick={() => setSelectedVendorId(vendor.id)}
                        >
                          {/* Radio */}
                          <td style={{ textAlign: 'center' }}>
                            <input
                              type="radio"
                              name="selected_vendor"
                              checked={isSelected}
                              onChange={() => setSelectedVendorId(vendor.id)}
                              style={{ cursor: 'pointer', accentColor: '#1e293b' }}
                            />
                          </td>

                          {/* Transporter */}
                          <td>
                            <div className="tp-grid-vendor-name">
                              {vendor.name}
                            </div>
                            {isCheapest && (
                              <span className="tp-grid-badge-cheapest">
                                Lowest Price
                              </span>
                            )}
                          </td>

                          {/* Vehicle */}
                          <td style={{ fontWeight: 500, color: '#1f2937' }}>
                            {vendor.vehicle}
                          </td>

                          {/* Capacity */}
                          <td style={{ color: '#4b5563', fontSize: '11.5px' }}>
                            {vendor.capacity}
                          </td>

                          {/* Pickup ETA */}
                          <td style={{ textAlign: 'center', fontWeight: 500 }}>
                            {vendor.eta}
                          </td>

                          {/* Rating */}
                          <td style={{ textAlign: 'center' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', fontWeight: 600 }}>
                              <Star size={11} fill="#eab308" color="#eab308" />
                              {vendor.rating}
                            </span>
                          </td>

                          {/* Base Fare */}
                          <td style={{ textAlign: 'right', color: '#4b5563' }}>
                            ₹ {vendor.basePrice.toLocaleString('en-IN')}
                          </td>

                          {/* Per Km */}
                          <td style={{ textAlign: 'right', color: '#4b5563' }}>
                            ₹ {vendor.perKm}
                          </td>

                          {/* Total Fare */}
                          <td style={{ textAlign: 'right' }}>
                            <span className={`tp-grid-total-price ${isCheapest ? 'cheapest-val' : ''}`}>
                              ₹ {pricing.total.toLocaleString('en-IN')}
                            </span>
                          </td>

                          {/* Action Button */}
                          <td style={{ textAlign: 'center' }}>
                            <button
                              className="tp-grid-book-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleBooking(vendor);
                              }}
                            >
                              Book
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sticky Minimal Footer */}
            <div className="tp-clean-modal-footer">
              <div className="tp-footer-summary">
                {activeSelectedVendor && (
                  <div>
                    Selected: <strong>{activeSelectedVendor.name} ({activeSelectedVendor.vehicle})</strong> • Total Fare: <strong style={{ color: '#111827', fontSize: '13px' }}>₹ {activeSelectedPricing.total.toLocaleString('en-IN')}</strong>
                  </div>
                )}
              </div>

              <div className="tp-footer-actions">
                <button className="tp-clean-btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button
                  className="tp-clean-btn-primary"
                  onClick={() => handleBooking(activeSelectedVendor)}
                >
                  <Check size={15} />
                  Confirm Booking (₹ {activeSelectedPricing ? activeSelectedPricing.total.toLocaleString('en-IN') : ''})
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
