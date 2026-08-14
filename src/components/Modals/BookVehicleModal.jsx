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
  ShieldCheck,
  Sparkles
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

  // Vendors dataset
  const vendors = [
    {
      id: 'porter-ace',
      name: 'Porter On-Demand',
      vehicleType: 'Tata Ace',
      payload: '850 kg',
      vehicleCategory: 'ace',
      basePrice: 1250,
      perKm: 18,
      gst: 18,
      rating: 4.8,
      tripsCount: '45k+',
      etaPickup: '20 mins',
      etaDelivery: '1 hr 45 m',
      capacityInfo: 'Fits 36 Tyres (Max 45)',
      features: 'Live GPS • Instant POD'
    },
    {
      id: 'blowhorn-express',
      name: 'Blowhorn Logistics',
      vehicleType: 'Tata Ace / Dost',
      payload: '1.0 Ton',
      vehicleCategory: 'ace',
      basePrice: 1380,
      perKm: 19,
      gst: 18,
      rating: 4.6,
      tripsCount: '30k+',
      etaPickup: '40 mins',
      etaDelivery: '2 hrs',
      capacityInfo: 'Fits 36 Tyres',
      features: 'Digital Invoicing • In-Transit Insurance'
    },
    {
      id: 'delhivery-direct',
      name: 'Delhivery B2B Fleet',
      vehicleType: 'Bolero Maxi Truck',
      payload: '1.2 Ton',
      vehicleCategory: 'bolero',
      basePrice: 1420,
      perKm: 20,
      gst: 18,
      rating: 4.9,
      tripsCount: '120k+',
      etaPickup: '35 mins',
      etaDelivery: '1 hr 30 m',
      capacityInfo: 'Up to 70 Tyres',
      features: 'Auto EWB Sync • Priority SLA'
    },
    {
      id: 'shadowfax-enterprise',
      name: 'Shadowfax Flash Fleet',
      vehicleType: 'Mahindra Bolero',
      payload: '1.2 Ton',
      vehicleCategory: 'bolero',
      basePrice: 1550,
      perKm: 22,
      gst: 18,
      rating: 4.7,
      tripsCount: '60k+',
      etaPickup: '15 mins',
      etaDelivery: '1 hr 20 m',
      capacityInfo: 'Full Space Available',
      features: 'Fastest Dispatch • 24x7 Control'
    },
    {
      id: 'rivigo-express',
      name: 'Rivigo Relay Prime',
      vehicleType: 'Eicher 14ft Truck',
      payload: '3.5 Ton',
      vehicleCategory: 'truck',
      basePrice: 2200,
      perKm: 28,
      gst: 18,
      rating: 4.9,
      tripsCount: '85k+',
      etaPickup: '55 mins',
      etaDelivery: '1 hr 50 m',
      capacityInfo: 'Heavy (Up to 250 Tyres)',
      features: 'Relay Drivers • Heavy Bulk Safe'
    }
  ];

  // Calculate pricing
  const calculateTotal = (vendor) => {
    const kmCharges = Math.max(0, (distanceKm - 10) * vendor.perKm);
    const subtotal = vendor.basePrice + kmCharges;
    const gstAmt = Math.round(subtotal * (vendor.gst / 100));
    return {
      basePrice: vendor.basePrice,
      kmCharges,
      subtotal,
      gstAmt,
      total: subtotal + gstAmt
    };
  };

  // Filter vendors
  let filteredVendors = vendors.filter(v => {
    if (selectedVehicleType === 'all') return true;
    return v.vehicleCategory === selectedVehicleType;
  });

  // Sort vendors
  filteredVendors.sort((a, b) => {
    const priceA = calculateTotal(a).total;
    const priceB = calculateTotal(b).total;
    if (sortBy === 'price_asc') return priceA - priceB;
    if (sortBy === 'price_desc') return priceB - priceA;
    if (sortBy === 'rating_desc') return b.rating - a.rating;
    if (sortBy === 'eta_asc') return parseInt(a.etaPickup) - parseInt(b.etaPickup);
    return 0;
  });

  // Identify lowest price
  const lowestPriceVal = Math.min(...filteredVendors.map(v => calculateTotal(v).total));

  // Selected vendor object
  const activeSelectedVendor = vendors.find(v => v.id === selectedVendorId) || filteredVendors[0];
  const activeSelectedPricing = activeSelectedVendor ? calculateTotal(activeSelectedVendor) : null;

  const handleBooking = (vendor) => {
    const pricing = calculateTotal(vendor);
    const bookingData = {
      bookingId: `BK-${Math.floor(100000 + Math.random() * 900000)}`,
      vendorName: vendor.name,
      vehicleType: `${vendor.vehicleType} (${vendor.payload})`,
      driverName: 'Ramesh Kumar',
      driverPhone: '98450-88123',
      vehicleNumber: 'KA-05-MQ-4821',
      otp: Math.floor(1000 + Math.random() * 9000),
      totalAmount: pricing.total,
      etaPickup: vendor.etaPickup,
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
        style={{ maxWidth: '920px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="tp-clean-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="tp-clean-icon-badge">
              <Truck size={18} />
            </div>
            <div>
              <h2 className="tp-clean-modal-title">
                Vehicle & Rate Comparison Table
              </h2>
              <div className="tp-clean-modal-subtitle">
                Ref #{item.refNo} • Logistic ID: {item.logisticId} • Cargo: <strong>{item.totalQty} Tyres (~{totalWeightKg} kg)</strong>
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
          /* Main Tabular Comparison View */
          <>
            {/* Fixed Sub-Header / Filters Strip */}
            <div className="tp-clean-controls-strip">
              {/* Route line */}
              <div className="tp-clean-route-line">
                <div className="tp-route-point">
                  <MapPin size={13} color="#6b7280" />
                  <span className="tp-point-name">{item.supplier.name}</span>
                </div>
                <ArrowRight size={13} color="#9ca3af" />
                <div className="tp-route-point">
                  <MapPin size={13} color="#6b7280" />
                  <span className="tp-point-name">{item.buyer.name}</span>
                </div>
                <span className="tp-route-badge">{distanceKm} km route • {item.totalQty} Tyres (~{totalWeightKg} kg)</span>
              </div>

              {/* Filter pills & sort */}
              <div className="tp-filter-sort-row">
                <div className="tp-pill-group">
                  {[
                    { id: 'all', label: 'All Vehicles' },
                    { id: 'ace', label: 'Tata Ace (850kg)' },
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
                  <span style={{ fontSize: '11.5px', color: '#6b7280' }}>Sort:</span>
                  <select
                    className="tp-clean-select"
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                  >
                    <option value="price_asc">Price: Lowest First</option>
                    <option value="rating_desc">Highest Rated</option>
                    <option value="eta_asc">Fastest Pickup</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Scrollable Modal Body containing the structured Comparison Table */}
            <div className="tp-clean-modal-body" style={{ padding: '0' }}>
              <div className="tp-comp-table-wrapper">
                <table className="tp-comp-table">
                  <thead>
                    <tr>
                      <th style={{ width: '45px', textAlign: 'center' }}>Select</th>
                      <th style={{ width: '180px' }}>Transporter / Vendor</th>
                      <th style={{ width: '160px' }}>Vehicle & Payload</th>
                      <th style={{ width: '110px' }}>Pickup ETA</th>
                      <th style={{ width: '90px' }}>Rating</th>
                      <th style={{ width: '85px', textAlign: 'right' }}>Base Fare</th>
                      <th style={{ width: '85px', textAlign: 'right' }}>Rate / Km</th>
                      <th style={{ width: '130px', textAlign: 'right' }}>Total (incl. GST)</th>
                      <th style={{ width: '100px', textAlign: 'center' }}>Action</th>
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
                          className={`tp-comp-row ${isSelected ? 'row-selected' : ''} ${isCheapest ? 'row-cheapest' : ''}`}
                          onClick={() => setSelectedVendorId(vendor.id)}
                        >
                          {/* Radio Selection */}
                          <td style={{ textAlign: 'center' }}>
                            <div className={`tp-clean-radio ${isSelected ? 'checked' : ''}`} style={{ margin: '0 auto' }}>
                              {isSelected && <div className="tp-clean-radio-dot"></div>}
                            </div>
                          </td>

                          {/* Vendor Name & Badges */}
                          <td>
                            <div className="tp-cell-vendor-name">
                              {vendor.name}
                            </div>
                            {isCheapest && (
                              <span className="tp-clean-tag-recommended" style={{ marginTop: '2px', display: 'inline-block' }}>
                                RECOMMENDED
                              </span>
                            )}
                            <div className="tp-cell-features">
                              {vendor.features}
                            </div>
                          </td>

                          {/* Vehicle & Payload Capacity */}
                          <td>
                            <div className="tp-cell-vehicle">
                              {vendor.vehicleType}
                            </div>
                            <div className="tp-cell-payload">
                              Payload: <strong>{vendor.payload}</strong>
                            </div>
                            <div className="tp-cell-capacity-fit">
                              ✓ {vendor.capacityInfo}
                            </div>
                          </td>

                          {/* Pickup ETA */}
                          <td>
                            <div className="tp-cell-eta">
                              <Clock size={12} color="#2563eb" />
                              <span>{vendor.etaPickup}</span>
                            </div>
                            <div className="tp-cell-delivery-eta">
                              Transit: ~{vendor.etaDelivery}
                            </div>
                          </td>

                          {/* Rating & Trips */}
                          <td>
                            <div className="tp-cell-rating">
                              <Star size={11} fill="#eab308" color="#eab308" />
                              <span>{vendor.rating}</span>
                            </div>
                            <div className="tp-cell-trips">
                              {vendor.tripsCount}
                            </div>
                          </td>

                          {/* Base Fare */}
                          <td style={{ textAlign: 'right' }}>
                            <div className="tp-cell-base-price">
                              ₹ {vendor.basePrice.toLocaleString('en-IN')}
                            </div>
                            <div className="tp-cell-note">First 10 km</div>
                          </td>

                          {/* Rate / Km */}
                          <td style={{ textAlign: 'right' }}>
                            <div className="tp-cell-km-price">
                              ₹ {vendor.perKm} / km
                            </div>
                            <div className="tp-cell-note">Addl. distance</div>
                          </td>

                          {/* Total Price */}
                          <td style={{ textAlign: 'right' }}>
                            <div className={`tp-cell-total-price ${isCheapest ? 'highlight-cheapest' : ''}`}>
                              ₹ {pricing.total.toLocaleString('en-IN')}
                            </div>
                            <div className="tp-cell-note">
                              GST ₹{pricing.gstAmt} incl.
                            </div>
                          </td>

                          {/* Action Button */}
                          <td style={{ textAlign: 'center' }}>
                            <button
                              className={`tp-table-cta-btn ${isSelected ? 'selected' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleBooking(vendor);
                              }}
                            >
                              Book Now
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Fixed Sticky Footer with Prominent Summary & Action */}
            <div className="tp-clean-modal-footer">
              <div className="tp-footer-summary">
                {activeSelectedVendor && (
                  <div>
                    <span className="tp-footer-selected-name">
                      Selected Transporter: <strong>{activeSelectedVendor.name}</strong> — {activeSelectedVendor.vehicleType} ({activeSelectedVendor.payload})
                    </span>
                    <span className="tp-footer-total">
                      Total Calculated Fare: <strong>₹ {activeSelectedPricing.total.toLocaleString('en-IN')}</strong> (incl. 18% GST & Tolls)
                    </span>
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
                  <Check size={16} />
                  Confirm & Book Vehicle (₹ {activeSelectedPricing ? activeSelectedPricing.total.toLocaleString('en-IN') : ''})
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
