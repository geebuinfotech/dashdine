import { X, Grid3x3, Users, TrendingUp, Home } from 'lucide-react';

interface Zone {
  id: string;
  name: string;
  icon: any;
  color: string;
  availableTables: number;
  totalTables: number;
}

interface ZoneSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectZone: (zoneId: string) => void;
}

export default function ZoneSelectionModal({ isOpen, onClose, onSelectZone }: ZoneSelectionModalProps) {
  if (!isOpen) return null;

  const zones: Zone[] = [
    {
      id: 'family-area',
      name: 'Family Area',
      icon: Users,
      color: '#F59E0B', // Saffron
      availableTables: 5,
      totalTables: 8
    },
    {
      id: 'main-area',
      name: 'Main Area',
      icon: Grid3x3,
      color: '#3B82F6', // Blue
      availableTables: 8,
      totalTables: 12
    },
    {
      id: 'upstairs',
      name: 'Upstairs',
      icon: TrendingUp,
      color: '#8B5CF6', // Purple
      availableTables: 4,
      totalTables: 6
    },
    {
      id: 'outdoor',
      name: 'Outdoor',
      icon: Home,
      color: '#10B981', // Green
      availableTables: 3,
      totalTables: 5
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
        {/* Header */}
        <div className="bg-white border-b border-dd-border p-4 sm:p-6 rounded-t-3xl flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-2xl font-bold text-dd-text mb-1">Select Dining Zone</h2>
            <p className="text-dd-muted">Choose a zone to view available tables</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors flex-shrink-0"
          >
            <X className="w-6 h-6 text-dd-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-2 gap-6">
            {zones.map((zone) => {
              const Icon = zone.icon;
              const availability = zone.availableTables / zone.totalTables;
              const isFullyBooked = zone.availableTables === 0;

              return (
                <button
                  key={zone.id}
                  onClick={() => {
                    if (!isFullyBooked) {
                      onSelectZone(zone.id);
                    }
                  }}
                  disabled={isFullyBooked}
                  className={`relative bg-white border-2 rounded-2xl p-6 transition-all ${
                    isFullyBooked
                      ? 'border-gray-200 opacity-50 cursor-not-allowed'
                      : 'border-dd-border hover:border-dd-saffron hover:shadow-xl cursor-pointer'
                  }`}
                  style={{ minHeight: '200px' }}
                >
                  {/* Icon */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${zone.color}15` }}
                  >
                    <Icon className="w-8 h-8" style={{ color: zone.color }} />
                  </div>

                  {/* Zone Name */}
                  <h3 className="text-xl font-bold text-dd-text mb-2">{zone.name}</h3>

                  {/* Availability */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-dd-muted">Available Tables</span>
                      <span
                        className="font-bold text-lg"
                        style={{
                          color: isFullyBooked ? '#EF4444' : availability > 0.5 ? '#10B981' : '#F59E0B'
                        }}
                      >
                        {zone.availableTables}/{zone.totalTables}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{
                          width: `${(availability * 100)}%`,
                          backgroundColor: isFullyBooked ? '#EF4444' : availability > 0.5 ? '#10B981' : '#F59E0B'
                        }}
                      />
                    </div>
                  </div>

                  {/* Fully Booked Badge */}
                  {isFullyBooked && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-red-500 text-white rounded-full text-xs font-bold whitespace-nowrap">
                        FULL
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Footer Info */}
          <div className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <p className="text-sm text-dd-text text-center">
              💡 <span className="font-semibold">Tip:</span> Select a zone to view available tables in that area
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
