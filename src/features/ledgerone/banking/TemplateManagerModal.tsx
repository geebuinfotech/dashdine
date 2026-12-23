import { useState } from 'react';
import { X, Plus, Trash2, Copy, Download, Upload, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface Template {
  id: string;
  name: string;
  bankName: string;
  chequeWidth: number;
  chequeHeight: number;
  fields: any[];
}

export function TemplateManagerModal({
  templates,
  onClose
}: {
  templates: Template[];
  onClose: () => void;
}) {
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 border-b flex items-center justify-between gap-x-4 gap-y-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">
              Template Manager
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Manage your cheque printing templates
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
        <div className="flex-1 overflow-auto p-4 sm:p-6">
          <div className="space-y-4">
            {/* Action Buttons */}
            <div className="flex items-center justify-between mb-6 max-2xl:flex-wrap gap-y-2">
              <div className="text-sm text-gray-600">
                {templates.length} template(s) available
              </div>
              <div className="flex items-center gap-2 max-2xl:flex-wrap">
                <Button variant="outline" size="sm">
                  <Upload className="size-4 mr-2" />
                  Import Template
                </Button>
                <Button
                  size="sm"
                  className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
                >
                  <Plus className="size-4 mr-2" />
                  Create New
                </Button>
              </div>
            </div>

            {/* Templates List */}
            <div className="grid grid-cols-1 gap-4">
              {templates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  isSelected={selectedTemplate?.id === template.id}
                  onSelect={() => setSelectedTemplate(template)}
                />
              ))}
            </div>

            {/* Empty State */}
            {templates.length === 0 && (
              <div className="text-center py-12">
                <FileText className="size-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 mb-2">
                  No Templates Found
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Create your first cheque template to get started
                </p>
                <Button className="bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy">
                  <Plus className="size-4 mr-2" />
                  Create First Template
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-6 border-t bg-gray-50 flex items-center justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}

function TemplateCard({
  template,
  isSelected,
  onSelect
}: {
  template: Template;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <div
      onClick={onSelect}
      className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
        isSelected
          ? 'border-[#F59E0B] bg-orange-50'
          : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
    >
      <div className="flex items-start justify-between max-2xl:flex-wrap gap-x-4 gap-y-2">
        <div className="flex items-start gap-4 flex-1 min-w-0">
          {/* Icon */}
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            isSelected ? 'bg-[#F59E0B]' : 'bg-blue-50'
          }`}>
            <FileText className={`size-6 ${isSelected ? 'text-white' : 'text-blue-600'}`} />
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900">{template.name}</h3>
              {template.id.includes('standard') && (
                <Badge className="bg-blue-50 text-blue-700 text-xs">
                  Default
                </Badge>
              )}
            </div>
            <p className="text-sm text-gray-600 mb-3">{template.bankName}</p>
            
            <div className="flex items-center gap-4 text-xs text-gray-500 max-2xl:flex-wrap">
              <span>Size: {template.chequeWidth} × {template.chequeHeight}mm</span>
              <span>•</span>
              <span>{template.fields.length} fields</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {isSelected && (
            <div className="w-6 h-6 rounded-full bg-[#F59E0B] flex items-center justify-center">
              <CheckCircle2 className="size-4 text-white" />
            </div>
          )}
          <div className="flex items-center gap-1 max-2xl:flex-wrap">
            <button
              onClick={(e) => {
                e.stopPropagation();
                // Handle duplicate
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Duplicate Template"
            >
              <Copy className="size-4 text-gray-600" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                // Handle export
              }}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Export Template"
            >
              <Download className="size-4 text-gray-600" />
            </button>
            {!template.id.includes('standard') && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  // Handle delete
                }}
                className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Template"
              >
                <Trash2 className="size-4 text-red-600" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
