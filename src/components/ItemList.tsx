import { ShoppingItem } from '@/lib/supabase';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useState } from 'react';

interface ItemListProps {
  items: ShoppingItem[];
  onTogglePurchased: (item: ShoppingItem) => void;
  onEdit: (item: ShoppingItem) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  baixa: 'bg-green-100 text-green-800',
  média: 'bg-yellow-100 text-yellow-800',
  alta: 'bg-red-100 text-red-800',
};

const priorityLabels = {
  baixa: 'Baixa',
  média: 'Média',
  alta: 'Alta',
};

export function ItemList({ items, onTogglePurchased, onEdit, onDelete }: ItemListProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const handleDeleteClick = (id: string) => {
    setItemToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      onDelete(itemToDelete);
      setDeleteDialogOpen(false);
      setItemToDelete(null);
    }
  };

  const pendingItems = items.filter((item) => !item.purchased);
  const purchasedItems = items.filter((item) => item.purchased);

  const renderItem = (item: ShoppingItem) => (
    <div
      key={item.id}
      className={`flex items-center space-x-4 p-4 rounded-lg border ${
        item.purchased ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200'
      }`}
    >
      <Checkbox
        checked={item.purchased}
        onCheckedChange={() => onTogglePurchased(item)}
        className="h-5 w-5"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <h3
            className={`font-medium text-gray-900 ${
              item.purchased ? 'line-through text-gray-500' : ''
            }`}
          >
            {item.name}
          </h3>
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
              priorityColors[item.priority]
            }`}
          >
            {priorityLabels[item.priority]}
          </span>
        </div>
        <div className="flex items-center space-x-3 mt-1">
          <p className="text-sm text-gray-500">Qtd: {item.quantity}</p>
          <span className="text-gray-300">•</span>
          <p className="text-sm text-gray-500">{item.category}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onEdit(item)}
          disabled={item.purchased}
        >
          <Edit2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(item.id)}>
          <Trash2 className="h-4 w-4 text-red-500" />
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <div className="space-y-6">
        {pendingItems.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-900">
              Pendentes ({pendingItems.length})
            </h3>
            <div className="space-y-2">{pendingItems.map(renderItem)}</div>
          </div>
        )}

        {purchasedItems.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-3 text-gray-900">
              Comprados ({purchasedItems.length})
            </h3>
            <div className="space-y-2">{purchasedItems.map(renderItem)}</div>
          </div>
        )}
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
