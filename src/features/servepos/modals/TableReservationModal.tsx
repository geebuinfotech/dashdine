import { useState } from 'react';
import { X, Calendar, Clock, User, Phone, Users, Mail } from 'lucide-react';

interface TableReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reservation: any) => void;
}

export default function TableReservationModal({ isOpen, onClose, onConfirm }: TableReservationModalProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    guests: 2,
    date: '',
    time: '',
    table: '',
    floor: 'Floor 1',
    specialRequests: ''
  });

  if (!isOpen) return null;

  const handleSubmit = () => {
    onConfirm(formData);
    onClose();
    // Reset form
    setFormData({
      customerName: '',
      phone: '',
      email: '',
      guests: 2,
      date: '',
      time: '',
      table: '',
      floor: 'Floor 1',
      specialRequests: ''
    });
  };

  const floors = ['Floor 1', 'Floor 2', 'Terrace', 'VIP'];
  const tables = ['T01', 'T02', 'T03', 'T04', 'T05', 'T06', 'T07', 'T08', 'T09', 'T10', 'T11', 'T12'];
  const timeSlots = [
    '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
    '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM',
    '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
    '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM'
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-dd-border gap-x-4 gap-y-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-dd-saffron/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-5 h-5 text-dd-saffron" />
            </div>
            <div>
              <h2 className="text-xl text-dd-text">Table Reservation</h2>
              <p className="text-sm text-dd-muted">Book a table for dine-in</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-dd-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Left Column - Customer Details */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-dd-text mb-4">Customer Information</h3>
                
                <div className="space-y-4">
                  {/* Customer Name */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Customer Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                      <input
                        type="text"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        placeholder="Enter customer name"
                        className="w-full pl-10 pr-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+971 50 123 4567"
                        className="w-full pl-10 pr-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Email (Optional)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="customer@email.com"
                        className="w-full pl-10 pr-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>

                  {/* Number of Guests */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Number of Guests *
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                      <input
                        type="number"
                        min="1"
                        max="20"
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 1 })}
                        className="w-full pl-10 pr-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Reservation Details */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-dd-text mb-4">Reservation Details</h3>
                
                <div className="space-y-4">
                  {/* Date */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                      />
                    </div>
                  </div>

                  {/* Time */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Time *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dd-muted" />
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full pl-10 pr-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron appearance-none"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Floor */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Floor *
                    </label>
                    <select
                      value={formData.floor}
                      onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
                      className="w-full px-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      {floors.map((floor) => (
                        <option key={floor} value={floor}>{floor}</option>
                      ))}
                    </select>
                  </div>

                  {/* Table */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Table (Optional)
                    </label>
                    <select
                      value={formData.table}
                      onChange={(e) => setFormData({ ...formData, table: e.target.value })}
                      className="w-full px-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                    >
                      <option value="">Auto-assign</option>
                      {tables.map((table) => (
                        <option key={table} value={table}>{table}</option>
                      ))}
                    </select>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="text-sm text-dd-muted block mb-2">
                      Special Requests
                    </label>
                    <textarea
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      placeholder="Dietary requirements, celebrations, etc."
                      rows={3}
                      className="w-full px-3 py-2 border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          {formData.customerName && formData.date && formData.time && (
            <div className="mt-6 bg-gradient-to-br from-dd-saffron/10 to-dd-saffron/5 p-4 rounded-xl border border-dd-saffron/20">
              <p className="text-sm text-dd-muted mb-2">Reservation Summary</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-dd-muted">Guest</p>
                  <p className="text-sm text-dd-text font-medium">{formData.customerName}</p>
                </div>
                <div>
                  <p className="text-xs text-dd-muted">Contact</p>
                  <p className="text-sm text-dd-text font-medium">{formData.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-dd-muted">Date & Time</p>
                  <p className="text-sm text-dd-text font-medium">{formData.date} at {formData.time}</p>
                </div>
                <div>
                  <p className="text-xs text-dd-muted">Location</p>
                  <p className="text-sm text-dd-text font-medium">
                    {formData.table || 'Auto'} • {formData.floor}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 bg-gray-50 border-t border-dd-border flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="text-sm text-dd-muted">
            * Required fields
          </div>
          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-dd-border rounded-xl hover:bg-white transition-colors text-dd-text whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={!formData.customerName || !formData.phone || !formData.date || !formData.time}
              className="px-6 py-2 bg-dd-saffron text-dd-navy rounded-xl hover:bg-[#e6940a] transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Confirm Reservation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
