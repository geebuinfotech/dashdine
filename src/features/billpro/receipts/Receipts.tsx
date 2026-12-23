import ReceiptsList from './ReceiptsList';

export default function Receipts({ onNavigate }: { onNavigate: (screen: string) => void }) {
  return <ReceiptsList onNavigate={onNavigate} />;
}