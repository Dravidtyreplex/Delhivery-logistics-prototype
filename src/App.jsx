import React, { useState } from 'react';
import Header from './components/Header';
import PageHeader from './components/PageHeader';
import FilterDrawer from './components/FilterDrawer';
import LogisticsTable from './components/LogisticsTable';
import ViewLogisticsModal from './components/Modals/ViewLogisticsModal';
import AddNoteModal from './components/Modals/AddNoteModal';
import UploadDocModal from './components/Modals/UploadDocModal';
import InvoiceModal from './components/Modals/InvoiceModal';
import BookVehicleModal from './components/Modals/BookVehicleModal';
import FloatingWaffleButton from './components/FloatingWaffleButton';
import { mockLogisticsData } from './data/mockLogistics';

export default function App() {
  const [logisticsList, setLogisticsList] = useState(mockLogisticsData);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [filters, setFilters] = useState({
    refId: '',
    logisticId: '',
    status: '',
    dealerName: '',
    dateFrom: '',
    dateTo: ''
  });

  // Modal states
  const [activeLogisticsItem, setActiveLogisticsItem] = useState(null);
  const [activeUploadItem, setActiveUploadItem] = useState(null);
  const [activeInvoiceItem, setActiveInvoiceItem] = useState(null);
  const [activeNoteItem, setActiveNoteItem] = useState(null);
  const [activeBookVehicleItem, setActiveBookVehicleItem] = useState(null);

  // Handle note save
  const handleSaveNote = (id, noteText) => {
    setLogisticsList(prev =>
      prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            pickupNote: {
              ...item.pickupNote,
              note: noteText
            }
          };
        }
        return item;
      })
    );
  };

  // Handle vehicle booking confirmation
  const handleConfirmBooking = (id, bookingData) => {
    setLogisticsList(prev =>
      prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            assignedBooking: bookingData,
            remarks: `Vehicle Booked (${bookingData.vendorName}) - ${bookingData.vehicleNumber}`
          };
        }
        return item;
      })
    );
  };

  // Filter application
  const filteredData = logisticsList.filter(item => {
    if (filters.refId && !item.refNo.includes(filters.refId)) return false;
    if (filters.logisticId && !(item.logisticId.includes(filters.logisticId) || item.tripId.includes(filters.logisticId))) return false;
    if (filters.status && item.logisticStatus.toLowerCase() !== filters.status.toLowerCase()) return false;
    if (filters.dealerName) {
      const q = filters.dealerName.toLowerCase();
      const matchSupplier = item.supplier.name.toLowerCase().includes(q);
      const matchBuyer = item.buyer.name.toLowerCase().includes(q);
      if (!matchSupplier && !matchBuyer) return false;
    }
    return true;
  });

  const handleResetFilters = () => {
    setFilters({
      refId: '',
      logisticId: '',
      status: '',
      dealerName: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  return (
    <div className="tp-app">
      {/* Top Red Header */}
      <Header />

      {/* Main Page Container */}
      <main className="tp-container">
        {/* Page Title & Sub Header */}
        <PageHeader
          onToggleFilters={() => setIsFiltersOpen(prev => !prev)}
          isFiltersOpen={isFiltersOpen}
        />

        {/* Filter Drawer */}
        {isFiltersOpen && (
          <FilterDrawer
            filters={filters}
            setFilters={setFilters}
            onReset={handleResetFilters}
            onApply={() => setIsFiltersOpen(false)}
          />
        )}

        {/* The Exact Logistics Table with Book Vehicle CTA */}
        <LogisticsTable
          data={filteredData}
          onOpenLogistics={item => setActiveLogisticsItem(item)}
          onOpenUpload={item => setActiveUploadItem(item)}
          onOpenInvoice={item => setActiveInvoiceItem(item)}
          onOpenAddNote={item => setActiveNoteItem(item)}
          onOpenBookVehicle={item => setActiveBookVehicleItem(item)}
        />
      </main>

      {/* Floating launcher / waffle button */}
      <FloatingWaffleButton />

      {/* Book Vehicle & Vendor Rate Comparison Modal */}
      {activeBookVehicleItem && (
        <BookVehicleModal
          item={activeBookVehicleItem}
          onClose={() => setActiveBookVehicleItem(null)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      {/* Tracking / Logistics Movement Modal */}
      {activeLogisticsItem && (
        <ViewLogisticsModal
          item={activeLogisticsItem}
          onClose={() => setActiveLogisticsItem(null)}
        />
      )}

      {/* Upload Document Modal */}
      {activeUploadItem && (
        <UploadDocModal
          item={activeUploadItem}
          onClose={() => setActiveUploadItem(null)}
        />
      )}

      {/* Invoice Modal */}
      {activeInvoiceItem && (
        <InvoiceModal
          item={activeInvoiceItem}
          onClose={() => setActiveInvoiceItem(null)}
        />
      )}

      {/* Add Logistics Note Modal */}
      {activeNoteItem && (
        <AddNoteModal
          item={activeNoteItem}
          onClose={() => setActiveNoteItem(null)}
          onSave={handleSaveNote}
        />
      )}
    </div>
  );
}
