import { X, Printer, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ChequeField {
  id: string;
  type: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontSize: number;
  fontWeight: 'normal' | 'bold';
  align: 'left' | 'center' | 'right';
  fontFamily?: string;
}

interface Template {
  id: string;
  name: string;
  bankName: string;
  chequeWidth: number;
  chequeHeight: number;
}

export function ChequePreviewModal({
  template,
  fields,
  onClose
}: {
  template: Template;
  fields: ChequeField[];
  onClose: () => void;
}) {
  const getSampleText = (field: ChequeField) => {
    switch (field.type) {
      case 'payee': return 'Al Manara Suppliers LLC';
      case 'date': return '07/01/2025';
      case 'amount_numeric': return 'AED 45,000.00';
      case 'amount_words_en': return 'Forty-Five Thousand Dirhams Only';
      case 'amount_words_ar': return 'خمسة وأربعون ألف درهم فقط';
      case 'ac_payee': return 'A/C PAYEE ONLY';
      case 'memo': return 'REF: INV-2024-1234';
      case 'signature': return '___________________';
      default: return 'Sample Text';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Cheque Print Preview
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {template.name} - Preview with sample data
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8 bg-gray-100">
          <div className="max-w-4xl mx-auto">
            {/* Preview Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h3 className="text-sm font-semibold text-blue-900 mb-2">Preview Mode</h3>
              <p className="text-xs text-blue-800">
                This is a print preview with sample data. The actual cheque will be printed with real transaction data.
                Make sure to calibrate your printer for accurate alignment.
              </p>
            </div>

            {/* Cheque Preview */}
            <div className="bg-white p-4 sm:p-6 lg:p-8 shadow-2xl rounded-lg border-2 border-gray-300">
              <div
                className="bg-white border-2 border-gray-400 relative mx-auto"
                style={{
                  width: `${template.chequeWidth}px`,
                  height: `${template.chequeHeight}px`
                }}
              >
                {/* Bank Header */}
                <div className="absolute top-3 left-4">
                  <div className="text-xl font-bold text-gray-800">
                    {template.bankName.toUpperCase()}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    P.O. Box 12345, Dubai, UAE
                  </div>
                </div>

                {/* Cheque Number (Top Right) */}
                <div className="absolute top-3 right-4">
                  <div className="text-xs text-gray-500">Cheque No.</div>
                  <div className="text-sm font-bold text-gray-800">000123456</div>
                </div>

                {/* Fields */}
                {fields.map((field) => (
                  <div
                    key={field.id}
                    className="absolute"
                    style={{
                      left: `${field.x}px`,
                      top: `${field.y}px`,
                      width: `${field.width}px`,
                      height: `${field.height}px`
                    }}
                  >
                    <div
                      className="text-gray-900 flex items-center px-1 h-full"
                      style={{
                        fontSize: `${field.fontSize}px`,
                        fontWeight: field.fontWeight,
                        textAlign: field.align,
                        fontFamily: field.fontFamily || 'inherit'
                      }}
                    >
                      {getSampleText(field)}
                    </div>
                  </div>
                ))}

                {/* MICR Line (Bottom) */}
                <div className="absolute bottom-2 left-4 right-4">
                  <div className="text-center text-xs font-mono text-gray-400">
                    ⑆001234567⑆ ⑈000123456⑈ ⑆98765432⑆
                  </div>
                </div>

                {/* Security Features */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
                  <div className="text-6xl font-bold text-gray-400 rotate-45">
                    {template.bankName}
                  </div>
                </div>
              </div>

              {/* Safe Margins Guide */}
              <div className="mt-4 text-xs text-gray-500 text-center">
                Recommended print margins: 5mm from all edges
              </div>
            </div>

            {/* Print Info */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-600 mb-1">Template</div>
                <div className="font-semibold text-gray-900">{template.name}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-600 mb-1">Cheque Size</div>
                <div className="font-semibold text-gray-900">
                  {template.chequeWidth}mm × {template.chequeHeight}mm
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-600 mb-1">Total Fields</div>
                <div className="font-semibold text-gray-900">{fields.length} fields</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="text-xs text-gray-600 mb-1">Print Quality</div>
                <div className="font-semibold text-gray-900">High (600 DPI)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3 max-2xl:flex-wrap">
          <Button variant="outline" onClick={onClose}>
            Close Preview
          </Button>
          <Button variant="outline" onClick={() => window.print()}>
            <Download className="size-4 mr-2" />
            Export PDF
          </Button>
          <Button
            onClick={handlePrint}
            className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
          >
            <Printer className="size-4 mr-2" />
            Print Test Cheque
          </Button>
        </div>
      </div>
    </div>
  );
}
