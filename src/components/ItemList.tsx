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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
  const [pendingSort, setPendingSort] = useState<'priorityDesc' | 'priorityAsc' | 'alphabetical' | 'category' | 'date'>('priorityDesc');
  const [purchasedSort, setPurchasedSort] = useState<'priorityDesc' | 'priorityAsc' | 'alphabetical' | 'category' | 'date'>('priorityDesc');

  const sortItems = (
    itemsToSort: ShoppingItem[],
    sortOption: 'priorityDesc' | 'priorityAsc' | 'alphabetical' | 'category' | 'date'
  ) => {
    const sorted = [...itemsToSort];
    const priorityOrder = { alta: 3, média: 2, baixa: 1 } as const;

    switch (sortOption) {
      case 'priorityDesc':
        return sorted.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
      case 'priorityAsc':
        return sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
      case 'alphabetical':
        return sorted.sort((a, b) => a.name.localeCompare(b.name, 'pt', { sensitivity: 'base' }));
      case 'category':
        return sorted.sort((a, b) => a.category.localeCompare(b.category, 'pt', { sensitivity: 'base' }));
      case 'date':
        return sorted.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
      default:
        return sorted;
    }
  };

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
  const sortedPendingItems = sortItems(pendingItems, pendingSort);
  const sortedPurchasedItems = sortItems(purchasedItems, purchasedSort);

  const renderItem = (item: ShoppingItem) => (
    <div
      key={item.id}
      className={`flex items-center space-x-4 p-4 rounded-lg border ${
        item.purchased ? 'bg-slate-900 border-slate-800' : 'bg-slate-900 border-slate-800'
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
            className={`font-medium text-slate-100 ${
              item.purchased ? 'line-through text-slate-500' : ''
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
          <p className="text-sm text-slate-400">Qtd: {item.quantity}</p>
          <span className="text-slate-500">•</span>
          <p className="text-sm text-slate-400">{item.category}</p>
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
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
              <h3 className="text-lg font-semibold text-slate-100">Pendentes ({pendingItems.length})</h3>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span>Ordenar por:</span>
                <Select value={pendingSort} onValueChange={setPendingSort}>
                  <SelectTrigger className="min-w-[170px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priorityDesc">Prioridade</SelectItem>
                    <SelectItem value="priorityAsc">Prioridade inversa</SelectItem>
                    <SelectItem value="alphabetical">Ordem alfabética</SelectItem>
                    <SelectItem value="category">Categoria</SelectItem>
                    <SelectItem value="date">Data adicionada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">{sortedPendingItems.map(renderItem)}</div>
          </div>
        )}

        {purchasedItems.length > 0 && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
              <h3 className="text-lg font-semibold text-slate-100">Comprados ({purchasedItems.length})</h3>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span>Ordenar por:</span>
                <Select value={purchasedSort} onValueChange={setPurchasedSort}>
                  <SelectTrigger className="min-w-[170px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="priorityDesc">Prioridade</SelectItem>
                    <SelectItem value="priorityAsc">Prioridade inversa</SelectItem>
                    <SelectItem value="alphabetical">Ordem alfabética</SelectItem>
                    <SelectItem value="category">Categoria</SelectItem>
                    <SelectItem value="date">Data adicionada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">{sortedPurchasedItems.map(renderItem)}</div>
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
