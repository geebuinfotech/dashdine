import { X, FileText, Send, Play, CheckCircle, Flag, AlertCircle, Circle } from 'lucide-react';
import { useState } from 'react';

interface KDSTimelineDrawerProps {
  orderId: string;
  onClose: () => void;
}

export default function KDSTimelineDrawer({ orderId, onClose }: KDSTimelineDrawerProps) {
  const [selectedRound, setSelectedRound] = useState('all');
  const [showExceptionsOnly, setShowExceptionsOnly] = useState(false);

  const timelineEvents = [
    {
      id: '1',
      type: 'taken',
      label: 'Order taken',
      time: '7:42 PM',
      by: 'Waiter: Arun',
      icon: FileText,
      color: 'text-dd-info'
    },
    {
      id: '2',
      type: 'sent',
      label: 'Sent to kitchen',
      time: '7:43 PM',
      station: 'Kitchen',
      icon: Send,
      color: 'text-dd-saffron'
    },
    {
      id: '3',
      type: 'accepted',
      label: 'Accepted / In Prep',
      time: '7:44 PM',
      station: 'Kitchen',
      icon: Play,
      color: 'text-dd-warning'
    },
    {
      id: '4',
      type: 'ready',
      label: 'Ready',
      time: '7:58 PM',
      station: 'Kitchen',
      icon: CheckCircle,
      color: 'text-dd-success'
    },
    {
      id: '5',
      type: 'completed',
      label: 'Completed',
      time: '8:02 PM',
      station: 'Kitchen',
      icon: Flag,
      color: 'text-dd-navy'
    },
    {
      id: '6',
      type: 'taken',
      label: 'Order taken (KOT 2)',
      time: '7:52 PM',
      by: 'Waiter: Arun',
      icon: FileText,
      color: 'text-dd-info'
    },
    {
      id: '7',
      type: 'sent',
      label: 'Sent to kitchen (KOT 2)',
      time: '7:53 PM',
      station: 'Kitchen',
      icon: Send,
      color: 'text-dd-saffron'
    },
    {
      id: '8',
      type: 'accepted',
      label: 'Accepted / In Prep (KOT 2)',
      time: '7:54 PM',
      station: 'Kitchen',
      icon: Play,
      color: 'text-dd-warning'
    }
  ];

  const stations = [
    {
      name: 'Kitchen',
      status: 'online',
      currentStatus: 'In Prep',
      avgTime: '9m'
    },
    {
      name: 'Bar',
      status: 'online',
      currentStatus: 'Idle',
      avgTime: '5m'
    },
    {
      name: 'Dessert',
      status: 'offline',
      currentStatus: 'Offline',
      avgTime: '—'
    }
  ];

  const exceptions = [
    {
      id: '1',
      message: 'Item void requested — pending approval',
      time: '8:05 PM',
      severity: 'warning'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right KDSTimeline */}
      <div className="relative bg-white h-full w-full max-w-xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">KDS Timeline</h2>
              <p className="text-sm text-dd-muted">
                Order #{orderId} • Table T12
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5 text-dd-muted" />
            </button>
          </div>
        </div>

        {/* Drawer/Body */}
        <div className="p-4 sm:p-6 space-y-4 flex-1">
          {/* Card/RoundSelector */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Filter by Round</label>
                <select
                  value={selectedRound}
                  onChange={(e) => setSelectedRound(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron"
                >
                  <option value="all">All Rounds</option>
                  <option value="1">KOT 1</option>
                  <option value="2">KOT 2</option>
                  <option value="3">KOT 3</option>
                </select>
              </div>

              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-xl cursor-pointer">
                <span className="text-sm text-dd-text">Show only exceptions</span>
                <input
                  type="checkbox"
                  checked={showExceptionsOnly}
                  onChange={(e) => setShowExceptionsOnly(e.target.checked)}
                  className="w-10 h-6 appearance-none bg-gray-200 rounded-full relative cursor-pointer transition-colors checked:bg-dd-saffron
                    before:absolute before:w-4 before:h-4 before:bg-white before:rounded-full before:top-1 before:left-1 before:transition-transform
                    checked:before:translate-x-4"
                />
              </label>
            </div>
          </div>

          {/* Card/Timeline */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Timeline</h3>
            
            {/* Timeline/List */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-dd-border" />
              
              <div className="space-y-4">
                {timelineEvents.map((event, idx) => {
                  const Icon = event.icon;
                  return (
                    <div key={event.id} className="relative flex gap-4">
                      {/* Icon */}
                      <div className={`relative z-10 w-10 h-10 rounded-full bg-white border-2 border-dd-border flex items-center justify-center flex-shrink-0 ${event.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1 pb-4 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <div className="text-sm text-dd-text font-medium">{event.label}</div>
                          <div className="text-xs text-dd-muted">{event.time}</div>
                        </div>
                        {event.by && (
                          <div className="text-xs text-dd-muted">{event.by}</div>
                        )}
                        {event.station && (
                          <div className="mt-1">
                            <span className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs font-medium whitespace-nowrap">
                              {event.station}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card/StationStatus */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-4">Stations</h3>
            <div className="space-y-3">
              {stations.map((station) => (
                <div key={station.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl max-sm:flex-wrap gap-y-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      station.status === 'online' ? 'bg-dd-success' : 'bg-dd-muted'
                    }`} />
                    <span className="text-sm text-dd-text font-medium">{station.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium ${
                      station.currentStatus === 'In Prep'
                        ? 'bg-dd-warning/10 text-dd-warning'
                        : station.currentStatus === 'Idle'
                        ? 'bg-gray-100 text-dd-muted'
                        : 'bg-dd-danger/10 text-dd-danger'
                    }`}>
                      {station.currentStatus}
                    </span>
                    <span className="text-xs text-dd-muted">Avg: {station.avgTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card/Exceptions */}
          {exceptions.length > 0 && (
            <div className="bg-dd-warning/5 border border-dd-warning/20 rounded-2xl p-4">
              <h3 className="text-dd-text font-medium mb-3">Exceptions</h3>
              <div className="space-y-2">
                {exceptions.map((exception) => (
                  <div key={exception.id} className="flex items-start gap-2 p-3 bg-white rounded-xl">
                    <AlertCircle className="w-4 h-4 text-dd-warning flex-shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-dd-text">{exception.message}</div>
                      <div className="text-xs text-dd-muted mt-1">{exception.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Info Card */}
          <div className="bg-dd-info/5 border border-dd-info/20 rounded-xl p-4">
            <h4 className="text-sm text-dd-text font-medium mb-3">Timeline Legend</h4>
            <div className="space-y-2 text-xs text-dd-muted">
              <div className="flex items-center gap-2">
                <FileText className="w-3 h-3 text-dd-info" />
                <span>Order taken and recorded</span>
              </div>
              <div className="flex items-center gap-2">
                <Send className="w-3 h-3 text-dd-saffron" />
                <span>Sent to kitchen display</span>
              </div>
              <div className="flex items-center gap-2">
                <Play className="w-3 h-3 text-dd-warning" />
                <span>Chef accepted and started preparation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-dd-success" />
                <span>Items ready for service</span>
              </div>
              <div className="flex items-center gap-2">
                <Flag className="w-3 h-3 text-dd-navy" />
                <span>Round completed and served</span>
              </div>
            </div>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
