import ChequeDesignerEnhanced from './ChequeDesignerEnhanced';

interface ChequeDesignerProps {
  onNavigate: (screen: string) => void;
}

export default function ChequeDesigner({ onNavigate }: ChequeDesignerProps) {
  return <ChequeDesignerEnhanced onBack={() => onNavigate('cheque-dashboard')} />;
}