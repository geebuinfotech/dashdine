import React, { useState } from 'react';
import ReportsCenterHome from './ReportsCenterHome';
import ReportLibrary from './ReportLibrary';
import ReportRunPreview from './ReportRunPreview';

type ReportsView = 'home' | 'library' | 'run';

export default function ReportsCenter() {
  const [currentView, setCurrentView] = useState<ReportsView>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <ReportsCenterHome />;
      case 'library':
        return <ReportLibrary />;
      case 'run':
        return <ReportRunPreview />;
      default:
        return <ReportsCenterHome />;
    }
  };

  return (
    <div className="min-h-dvh bg-[#F7F8FB]">
      {renderView()}
    </div>
  );
}
