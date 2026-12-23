import { X, Circle, RefreshCw } from 'lucide-react';

interface KDSLivePreviewDrawerProps {
  onClose: () => void;
}

export default function KDSLivePreviewDrawer({ onClose }: KDSLivePreviewDrawerProps) {
  const tickets = [
    {
      col: 1,
      id: 'T12',
      time: '06:22',
      priority: 'Normal',
      status: 'amber',
      items: [
        { name: 'Margherita Pizza', qty: 2, mods: ['No Onions', 'Extra Cheese'] },
        { name: 'Caesar Salad', qty: 1, mods: [] }
      ]
    },
    {
      col: 1,
      id: 'T15',
      time: '03:45',
      priority: 'High',
      status: 'normal',
      items: [
        { name: 'Burger Deluxe', qty: 1, mods: ['Medium', 'No Pickle'] }
      ]
    },
    {
      col: 2,
      id: 'T08',
      time: '12:18',
      priority: 'Normal',
      status: 'red',
      items: [
        { name: 'Pasta Alfredo', qty: 2, mods: [] },
        { name: 'Garlic Bread', qty: 1, mods: [] },
        { name: 'Tiramisu', qty: 1, mods: [] }
      ]
    },
    {
      col: 2,
      id: 'T14',
      time: '05:12',
      priority: 'Normal',
      status: 'amber',
      items: [
        { name: 'Chicken Wings', qty: 12, mods: ['Spicy'] }
      ]
    },
    {
      col: 3,
      id: 'T11',
      time: '07:30',
      priority: 'Normal',
      status: 'amber',
      items: [
        { name: 'Steak Medium Rare', qty: 1, mods: ['Side: Fries'] },
        { name: 'Grilled Salmon', qty: 1, mods: ['Side: Rice'] }
      ]
    }
  ];

  const devices = [
    { id: 'dev-1', name: 'Kitchen TV 01', status: 'online', lastSeen: 'Now' },
    { id: 'dev-2', name: 'Kitchen Tablet 02', status: 'offline', lastSeen: '12m ago' }
  ];

  const groupedTickets = {
    1: tickets.filter(t => t.col === 1),
    2: tickets.filter(t => t.col === 2),
    3: tickets.filter(t => t.col === 3)
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end">
      {/* Overlay/Dim */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      {/* Drawer/Right LivePreview */}
      <div className="relative bg-white h-full w-full max-w-3xl shadow-2xl overflow-y-auto flex flex-col">
        {/* Drawer/Header */}
        <div className="sticky top-0 bg-white border-b border-dd-border px-4 sm:px-6 py-4 z-10 flex-shrink-0">
          <div className="flex items-start justify-between mb-2 gap-x-4 gap-y-2">
            <div className="min-w-0">
              <h2 className="text-lg text-dd-text font-semibold">KDS Live Preview</h2>
              <p className="text-sm text-dd-muted">
                Kitchen Main • 3 columns • Aging thresholds active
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
          {/* Card/PreviewControls */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Preview Controls</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div>
                <label className="block text-sm text-dd-muted mb-2">Screen</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Kitchen Main</option>
                  <option>Bar</option>
                  <option>Expo</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-dd-muted mb-2">Sample Mode</label>
                <select className="w-full px-3 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text focus:outline-none focus:ring-2 focus:ring-dd-saffron">
                  <option>Dine-In</option>
                  <option>Delivery</option>
                  <option>Online</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-dd-border text-dd-saffron focus:ring-2 focus:ring-dd-saffron"
                />
                <span className="text-sm text-dd-text">Show Modifiers</span>
              </label>
              <button className="ml-auto px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <span>Simulate Ticket</span>
              </button>
              <button className="px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors flex items-center gap-2 whitespace-nowrap">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>

          {/* Card/TicketsMock */}
          <div className="bg-gray-900 rounded-2xl p-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[1, 2, 3].map((colNum) => (
                <div key={colNum} className="space-y-3">
                  {/* Column header */}
                  <div className="text-center text-white/60 text-xs font-medium mb-2">
                    Column {colNum}
                  </div>

                  {/* Tickets in this column */}
                  {groupedTickets[colNum as keyof typeof groupedTickets]?.map((ticket) => (
                    <div
                      key={ticket.id}
                      className={`bg-white rounded-lg p-3 border-2 ${
                        ticket.status === 'red'
                          ? 'border-dd-danger animate-pulse'
                          : ticket.status === 'amber'
                          ? 'border-dd-warning'
                          : 'border-gray-200'
                      }`}
                    >
                      {/* Ticket/Header */}
                      <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-200 max-sm:flex-wrap gap-y-2">
                        <span className="text-sm font-bold text-dd-text">{ticket.id}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-bold ${
                            ticket.status === 'red'
                              ? 'text-dd-danger'
                              : ticket.status === 'amber'
                              ? 'text-dd-warning'
                              : 'text-dd-text'
                          }`}>
                            {ticket.time}
                          </span>
                          {ticket.priority === 'High' && (
                            <span className="px-1.5 py-0.5 bg-dd-danger/10 text-dd-danger rounded text-xs font-medium whitespace-nowrap">
                              ⚡
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Ticket/Items */}
                      <div className="space-y-2 mb-3">
                        {ticket.items.map((item, idx) => (
                          <div key={idx}>
                            <div className="text-sm text-dd-text font-medium">
                              {item.qty}x {item.name}
                            </div>
                            {item.mods.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-1">
                                {item.mods.map((mod, modIdx) => (
                                  <span
                                    key={modIdx}
                                    className="px-1.5 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs whitespace-nowrap"
                                  >
                                    {mod}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Ticket/Actions */}
                      <div className="flex items-center gap-2 pt-2 border-t border-gray-200 max-sm:flex-wrap">
                        <button className="flex-1 px-2 py-1.5 bg-dd-success text-white rounded text-xs font-medium hover:bg-green-700 transition-colors whitespace-nowrap">
                          Bump
                        </button>
                        <button className="flex-1 px-2 py-1.5 bg-gray-200 text-dd-text rounded text-xs font-medium hover:bg-gray-300 transition-colors whitespace-nowrap">
                          Hold
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Card/DeviceStatus */}
          <div className="bg-white rounded-2xl border border-dd-border p-4">
            <h3 className="text-dd-text font-medium mb-3">Devices</h3>
            <div className="space-y-2 mb-3">
              {devices.map((device) => (
                <div
                  key={device.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <Circle
                    className={`w-2 h-2 ${
                      device.status === 'online'
                        ? 'fill-dd-success text-dd-success'
                        : 'fill-dd-danger text-dd-danger'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-dd-text font-medium">{device.name}</div>
                    <div className="text-xs text-dd-muted">
                      {device.status === 'online' ? 'Online' : 'Offline'} • last seen {device.lastSeen}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full px-4 py-2 bg-white border border-dd-border rounded-xl text-sm text-dd-text hover:bg-gray-50 transition-colors">
              Open Pair Device
            </button>
          </div>
        </div>

        {/* Drawer/Footer */}
        <div className="sticky bottom-0 bg-white border-t border-dd-border px-4 sm:px-6 py-4 flex items-center justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-dd-border rounded-xl text-dd-text hover:bg-gray-50 transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
