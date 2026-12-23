import React, { useState } from 'react';
import {
  Clock,
  MoreVertical,
  AlertCircle,
  Play,
  CheckCircle,
  Check,
  Undo,
  Flag,
  MessageSquare,
  Printer,
  Pause,
  XCircle,
  Ban
} from 'lucide-react';

type DensityMode = 'compact' | 'comfortable' | 'large';
type SLAStatus = 'on-time' | 'at-risk' | 'late';
type OrderType = 'dine-in' | 'takeaway' | 'delivery' | 'online';
type StationDisplayMode = 'show-only-mine' | 'full-ticket-highlighted';
type ItemStatus = 'normal' | 'needs-approval' | 'approved-removed' | 'approved-substituted' | 'rejected';

interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  modifiers: string[];
  allergens?: string[];
  completed?: boolean;
  station?: string; // 'HOT' | 'COLD' | 'GRILL' | 'BAR' | 'DESSERT'
  status?: ItemStatus;
  unavailableReason?: string;
  substitution?: string;
}

interface StationSummary {
  station: string;
  count: number;
  ready: number;
}

interface Order {
  id: string;
  orderNumber: string;
  type: OrderType;
  channel?: string;
  table?: string;
  token?: string;
  status: string;
  items: OrderItem[];
  priority?: boolean;
  notes?: string;
  otherStations?: StationSummary[];
}

interface BreakpointConfig {
  cardPadding: string;
  minHeight: {
    s: string;
    m: string;
    l: string;
  };
  headerHeight: string;
  timerWidth: string;
  actionHeight: string;
  typography: {
    header: string;
    headerLineHeight: string;
    metaChip: string;
    metaLineHeight: string;
    timer: string;
    timerLineHeight: string;
    itemText: string;
    itemLineHeight: string;
    modifierText: string;
    modifierLineHeight: string;
  };
  itemBlock: {
    itemRowHeight: string;
    modifierRowHeight: string;
    maxVisibleLines: {
      s: number;
      m: number;
      l: number;
    };
  };
}

interface KitchViewCardProps {
  order: Order;
  density: DensityMode;
  isFocused: boolean;
  slaStatus: SLAStatus;
  elapsedTime: string;
  currentStation?: string; // Current kitchen station (e.g., 'HOT', 'GRILL')
  stationDisplayMode?: StationDisplayMode;
  onFocus: () => void;
  onStart?: () => void;
  onReady?: () => void;
  onBump?: () => void;
  onRecall?: () => void;
  onItemNotAvailable?: (itemId: string) => void;
  on86Item?: (itemId: string) => void;
  getOrderTypeIcon: (type: OrderType) => React.ReactNode;
}

export default function KitchViewCard({
  order,
  density,
  isFocused,
  slaStatus,
  elapsedTime,
  currentStation,
  stationDisplayMode = 'show-only-mine',
  onFocus,
  onStart,
  onReady,
  onBump,
  onRecall,
  onItemNotAvailable,
  on86Item,
  getOrderTypeIcon
}: KitchViewCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [activeItemMenu, setActiveItemMenu] = useState<string | null>(null);

  // Exact density configurations per specs
  const densityConfig: Record<DensityMode, BreakpointConfig> = {
    compact: {
      cardPadding: 'p-[10px]',
      minHeight: {
        s: 'kds-s:min-h-[118px]',
        m: 'kds-m:min-h-[124px]',
        l: 'kds-l:min-h-[132px]'
      },
      headerHeight: 'min-h-[24px]',
      timerWidth: 'w-[78px]',
      actionHeight: 'h-[44px]',
      typography: {
        header: 'text-[14px]',
        headerLineHeight: 'leading-[18px]',
        metaChip: 'text-[12px]',
        metaLineHeight: 'leading-[16px]',
        timer: 'text-[20px]',
        timerLineHeight: 'leading-[22px]',
        itemText: 'text-[13px]',
        itemLineHeight: 'leading-[16px]',
        modifierText: 'text-[12px]',
        modifierLineHeight: 'leading-[14px]'
      },
      itemBlock: {
        itemRowHeight: 'h-[18px]',
        modifierRowHeight: 'h-[16px]',
        maxVisibleLines: { s: 6, m: 7, l: 7 }
      }
    },
    comfortable: {
      cardPadding: 'p-[14px]',
      minHeight: {
        s: 'kds-s:min-h-[152px]',
        m: 'kds-m:min-h-[168px]',
        l: 'kds-l:min-h-[176px]'
      },
      headerHeight: 'min-h-[28px]',
      timerWidth: 'w-[92px]',
      actionHeight: 'h-[48px]',
      typography: {
        header: 'text-[16px]',
        headerLineHeight: 'leading-[20px]',
        metaChip: 'text-[13px]',
        metaLineHeight: 'leading-[16px]',
        timer: 'text-[24px]',
        timerLineHeight: 'leading-[26px]',
        itemText: 'text-[14px]',
        itemLineHeight: 'leading-[18px]',
        modifierText: 'text-[12px]',
        modifierLineHeight: 'leading-[16px]'
      },
      itemBlock: {
        itemRowHeight: 'h-[22px]',
        modifierRowHeight: 'h-[18px]',
        maxVisibleLines: { s: 5, m: 6, l: 6 }
      }
    },
    large: {
      cardPadding: 'p-[18px]',
      minHeight: {
        s: 'kds-s:min-h-[200px]',
        m: 'kds-m:min-h-[220px]',
        l: 'kds-l:min-h-[236px]'
      },
      headerHeight: 'min-h-[32px]',
      timerWidth: 'w-[112px]',
      actionHeight: 'h-[52px]',
      typography: {
        header: 'text-[18px]',
        headerLineHeight: 'leading-[24px]',
        metaChip: 'text-[14px]',
        metaLineHeight: 'leading-[18px]',
        timer: 'text-[32px]',
        timerLineHeight: 'leading-[34px]',
        itemText: 'text-[16px]',
        itemLineHeight: 'leading-[22px]',
        modifierText: 'text-[14px]',
        modifierLineHeight: 'leading-[18px]'
      },
      itemBlock: {
        itemRowHeight: 'h-[28px]',
        modifierRowHeight: 'h-[22px]',
        maxVisibleLines: { s: 4, m: 5, l: 5 }
      }
    }
  };

  const config = densityConfig[density];

  // Determine current breakpoint (would be from a hook in production)
  const getBreakpoint = (): 's' | 'm' | 'l' => {
    if (typeof window === 'undefined') return 'm';
    const w = window.innerWidth;
    if (w >= 1920) return 'l';
    if (w >= 1367) return 'm';
    return 's';
  };

  const breakpoint = getBreakpoint();
  const maxVisibleLines = config.itemBlock.maxVisibleLines[breakpoint];

  // Station routing logic
  const getVisibleItems = () => {
    if (!currentStation || stationDisplayMode === 'full-ticket-highlighted') {
      return order.items;
    }
    
    // Show only items for this station
    return order.items.filter(item => item.station === currentStation);
  };

  const isItemActionable = (item: OrderItem): boolean => {
    if (stationDisplayMode === 'show-only-mine') return true;
    if (!currentStation) return true;
    return item.station === currentStation;
  };

  const visibleItems = getVisibleItems();
  const displayItems = isExpanded ? visibleItems : visibleItems.slice(0, maxVisibleLines);
  const hasMore = visibleItems.length > maxVisibleLines;

  // SLA styling
  const getSLAChipStyle = () => {
    switch (slaStatus) {
      case 'late':
        return 'bg-red-600 text-white';
      case 'at-risk':
        return 'bg-[#F59E0B] text-dd-navy';
      default:
        return 'bg-gray-600 text-gray-200';
    }
  };

  const getSLALabel = () => {
    switch (slaStatus) {
      case 'late': return 'LATE';
      case 'at-risk': return 'RISK';
      default: return 'OK';
    }
  };

  const getCardGlow = () => {
    if (isFocused) return 'ring-2 ring-[#F59E0B]';
    if (slaStatus === 'late') return 'ring-1 ring-red-500/30';
    if (slaStatus === 'at-risk') return 'ring-1 ring-[#F59E0B]/30';
    return '';
  };

  // Item status badge
  const getItemStatusBadge = (item: OrderItem) => {
    if (!item.status || item.status === 'normal') return null;
    
    const badges = {
      'needs-approval': { text: 'Awaiting Approval', color: 'bg-[#F59E0B] text-dd-navy' },
      'approved-removed': { text: 'Removed', color: 'bg-gray-600 text-white' },
      'approved-substituted': { text: 'Substituted', color: 'bg-blue-600 text-white' },
      'rejected': { text: 'Rejected', color: 'bg-red-600 text-white' }
    };

    const badge = badges[item.status];
    if (!badge) return null;

    return (
      <span className={`${config.typography.modifierText} ${config.typography.modifierLineHeight} px-1.5 py-0.5 rounded ${badge.color} font-semibold`}>
        {badge.text}
      </span>
    );
  };

  // Action buttons based on status
  const renderActions = () => {
    const baseButtonClass = `${config.actionHeight} px-4 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 min-w-[44px] touch-manipulation`;
    const primaryClass = `${baseButtonClass} bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy`;
    const secondaryClass = `${baseButtonClass} bg-gray-700 hover:bg-gray-600 text-white`;

    const iconSize = density === 'large' ? 'w-5 h-5' : 'w-4 h-4';

    if (order.status === 'new') {
      return (
        <button onClick={onStart} className={primaryClass}>
          <Play className={iconSize} />
          {density !== 'compact' && <span>START</span>}
        </button>
      );
    }

    if (order.status === 'prep') {
      return (
        <button onClick={onReady} className={primaryClass}>
          <CheckCircle className={iconSize} />
          {density !== 'compact' && <span>READY</span>}
        </button>
      );
    }

    if (order.status === 'ready') {
      return (
        <button onClick={onBump} className={primaryClass}>
          <Check className={iconSize} />
          {density !== 'compact' && <span>BUMP</span>}
        </button>
      );
    }

    if (order.status === 'done') {
      return (
        <button onClick={onRecall} className={secondaryClass}>
          <Undo className={iconSize} />
          {density !== 'compact' && <span>RECALL</span>}
        </button>
      );
    }

    return null;
  };

  return (
    <div
      onClick={onFocus}
      className={`
        bg-[#111C33] rounded-[14px] 
        ${config.cardPadding} 
        ${config.minHeight.s} ${config.minHeight.m} ${config.minHeight.l}
        ${getCardGlow()} 
        transition-all cursor-pointer relative
      `}
    >
      {/* Priority Flag */}
      {order.priority && (
        <div className="absolute top-2 right-2 z-10">
          <Flag className="w-4 h-4 text-red-500 fill-red-500" />
        </div>
      )}

      {/* Header Strip */}
      <div className={`flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-3 ${config.headerHeight}`}>
        {/* Left: Order # + Type Icon */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="p-1.5 bg-[#0B1220] rounded flex-shrink-0">
            {getOrderTypeIcon(order.type)}
          </div>
          <span className={`${config.typography.header} ${config.typography.headerLineHeight} font-bold text-white flex-shrink-0`}>
            {order.orderNumber}
          </span>
        </div>

        {/* Middle: Table/Token + Channel */}
        <div className="flex-1 flex flex-col items-center justify-center min-w-fit">
          {order.table && (
            <div className={`${config.typography.header} ${config.typography.headerLineHeight} font-bold text-[#F59E0B]`}>
              {order.table}
            </div>
          )}
          {order.token && (
            <div className={`${config.typography.header} ${config.typography.headerLineHeight} font-bold text-[#F59E0B]`}>
              {order.token}
            </div>
          )}
          {order.channel && (
            <div className={`${config.typography.metaChip} ${config.typography.metaLineHeight} text-gray-400 bg-[#0B1220] px-2 py-0.5 rounded mt-0.5`}>
              {order.channel}
            </div>
          )}
        </div>

        {/* Right: Timer + SLA */}
        <div className={`flex flex-col items-end gap-1 ${config.timerWidth} flex-shrink-0`}>
          <div className={`${config.typography.timer} ${config.typography.timerLineHeight} font-mono font-bold text-white`}>
            {elapsedTime}
          </div>
          <div className={`${config.typography.metaChip} px-2 py-0.5 rounded font-bold ${getSLAChipStyle()}`}>
            {getSLALabel()}
          </div>
        </div>
      </div>

      {/* Other Stations Summary (Station-Focused Mode) */}
      {stationDisplayMode === 'show-only-mine' && order.otherStations && order.otherStations.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {order.otherStations.map(station => (
            <div
              key={station.station}
              className={`${config.typography.metaChip} ${config.typography.metaLineHeight} px-2 py-1 bg-[#0B1220] text-gray-400 rounded`}
            >
              <span className="font-semibold">{station.station}:</span> {station.ready}/{station.count}
            </div>
          ))}
        </div>
      )}

      {/* Items Block */}
      <div className="mb-3 space-y-1 flex-1">
        {displayItems.map(item => {
          const actionable = isItemActionable(item);
          const itemOpacity = !actionable && stationDisplayMode === 'full-ticket-highlighted' ? 'opacity-55' : '';

          return (
            <div key={item.id} className={`flex flex-col gap-0.5 ${itemOpacity}`}>
              {/* Item row */}
              <div className={`${config.itemBlock.itemRowHeight} flex items-center gap-2`}>
                {/* Checkbox (for prep tracking) */}
                {order.status === 'prep' && actionable && (
                  <div className={`w-4 h-4 flex-shrink-0 rounded border-2 flex items-center justify-center ${
                    item.completed ? 'bg-green-500 border-green-500' : 'border-gray-500'
                  }`}>
                    {item.completed && <Check className="w-3 h-3 text-white" />}
                  </div>
                )}

                {/* Item text */}
                <div className="flex-1 flex items-center gap-1.5 min-w-0 max-sm:flex-wrap">
                  <span className={`${config.typography.itemText} ${config.typography.itemLineHeight} font-semibold text-[#F59E0B] flex-shrink-0`}>
                    {item.quantity}×
                  </span>
                  <span className={`${config.typography.itemText} ${config.typography.itemLineHeight} text-white truncate ${item.completed ? 'line-through opacity-60' : ''}`}>
                    {item.name}
                  </span>
                  
                  {/* Station badge (Full Ticket Mode) */}
                  {stationDisplayMode === 'full-ticket-highlighted' && item.station && (
                    <span className={`${config.typography.metaChip} px-1.5 py-0.5 bg-gray-700 text-gray-300 rounded font-semibold flex-shrink-0`}>
                      {item.station}
                    </span>
                  )}

                  {/* Status badge */}
                  {getItemStatusBadge(item)}
                </div>

                {/* Item menu (3-dot) */}
                {actionable && (order.status === 'prep' || order.status === 'new') && (
                  <div className="relative flex-shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveItemMenu(activeItemMenu === item.id ? null : item.id);
                      }}
                      className="p-1 hover:bg-[#0B1220] rounded transition-colors"
                    >
                      <MoreVertical className="w-3 h-3 text-gray-400" />
                    </button>

                    {activeItemMenu === item.id && (
                      <>
                        <div
                          className="fixed inset-0 z-20"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveItemMenu(null);
                          }}
                        />
                        <div className="absolute right-0 top-full mt-1 bg-[#1E293B] border border-[#334155] rounded-lg shadow-xl z-30 w-56 overflow-hidden">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onItemNotAvailable?.(item.id);
                              setActiveItemMenu(null);
                            }}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-[#334155] flex items-center gap-2 text-white"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Not available (this order)
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              on86Item?.(item.id);
                              setActiveItemMenu(null);
                            }}
                            className="w-full px-3 py-2 text-left text-sm hover:bg-[#334155] flex items-center gap-2 text-white"
                          >
                            <Ban className="w-3.5 h-3.5" />
                            86 / Mark Unavailable
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Modifiers */}
              {item.modifiers.length > 0 && (density !== 'compact' || isExpanded) && (
                <div className={`${config.itemBlock.modifierRowHeight} flex items-center ml-6`}>
                  <span className={`${config.typography.modifierText} ${config.typography.modifierLineHeight} text-gray-400 truncate`}>
                    {item.modifiers.join(', ')}
                  </span>
                </div>
              )}

              {/* Allergens */}
              {item.allergens && item.allergens.length > 0 && density !== 'compact' && (
                <div className="flex gap-1 ml-6">
                  {item.allergens.map(allergen => (
                    <span
                      key={allergen}
                      className={`${config.typography.modifierText} px-1.5 py-0.5 bg-red-600 text-white rounded uppercase font-bold`}
                    >
                      {allergen.substring(0, 3)}
                    </span>
                  ))}
                </div>
              )}

              {/* Unavailable reason / substitution info */}
              {item.status && item.status !== 'normal' && item.unavailableReason && (
                <div className={`ml-6 ${config.typography.modifierText} ${config.typography.modifierLineHeight} text-red-400`}>
                  Reason: {item.unavailableReason}
                  {item.substitution && <span className="text-blue-400 ml-2">→ {item.substitution}</span>}
                </div>
              )}
            </div>
          );
        })}

        {/* "+N more" button */}
        {hasMore && !isExpanded && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(true);
            }}
            className={`${config.typography.modifierText} text-[#F59E0B] hover:text-[#D97706] font-semibold mt-1`}
          >
            +{visibleItems.length - maxVisibleLines} more items
          </button>
        )}

        {isExpanded && hasMore && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(false);
            }}
            className={`${config.typography.modifierText} text-gray-400 hover:text-gray-300 font-semibold mt-1`}
          >
            Show less
          </button>
        )}
      </div>

      {/* Notes */}
      {order.notes && density !== 'compact' && (
        <div className={`mb-3 p-2 bg-amber-500/10 border border-amber-500/30 rounded ${config.typography.modifierText} text-amber-200 flex items-start gap-2`}>
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
          <span>{order.notes}</span>
        </div>
      )}

      {/* Action Row */}
      <div className="flex items-center gap-2">
        <div className="flex-1 min-w-0">
          {renderActions()}
        </div>

        {/* More Menu (Order-level actions) */}
        <div className="relative flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-2 hover:bg-[#0B1220] rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center touch-manipulation"
          >
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>

          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(false);
                }}
              />
              <div className="absolute right-0 bottom-full mb-2 bg-[#1E293B] border border-[#334155] rounded-lg shadow-xl z-20 w-40 overflow-hidden">
                <button className="w-full px-3 py-2 text-left text-sm hover:bg-[#334155] flex items-center gap-2 text-white">
                  <Pause className="w-3.5 h-3.5" />
                  Hold
                </button>
                <button className="w-full px-3 py-2 text-left text-sm hover:bg-[#334155] flex items-center gap-2 text-white">
                  <Flag className="w-3.5 h-3.5" />
                  Rush
                </button>
                <button className="w-full px-3 py-2 text-left text-sm hover:bg-[#334155] flex items-center gap-2 text-white">
                  <MessageSquare className="w-3.5 h-3.5" />
                  Note
                </button>
                <button className="w-full px-3 py-2 text-left text-sm hover:bg-[#334155] flex items-center gap-2 text-white rounded-b-lg">
                  <Printer className="w-3.5 h-3.5" />
                  Print
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
