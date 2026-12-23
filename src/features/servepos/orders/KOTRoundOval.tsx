import { Printer, MoreVertical, Lock, Edit2, Trash2 } from 'lucide-react';

interface KOTRoundOvalProps {
  roundNumber: number;
  status: 'draft' | 'sent' | 'in-prep' | 'ready' | 'completed';
  takenAt?: string;
  waiter?: string;
  sentAt?: string;
  completedAt?: string;
  items: Array<{
    id: string;
    qty: number;
    name: string;
    modifiers?: string[];
    note?: string;
    status: 'draft' | 'sent' | 'cooking' | 'ready' | 'served' | 'voided';
    isLocked: boolean;
  }>;
  onQtyChange?: (itemId: string, newQty: number) => void;
  onEditItem?: (itemId: string) => void;
  onDeleteItem?: (itemId: string) => void;
  onRequestVoid?: (itemId: string) => void;
  onReprint?: () => void;
}

export default function KOTRoundOval({
  roundNumber,
  status,
  takenAt,
  waiter,
  sentAt,
  completedAt,
  items,
  onQtyChange,
  onEditItem,
  onDeleteItem,
  onRequestVoid,
  onReprint
}: KOTRoundOvalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-dd-muted';
      case 'sent':
        return 'bg-dd-info/10 text-dd-info';
      case 'in-prep':
        return 'bg-dd-warning/10 text-dd-warning';
      case 'ready':
        return 'bg-dd-success/10 text-dd-success';
      case 'completed':
        return 'bg-dd-navy/10 text-dd-navy';
      case 'cooking':
        return 'bg-dd-warning/10 text-dd-warning';
      case 'served':
        return 'bg-dd-success/10 text-dd-success';
      case 'voided':
        return 'bg-dd-danger/10 text-dd-danger';
      default:
        return 'bg-gray-100 text-dd-muted';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'draft':
        return 'Draft';
      case 'sent':
        return 'Sent';
      case 'in-prep':
        return 'In Prep';
      case 'ready':
        return 'Ready';
      case 'completed':
        return 'Completed';
      case 'cooking':
        return 'Cooking';
      case 'served':
        return 'Served';
      case 'voided':
        return 'Voided';
      default:
        return status;
    }
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-dd-border p-4">
      {/* Round/Header */}
      <div className="flex items-center justify-between mb-4 max-2xl:flex-wrap gap-y-2">
        {/* Left/Badge */}
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 bg-dd-navy text-white rounded-full text-sm font-semibold">
            KOT {roundNumber}
          </span>
          
          {/* Middle/Meta */}
          {takenAt && (
            <div className="flex items-center gap-2 text-sm text-dd-muted">
              <span>Taken {takenAt}</span>
              {waiter && (
                <>
                  <span className="w-1 h-1 bg-dd-muted rounded-full" />
                  <span>Waiter: {waiter}</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Right/StatusTools */}
        <div className="flex items-center gap-2 max-2xl:flex-wrap">
          <span className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
            {getStatusLabel(status)}
          </span>
          {onReprint && status !== 'draft' && (
            <button
              onClick={onReprint}
              className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Printer className="w-4 h-4 text-dd-muted" />
            </button>
          )}
          <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <MoreVertical className="w-4 h-4 text-dd-muted" />
          </button>
        </div>
      </div>

      {/* Round/Items */}
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
              item.isLocked ? 'bg-gray-50' : 'bg-white border border-dd-border'
            }`}
            style={{ minHeight: '56px' }}
          >
            {/* Left/Qty */}
            <div className="flex-shrink-0">
              {item.isLocked || !onQtyChange ? (
                <div className="w-12 h-10 flex items-center justify-center bg-dd-navy/10 text-dd-navy rounded-lg font-semibold">
                  {item.qty}
                </div>
              ) : (
                <div className="flex items-center gap-1 bg-white border border-dd-border rounded-lg overflow-hidden max-2xl:flex-wrap">
                  <button
                    onClick={() => onQtyChange(item.id, Math.max(0, item.qty - 1))}
                    className="w-8 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-dd-muted"
                  >
                    −
                  </button>
                  <div className="w-8 h-10 flex items-center justify-center font-semibold text-dd-text border-x border-dd-border">
                    {item.qty}
                  </div>
                  <button
                    onClick={() => onQtyChange(item.id, item.qty + 1)}
                    className="w-8 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-dd-muted"
                  >
                    +
                  </button>
                </div>
              )}
            </div>

            {/* Middle/ItemInfo */}
            <div className="flex-1 min-w-0">
              <div className="text-sm text-dd-text font-medium mb-1">{item.name}</div>
              
              {/* Wrap/ModifierChips */}
              {item.modifiers && item.modifiers.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-1">
                  {item.modifiers.map((modifier, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 bg-dd-info/10 text-dd-info rounded text-xs whitespace-nowrap"
                    >
                      {modifier}
                    </span>
                  ))}
                </div>
              )}

              {/* T/Note */}
              {item.note && (
                <div className="text-xs text-dd-muted italic">Note: {item.note}</div>
              )}
            </div>

            {/* Right/ItemStatusActions */}
            <div className="flex items-center gap-2 flex-shrink-0 max-2xl:flex-wrap">
              <span className={`whitespace-nowrap px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(item.status)}`}>
                {getStatusLabel(item.status)}
              </span>

              {item.isLocked ? (
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-dd-warning" />
                  {onRequestVoid && item.status !== 'voided' && (
                    <button
                      onClick={() => onRequestVoid(item.id)}
                      className="text-xs text-dd-saffron hover:underline"
                    >
                      Request Void
                    </button>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-1 max-2xl:flex-wrap">
                  {onEditItem && (
                    <button
                      onClick={() => onEditItem(item.id)}
                      className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-dd-muted" />
                    </button>
                  )}
                  {onDeleteItem && (
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="p-1.5 hover:bg-dd-danger/10 rounded transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-dd-danger" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Round/Footer */}
      {(sentAt || completedAt) && (
        <div className="mt-4 pt-3 border-t border-dd-border flex items-center gap-2 text-xs text-dd-muted">
          {sentAt && (
            <>
              <span>Sent at {sentAt}</span>
              {completedAt && <span className="w-1 h-1 bg-dd-muted rounded-full" />}
            </>
          )}
          {completedAt && <span>Completed at {completedAt}</span>}
        </div>
      )}
    </div>
  );
}
