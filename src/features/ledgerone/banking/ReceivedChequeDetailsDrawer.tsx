import { useState } from 'react';
import {
  X,
  CreditCard,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  User,
  Building2,
  Calendar,
  FileText,
  Download,
  Printer,
  Upload,
  Ban,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ReceivedCheque {
  id: string;
  chequeNo: string;
  chequeDate: string;
  customerType: 'Customer' | 'Vendor' | 'Employee' | 'Other';
  customerId: string;
  customerName: string;
  amount: number;
  currency: string;
  bankName: string;
  bankBranch?: string;
  receivedDate: string;
  receivedVia: 'Cash Sale' | 'Invoice Payment' | 'Advance' | 'Other';
  invoiceNo?: string;
  depositBankId?: string;
  depositBankName?: string;
  depositDate?: string;
  depositReferenceNo?: string;
  clearanceDate?: string;
  status: 'In Hand' | 'Deposited' | 'Cleared' | 'Bounced' | 'Cancelled' | 'Returned';
  isPDC: boolean;
  maturityDate?: string;
  daysToMaturity?: number;
  remarks?: string;
  bouncedReason?: string;
  bouncedCharges?: number;
}

export function ReceivedChequeDetailsDrawer({
  cheque,
  onClose
}: {
  cheque: ReceivedCheque;
  onClose: () => void;
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const statusConfig = {
    'In Hand': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    'Deposited': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
    'Cleared': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    'Bounced': { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' },
    'Cancelled': { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' },
    'Returned': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' }
  };

  const config = statusConfig[cheque.status];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-end z-50">
      <div className="bg-white w-full sm:w-[900px] h-full sm:h-[90vh] sm:rounded-l-2xl shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-start justify-between mb-4 gap-x-4 gap-y-2">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-blue-600 flex items-center justify-center">
                <CreditCard className="size-7 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  Cheque #{cheque.chequeNo}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  From: {cheque.customerName}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/50 rounded-lg transition-colors flex-shrink-0"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex items-center gap-3 max-2xl:flex-wrap">
            <Badge className={`${config.bg} ${config.text} border ${config.border}`}>
              {cheque.status}
            </Badge>
            {cheque.isPDC && (
              <Badge className="bg-indigo-50 text-indigo-700 border border-indigo-200">
                <Calendar className="size-3 mr-1" />
                PDC
              </Badge>
            )}
            {cheque.isPDC && cheque.daysToMaturity && cheque.daysToMaturity <= 7 && (
              <Badge className="bg-red-50 text-red-700 border border-red-200">
                <AlertTriangle className="size-3 mr-1" />
                Due Soon
              </Badge>
            )}
          </div>
        </div>

        {/* Quick Info */}
        <div className="p-4 sm:p-6 border-b bg-gray-50">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Amount</div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                {cheque.currency} {cheque.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">Cheque Date</div>
              <div className="text-lg font-semibold text-gray-900">{cheque.chequeDate}</div>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <div className="text-xs text-gray-500 mb-1">
                {cheque.isPDC ? 'Maturity Date' : 'Received Date'}
              </div>
              <div className="text-lg font-semibold text-gray-900">
                {cheque.isPDC ? cheque.maturityDate : cheque.receivedDate}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
            <TabsList className="w-full justify-start border-b rounded-none p-0 bg-transparent h-auto">
              <TabsTrigger 
                value="overview" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="deposit" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Deposit Info
              </TabsTrigger>
              <TabsTrigger 
                value="activity" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#F59E0B] data-[state=active]:bg-transparent px-6"
              >
                Activity Log
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="flex-1 overflow-auto p-6 space-y-6">
              {/* Cheque Details */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CreditCard className="size-5 text-blue-600" />
                  Cheque Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Cheque Number</div>
                    <div className="font-semibold text-gray-900">#{cheque.chequeNo}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Cheque Date</div>
                    <div className="font-medium text-gray-900">{cheque.chequeDate}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Amount</div>
                    <div className="text-lg font-bold text-gray-900">
                      {cheque.currency} {cheque.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Received Date</div>
                    <div className="font-medium text-gray-900">{cheque.receivedDate}</div>
                  </div>
                </div>
              </div>

              {/* Customer Details */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="size-5 text-blue-600" />
                  Customer Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Customer Name</div>
                    <div className="font-medium text-gray-900">{cheque.customerName}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Type</div>
                    <Badge className="bg-blue-50 text-blue-700">{cheque.customerType}</Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Received Via</div>
                    <div className="font-medium text-gray-900">{cheque.receivedVia}</div>
                  </div>
                  {cheque.invoiceNo && (
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Invoice Number</div>
                      <button className="font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
                        {cheque.invoiceNo}
                        <ExternalLink className="size-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Bank Details */}
              <div className="bg-white border rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Building2 className="size-5 text-blue-600" />
                  Bank Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Bank Name</div>
                    <div className="font-medium text-gray-900">{cheque.bankName}</div>
                  </div>
                  {cheque.bankBranch && (
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Branch</div>
                      <div className="font-medium text-gray-900">{cheque.bankBranch}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* PDC Information */}
              {cheque.isPDC && (
                <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5">
                  <h3 className="font-semibold text-indigo-900 mb-4 flex items-center gap-2">
                    <Calendar className="size-5 text-indigo-600" />
                    Post-Dated Cheque (PDC) Information
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-indigo-700 mb-1">Maturity Date</div>
                      <div className="text-lg font-semibold text-indigo-900">
                        {cheque.maturityDate}
                      </div>
                    </div>
                    {cheque.daysToMaturity !== undefined && (
                      <div>
                        <div className="text-xs text-indigo-700 mb-1">Days to Maturity</div>
                        <div className={`text-lg font-semibold ${
                          cheque.daysToMaturity <= 7 ? 'text-red-600' : 'text-indigo-900'
                        }`}>
                          {cheque.daysToMaturity} days
                        </div>
                      </div>
                    )}
                  </div>
                  {cheque.daysToMaturity && cheque.daysToMaturity <= 7 && (
                    <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                      <AlertTriangle className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-red-800">
                        This cheque is due soon and can be deposited within the next week.
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Bounced Information */}
              {cheque.status === 'Bounced' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-5">
                  <h3 className="font-semibold text-red-900 mb-4 flex items-center gap-2">
                    <XCircle className="size-5 text-red-600" />
                    Bounced Cheque Information
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <div className="text-xs text-red-700 mb-1">Bounce Reason</div>
                      <div className="font-medium text-red-900">{cheque.bouncedReason}</div>
                    </div>
                    {cheque.bouncedCharges && (
                      <div>
                        <div className="text-xs text-red-700 mb-1">Bank Charges</div>
                        <div className="font-semibold text-red-900">
                          AED {cheque.bouncedCharges.toFixed(2)}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Remarks */}
              {cheque.remarks && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <h3 className="font-semibold text-amber-900 mb-2 text-sm">Remarks</h3>
                  <p className="text-sm text-amber-800">{cheque.remarks}</p>
                </div>
              )}
            </TabsContent>

            {/* Deposit Info Tab */}
            <TabsContent value="deposit" className="flex-1 overflow-auto p-6 space-y-6">
              {cheque.depositBankId ? (
                <>
                  <div className="bg-white border rounded-xl p-5">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Upload className="size-5 text-purple-600" />
                      Deposit Information
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Deposited To</div>
                        <div className="font-medium text-gray-900">{cheque.depositBankName}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Deposit Date</div>
                        <div className="font-medium text-gray-900">{cheque.depositDate}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Deposit Reference</div>
                        <div className="font-medium text-gray-900">{cheque.depositReferenceNo}</div>
                      </div>
                      {cheque.clearanceDate && (
                        <div>
                          <div className="text-xs text-gray-500 mb-1">Clearance Date</div>
                          <div className="font-medium text-emerald-600">{cheque.clearanceDate}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  {cheque.status === 'Cleared' && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex items-start gap-3">
                      <CheckCircle2 className="size-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-emerald-800">
                        This cheque has been cleared successfully. The amount has been credited to your bank account.
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-12">
                  <Upload className="size-16 text-gray-300 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Cheque Not Deposited Yet
                  </h3>
                  <p className="text-sm text-gray-500 text-center mb-6 max-w-md">
                    This cheque is still in hand and has not been deposited to any bank account.
                    {cheque.isPDC && ' Wait until the maturity date before depositing.'}
                  </p>
                  {!cheque.isPDC || (cheque.daysToMaturity && cheque.daysToMaturity <= 0) ? (
                    <Button className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy">
                      <Upload className="size-4 mr-2" />
                      Deposit to Bank
                    </Button>
                  ) : (
                    <div className="text-sm text-amber-600 flex items-center gap-2">
                      <Clock className="size-4" />
                      PDC matures in {cheque.daysToMaturity} days
                    </div>
                  )}
                </div>
              )}
            </TabsContent>

            {/* Activity Log Tab */}
            <TabsContent value="activity" className="flex-1 overflow-auto p-6">
              <div className="space-y-4">
                <ActivityLogItem
                  icon={FileText}
                  iconColor="text-blue-600"
                  iconBg="bg-blue-50"
                  title="Cheque Received"
                  description={`Received from ${cheque.customerName} via ${cheque.receivedVia}`}
                  timestamp={cheque.receivedDate}
                />
                
                {cheque.depositDate && (
                  <ActivityLogItem
                    icon={Upload}
                    iconColor="text-purple-600"
                    iconBg="bg-purple-50"
                    title="Deposited to Bank"
                    description={`Deposited to ${cheque.depositBankName}`}
                    timestamp={cheque.depositDate}
                  />
                )}

                {cheque.clearanceDate && (
                  <ActivityLogItem
                    icon={CheckCircle2}
                    iconColor="text-emerald-600"
                    iconBg="bg-emerald-50"
                    title="Cheque Cleared"
                    description="Amount credited to bank account"
                    timestamp={cheque.clearanceDate}
                  />
                )}

                {cheque.status === 'Bounced' && (
                  <ActivityLogItem
                    icon={XCircle}
                    iconColor="text-red-600"
                    iconBg="bg-red-50"
                    title="Cheque Bounced"
                    description={cheque.bouncedReason || 'Cheque returned by bank'}
                    timestamp={cheque.depositDate || ''}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t bg-gray-50 flex items-center justify-between max-2xl:flex-wrap gap-y-2">
          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            {cheque.status === 'In Hand' && (
              <>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  <Upload className="size-4 mr-2" />
                  Deposit to Bank
                </Button>
                <Button variant="outline" className="text-gray-600">
                  <Ban className="size-4 mr-2" />
                  Cancel
                </Button>
              </>
            )}
            {cheque.status === 'Deposited' && (
              <>
                <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  <CheckCircle2 className="size-4 mr-2" />
                  Mark as Cleared
                </Button>
                <Button variant="outline" className="text-red-600">
                  <XCircle className="size-4 mr-2" />
                  Mark as Bounced
                </Button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 max-2xl:flex-wrap">
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Printer className="size-4 mr-2" />
              Print
            </Button>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityLogItem({
  icon: Icon,
  iconColor,
  iconBg,
  title,
  description,
  timestamp
}: {
  icon: any;
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  timestamp: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
        <Icon className={`size-5 ${iconColor}`} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900">{title}</div>
        <div className="text-sm text-gray-500">{description}</div>
        <div className="text-xs text-gray-400 mt-1">{timestamp}</div>
      </div>
    </div>
  );
}
