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
  ChevronRight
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

  // Clean vendors dataset with unified minimalist theme
  const vendors = [
    {
      id: 'porter-ace',
      name: 'Porter On-Demand',
      vehicleType: 'Tata Ace (850 kg)',
      vehicleCategory: 'ace',
      basePrice: 1250,
      perKm: 18,
      gst: 18,
      rating: 4.8,
      tripsCount: '45k+ trips',
      etaPickup: '20 mins',
      etaDelivery: '1 hr 45 mins',
      capacityInfo: 'Fits 36 Tyres (Max 45)',
      features: ['Live GPS', 'Direct Driver Contact', 'Instant Digital POD']
    },
    {
      id: 'delhivery-direct',
      name: 'Delhivery B2B Fleet',
      vehicleType: 'Bolero Maxi Truck (1.2 Ton)',
      vehicleCategory: 'bolero',
      basePrice: 1420,
      perKm: 20,
      gst: 18,
      rating: 4.9,
      tripsCount: '120k+ trips',
      etaPickup: '35 mins',
      etaDelivery: '1 hr 30 mins',
      capacityInfo: 'High Capacity (Up to 70 Tyres)',
      features: ['Auto E-Way Bill', 'TyrePlex SLA', 'Loading Support']
    },
    {
      id: 'blowhorn-express',
      name: 'Blowhorn Logistics',
      vehicleType: 'Tata Ace / Dost (1 Ton)',
      vehicleCategory: 'ace',
      basePrice: 1380,
      perKm: 19,
      gst: 18,
      rating: 4.6,
      tripsCount: '30k+ trips',
      etaPickup: '40 mins',
      etaDelivery: '2 hrs',
      capacityInfo: 'Fits 36 Tyres',
      features: ['Digital Invoicing', 'Goods In-Transit Insurance']
    },
    {
      id: 'shadowfax-enterprise',
      name: 'Shadowfax Flash Fleet',
      vehicleType: 'Mahindra Bolero (1.2 Ton)',
      vehicleCategory: 'bolero',
      basePrice: 1550,
      perKm: 22,
      gst: 18,
      rating: 4.7,
      tripsCount: '60k+ trips',
      etaPickup: '15 mins',
      etaDelivery: '1 hr 20 mins',
      capacityInfo: 'Full Space Available',
      features: ['Fastest Dispatch', '24x7 Control Room']
    },
    {
      id: 'rivigo-express',
      name: 'Rivigo Relay Prime',
      vehicleType: 'Eicher 14ft (3.5 Ton)',
      vehicleCategory: 'truck',
      basePrice: 2200,
      perKm: 28,
      gst: 18,
      rating: 4.9,
      tripsCount: '85k+ trips',
      etaPickup: '55 mins',
      etaDelivery: '1 hr 50 mins',
      capacityInfo: 'Heavy Load (Up to 250 Tyres)',
      features: ['Relay Drivers', 'Bulk Safe', 'Zero Breakdowns']
    }
  ];

  // Calculate pricing
  const calculateTotal = (vendor) => {
    const subtotal = vendor.basePrice + Math.max(0, (distanceKm - 10) * vendor.perKm);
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
      vehicleType: vendor.vehicleType,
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
                Book Vehicle & Compare Rates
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
          /* Main Comparison List */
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
                <span className="tp-route-badge">{distanceKm} km route</span>
              </div>

              {/* Filter pills & sort */}
              <div className="tp-filter-sort-row">
                <div className="tp-pill-group">
                  {[
                    { id: 'all', label: 'All' },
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

            {/* Scrollable Vendor List */}
            <div className="tp-clean-modal-body">
              <div className="tp-vendor-list">
                {filteredVendors.map(vendor => {
                  const pricing = calculateTotal(vendor);
                  const isSelected = selectedVendorId === vendor.id;
                  const isCheapest = pricing.total === lowestPriceVal;

                  return (
                    <div
                      key={vendor.id}
                      className={`tp-vendor-row-card ${isSelected ? 'selected' : ''} ${isCheapest ? 'cheapest-border' : ''}`}
                      onClick={() => setSelectedVendorId(vendor.id)}
                    >
                      {/* Left: Radio + Details */}
                      <div className="tp-vendor-left">
                        <div className={`tp-clean-radio ${isSelected ? 'checked' : ''}`}>
                          {isSelected && <div className="tp-clean-radio-dot"></div>}
                        </div>

                        <div className="tp-vendor-info">
                          <div className="tp-vendor-title-row">
                            <span className="tp-vendor-name">{vendor.name}</span>
                            
                            {/* ONLY clean green badge for lowest price */}
                            {isCheapest && (
                              <span className="tp-clean-tag-recommended">
                                RECOMMENDED (Cheapest)
                              </span>
                            )}
                          </div>

                          <div className="tp-vendor-sub-row">
                            <span className="tp-vehicle-type-label">{vendor.vehicleType}</span>
                            <span className="tp-dot-sep">•</span>
                            <span className="tp-vendor-rating">
                              <Star size={11} fill="#eab308" color="#eab308" />
                              {vendor.rating}
                            </span>
                            <span className="tp-dot-sep">•</span>
                            <span className="tp-pickup-time">
                              <Clock size={11} />
                              Pickup in {vendor.etaPickup}
                            </span>
                          </div>

                          <div className="tp-vendor-specs">
                            <span className="tp-spec-item">✓ {vendor.capacityInfo}</span>
                            <span className="tp-spec-item">✓ {vendor.features.join(' • ')}</span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Price & Direct CTA */}
                      <div className="tp-vendor-right">
                        <div className="tp-price-display">
                          <span className="tp-price-amount">₹ {pricing.total.toLocaleString('en-IN')}</span>
                          <span className="tp-price-tax-note">incl. GST & Tolls</span>
                        </div>

                        <button
                          className={`tp-card-cta-btn ${isSelected ? 'selected' : ''}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBooking(vendor);
                          }}
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fixed Sticky Footer with Prominent CTA */}
            <div className="tp-clean-modal-footer">
              <div className="tp-footer-summary">
                {activeSelectedVendor && (
                  <div>
                    <span className="tp-footer-selected-name">
                      Selected: <strong>{activeSelectedVendor.name}</strong> ({activeSelectedVendor.vehicleType})
                    </span>
                    <span className="tp-footer-total">
                      Total Fare: <strong>₹ {activeSelectedPricing.total.toLocaleString('en-IN')}</strong>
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
