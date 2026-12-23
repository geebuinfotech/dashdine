import { useState } from 'react';
import ItemsIngredientsList from './ItemsIngredientsList';
import ItemsIngredientsForm from './ItemsIngredientsForm';

interface ItemsIngredientsProps {
  onNavigate: (screen: string) => void;
}

export default function ItemsIngredientsNew({ onNavigate }: ItemsIngredientsProps) {
  const [view, setView] = useState<'list' | 'create' | 'edit'>('list');
  const [selectedItemId, setSelectedItemId] = useState<number | undefined>(undefined);

  const handleCreateItem = () => {
    setSelectedItemId(undefined);
    setView('create');
  };

  const handleEditItem = (itemId: number) => {
    setSelectedItemId(itemId);
    setView('edit');
  };

  const handleBack = () => {
    setSelectedItemId(undefined);
    setView('list');
  };

  const handleSave = () => {
    // Save logic here
    setView('list');
  };

  if (view === 'create' || view === 'edit') {
    return (
      <ItemsIngredientsForm
        itemId={selectedItemId}
        onBack={handleBack}
        onSave={handleSave}
      />
    );
  }

  return (
    <ItemsIngredientsList
      onNavigate={onNavigate}
      onCreateItem={handleCreateItem}
      onEditItem={handleEditItem}
    />
  );
}
