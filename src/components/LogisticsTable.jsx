import React from 'react';
import { Phone, MessageCircle, Truck, Sparkles } from 'lucide-react';

export default function LogisticsTable({
  data,
  onOpenLogistics,
  onOpenUpload,
  onOpenInvoice,
  onOpenAddNote,
  onOpenBookVehicle
}) {
  if (!data || data.length === 0) {
    return (
      <div className="tp-table-wrapper" style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
        No logistics records match your filter criteria.
      </div>
    );
  }

  return (
    <div className="tp-table-wrapper">
      <table className="tp-table">
        <thead>
          <tr>
            <th style={{ width: '200px' }}>#</th>
            <th style={{ width: '185px' }}>Date</th>
            <th style={{ width: '275px' }}>Dealer Details</th>
            <th style={{ width: '310px' }}>Product Details</th>
            <th style={{ width: '75px', textAlign: 'center' }}>Total QTY</th>
            <th style={{ width: '135px' }}>Total Price</th>
            <th style={{ width: '245px' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              {/* Column 1: # (Logistics & Credit Details) */}
              <td>
                <div className="tp-meta-table">
                  <div className="tp-meta-row">
                    <span className="tp-meta-label">Logistic ID</span>
                    <span className="tp-meta-value">{item.logisticId}</span>
                  </div>
                  <div className="tp-meta-row">
                    <span className="tp-meta-label">Ref. #</span>
                    <span className="tp-meta-value">{item.refNo}</span>
                  </div>
                  <div className="tp-meta-row">
                    <span className="tp-meta-label">Type</span>
                    <span className="tp-meta-value">{item.type}</span>
                  </div>
                  <div className="tp-meta-row">
                    <span className="tp-meta-label">Ref. Status</span>
                    <span className="tp-meta-value">{item.refStatus}</span>
                  </div>
                  <div className="tp-meta-row">
                    <span className="tp-meta-label">Logistic Status</span>
                    <span className="tp-meta-value tp-status-tag-delivered">{item.logisticStatus}</span>
                  </div>

                  {item.creditRequest && (
                    <div className="tp-cn-box">
                      <div className="tp-cn-title">{item.creditRequest.title}</div>
                      <div className="tp-cn-row">
                        <span className="tp-cn-label">CN status</span>
                        <div><span className="tp-cn-val">{item.creditRequest.cnStatus}</span></div>
                      </div>
                      <div className="tp-cn-row">
                        <span className="tp-cn-label">Reason</span>
                        <div><span className="tp-cn-val">{item.creditRequest.reason}</span></div>
                      </div>
                      <div className="tp-cn-row">
                        <span className="tp-cn-label">Amount</span>
                        <div><span className="tp-cn-val">{item.creditRequest.amount}</span></div>
                      </div>
                      <div className="tp-cn-row">
                        <span className="tp-cn-label">Added</span>
                        <div><span className="tp-cn-val">{item.creditRequest.added}</span></div>
                      </div>
                    </div>
                  )}

                  <div className="tp-trip-id">
                    Trip ID: {item.tripId}
                  </div>

                  {item.assignedBooking && (
                    <div style={{
                      marginTop: '10px',
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      borderRadius: '4px',
                      padding: '6px 8px',
                      fontSize: '11.5px',
                      color: '#065f46'
                    }}>
                      <div style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Truck size={13} /> {item.assignedBooking.vendorName}
                      </div>
                      <div>Vehicle: <strong>{item.assignedBooking.vehicleNumber}</strong></div>
                      <div>Driver: {item.assignedBooking.driverName}</div>
                      <div>OTP: <strong style={{ color: '#dc2626' }}>{item.assignedBooking.otp}</strong></div>
                    </div>
                  )}
                </div>
              </td>

              {/* Column 2: Date & Notes */}
              <td>
                <div className="tp-date-col">
                  <div className="tp-date-item">
                    <span className="tp-date-bold">Date:</span> {item.date}
                  </div>
                  <div className="tp-date-item">
                    <span className="tp-date-bold">Exp Delivery Date:</span> {item.expDeliveryDate}
                  </div>
                  <div className="tp-date-item">
                    <span className="tp-date-bold">Pickup Time:</span> {item.pickupTime}
                  </div>
                  <div className="tp-date-item" style={{ marginTop: '8px' }}>
                    <span className="tp-date-bold">Pickup Note:</span>
                  </div>

                  <div className="tp-notes-block">
                    <a
                      href={`#ref-note-${item.refNo}`}
                      className="tp-note-ref-link"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenAddNote(item);
                      }}
                    >
                      {item.pickupNote?.refLabel || `Ref. #${item.refNo} - Logistics Note`}
                    </a>
                    <div className="tp-no-note">
                      {item.pickupNote?.note || 'No note available'}
                    </div>
                    <button
                      className="tp-add-note-btn"
                      onClick={() => onOpenAddNote(item)}
                    >
                      Add Note
                    </button>
                  </div>
                </div>
              </td>

              {/* Column 3: Dealer Details (Supplier + Buyer) */}
              <td>
                <div className="tp-dealer-col">
                  {/* Supplier Details */}
                  <div className="tp-dealer-section">
                    <div className="tp-dealer-heading">
                      Supplier Details: {item.supplier.name} ({item.supplier.id})
                    </div>
                    <div className="tp-dealer-address">
                      Address: {item.supplier.address}
                    </div>
                    <div className="tp-closed-days">
                      Closed on Days: <span className="tp-closed-highlight">{item.supplier.closedOn}</span>
                    </div>
                    <div className="tp-contact-actions">
                      <a href={`tel:${item.supplier.phone}`} className="tp-contact-link tp-contact-phone">
                        <Phone size={13} />
                        <span>Call: {item.supplier.phone}</span>
                      </a>
                      <a
                        href={`https://wa.me/91${item.supplier.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="tp-contact-link tp-contact-whatsapp"
                      >
                        <MessageCircle size={14} />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Buyer Details */}
                  <div className="tp-dealer-section" style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px dashed #e2e8f0' }}>
                    <div className="tp-dealer-heading">
                      Buyer Address: {item.buyer.name} ({item.buyer.id})
                    </div>
                    <div className="tp-dealer-address">
                      Billing: {item.buyer.billing}
                    </div>
                    <div className="tp-closed-days">
                      Closed on Days: <span className="tp-closed-highlight">{item.buyer.closedOn}</span>
                    </div>
                    {item.buyer.phone && (
                      <div className="tp-contact-actions">
                        <a href={`tel:${item.buyer.phone}`} className="tp-contact-link tp-contact-phone">
                          <Phone size={13} />
                          <span>Call: {item.buyer.phone}</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </td>

              {/* Column 4: Product Details */}
              <td className="tp-products-col">
                <table className="tp-subtable">
                  <thead>
                    <tr>
                      <th style={{ width: '130px' }}>Item Name</th>
                      <th style={{ width: '70px', textAlign: 'left' }}>Price</th>
                      <th style={{ width: '40px', textAlign: 'center' }}>Qty</th>
                      <th style={{ width: '40px', textAlign: 'center' }}>DOT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {item.products.map((prod, idx) => (
                      <tr key={idx}>
                        <td className="tp-item-name">{prod.name}</td>
                        <td className="tp-item-price">{prod.price}</td>
                        <td className="tp-item-qty">{prod.qty}</td>
                        <td style={{ textAlign: 'center', color: '#9ca3af' }}>{prod.dot || ''}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </td>

              {/* Column 5: Total QTY */}
              <td className="tp-qty-col">
                {item.totalQty}
              </td>

              {/* Column 6: Total Price */}
              <td>
                <div className="tp-price-col">
                  <div className="tp-price-val">{item.totalPrice}</div>
                  <a
                    href="#view-invoice"
                    className="tp-invoice-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenInvoice(item);
                    }}
                  >
                    View Invoice
                  </a>
                  <div className="tp-purchase-id">
                    <a
                      href="#purchase-id"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenInvoice(item);
                      }}
                    >
                      Purchase ID: {item.purchaseId}
                    </a>
                  </div>
                  <div className="tp-purchase-recv">
                    <a
                      href="#purchase-recv"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenInvoice(item);
                      }}
                    >
                      Purchase Received: {item.purchaseReceived}
                    </a>
                  </div>
                </div>
              </td>

              {/* Column 7: Status & Vehicle Booking CTA */}
              <td>
                <div className="tp-status-col">
                  <div className="tp-action-buttons">
                    {/* NEW CTA: Book Vehicle & Compare Rates */}
                    <button
                      className="tp-btn tp-btn-book-vehicle"
                      onClick={() => onOpenBookVehicle(item)}
                      title="Compare transport vendors and book cheapest vehicle"
                    >
                      <Truck size={14} />
                      <span>Book Vehicle (Compare)</span>
                    </button>

                    <button
                      className="tp-btn tp-btn-view-logistics"
                      onClick={() => onOpenLogistics(item)}
                    >
                      View Logistics
                    </button>
                    <button
                      className="tp-btn tp-btn-upload-doc"
                      onClick={() => onOpenUpload(item)}
                    >
                      Upload Document
                    </button>
                    <button
                      className="tp-btn tp-btn-view-invoice"
                      onClick={() => onOpenInvoice(item)}
                    >
                      View Invoice
                    </button>
                  </div>

                  <div className="tp-ack-hash">
                    {item.hash}
                  </div>

                  <div className="tp-ack-meta">
                    <div>Ack Date: {item.ackDate}</div>
                    <div>Ack No: {item.ackNo}</div>
                    <div>
                      EWB No: <a href={`https://ewaybillgst.gov.in/`} target="_blank" rel="noreferrer" style={{ color: '#2563eb' }}>{item.ewbNo}</a>
                    </div>
                  </div>

                  <div className="tp-verified-by">
                    Verified By: <strong>{item.verifiedBy}</strong>
                  </div>

                  <div className="tp-remarks">
                    Remarks: {item.remarks}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
