import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ReceivedCheque {
  id: string;
  chequeNo: string;
  customerName: string;
  amount: number;
  currency: string;
  isPDC: boolean;
  maturityDate?: string;
  status: string;
}

export function PDCCalendarView({ cheques }: { cheques: ReceivedCheque[] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Get PDC cheques only
  const pdcCheques = cheques.filter(c => c.isPDC && c.status === 'In Hand' && c.maturityDate);

  // Group cheques by maturity date
  const chequesByDate: Record<string, ReceivedCheque[]> = {};
  pdcCheques.forEach(cheque => {
    if (cheque.maturityDate) {
      if (!chequesByDate[cheque.maturityDate]) {
        chequesByDate[cheque.maturityDate] = [];
      }
      chequesByDate[cheque.maturityDate].push(cheque);
    }
  });

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const firstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const renderCalendar = () => {
    const days = daysInMonth(currentDate);
    const firstDay = firstDayOfMonth(currentDate);
    const weeks: JSX.Element[][] = [];
    let week: JSX.Element[] = [];

    // Add empty cells for days before the first day of month
    for (let i = 0; i < firstDay; i++) {
      week.push(
        <div key={`empty-${i}`} className="aspect-square p-2 border border-gray-100"></div>
      );
    }

    // Add days of the month
    for (let day = 1; day <= days; day++) {
      const dateString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const daysCheques = chequesByDate[dateString] || [];
      const isToday = new Date().toISOString().split('T')[0] === dateString;

      week.push(
        <CalendarDay
          key={day}
          day={day}
          isToday={isToday}
          cheques={daysCheques}
        />
      );

      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }

    // Add empty cells to complete the last week
    while (week.length > 0 && week.length < 7) {
      week.push(
        <div
          key={`empty-end-${week.length}`}
          className="aspect-square p-2 border border-gray-100"
        ></div>
      );
    }
    if (week.length > 0) {
      weeks.push(week);
    }

    return weeks;
  };

  const weeks = renderCalendar();

  // Calculate monthly summary
  const currentMonthKey = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}`;
  const monthCheques = pdcCheques.filter(c => c.maturityDate?.startsWith(currentMonthKey));
  const monthTotal = monthCheques.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div className="flex-1 overflow-auto p-4 sm:p-6">
      <div className="bg-white rounded-xl border">
        {/* Calendar Header */}
        <div className="p-4 sm:p-6 border-b">
          <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-x-4 gap-y-2">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Post-Dated Cheques Maturity Calendar
              </p>
            </div>
            <div className="flex items-center gap-3 max-2xl:flex-wrap">
              <Button variant="outline" size="sm" onClick={previousMonth}>
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentDate(new Date())}
              >
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={nextMonth}>
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>

          {/* Monthly Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-200">
              <div className="text-xs text-indigo-600 mb-1">Maturing This Month</div>
              <div className="text-xl sm:text-2xl font-bold text-indigo-900">{monthCheques.length}</div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-200">
              <div className="text-xs text-emerald-600 mb-1">Total Amount</div>
              <div className="text-xl font-bold text-emerald-900">
                AED {monthTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
              <div className="text-xs text-amber-600 mb-1">Total PDCs Pending</div>
              <div className="text-xl sm:text-2xl font-bold text-amber-900">{pdcCheques.length}</div>
            </div>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="p-4 sm:p-6">
          {/* Day Headers */}
          <div className="grid grid-cols-7 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div
                key={day}
                className="text-center text-xs font-semibold text-gray-600 uppercase p-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="space-y-1">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="grid grid-cols-7 gap-1">
                {week}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="p-4 sm:p-6 border-t bg-gray-50">
          <div className="flex items-center gap-6 max-2xl:flex-wrap">
            <div className="text-xs text-gray-600 font-medium">Legend:</div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-indigo-100 border border-indigo-300"></div>
              <span className="text-xs text-gray-600">Has PDC Cheques</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-emerald-100 border border-emerald-300"></div>
              <span className="text-xs text-gray-600">Today</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalendarDay({
  day,
  isToday,
  cheques
}: {
  day: number;
  isToday: boolean;
  cheques: ReceivedCheque[];
}) {
  const hasCheques = cheques.length > 0;
  const totalAmount = cheques.reduce((sum, c) => sum + c.amount, 0);

  return (
    <div
      className={`aspect-square p-2 border rounded-lg transition-all ${
        isToday
          ? 'bg-emerald-50 border-emerald-300'
          : hasCheques
          ? 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100 cursor-pointer'
          : 'border-gray-100 hover:bg-gray-50'
      }`}
    >
      <div className="h-full flex flex-col max-lg:block max-lg:overflow-y-auto">
        <div className={`text-sm font-medium ${
          isToday ? 'text-emerald-700' : hasCheques ? 'text-indigo-700' : 'text-gray-700'
        }`}>
          {day}
        </div>
        
        {hasCheques && (
          <div className="flex-1 mt-2 space-y-1 overflow-hidden">
            <div className="flex items-center gap-1">
              <CreditCard className="size-3 text-indigo-600 flex-shrink-0" />
              <span className="text-xs font-semibold text-indigo-900">
                {cheques.length}
              </span>
            </div>
            <div className="text-xs font-medium text-indigo-700 truncate">
              AED {totalAmount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </div>
            {cheques.slice(0, 2).map((cheque) => (
              <div
                key={cheque.id}
                className="text-xs text-indigo-600 truncate"
                title={`${cheque.customerName} - ${cheque.chequeNo}`}
              >
                #{cheque.chequeNo}
              </div>
            ))}
            {cheques.length > 2 && (
              <div className="text-xs text-indigo-500">
                +{cheques.length - 2} more
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
