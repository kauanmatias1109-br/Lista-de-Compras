import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase, ShoppingItem } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { ShoppingCart, LogOut, Plus, ShoppingBag, CheckCircle2, Clock } from 'lucide-react';
import { ItemDialog } from '@/components/ItemDialog';
import { ItemList } from '@/components/ItemList';

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      loadItems();
    }
  }, [user]);

  const loadItems = async () => {
    try {
      const { data, error } = await supabase
        .from('shopping_items')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setItems(data || []);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Erro ao carregar itens',
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: 'Logout realizado',
        description: 'Até logo!',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Erro',
        description: error.message,
      });
    }
  };

  const handleCreateItem = async (data: Omit<ShoppingItem, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    try {
      const { error } = await supabase.from('shopping_items').insert([
        {
          ...data,
          user_id: user?.id,
        },
      ]);

      if (error) throw error;

      toast({
        title: 'Item criado!',
        description: 'Item adicionado à sua lista de compras.',
      });

      loadItems();
      setDialogOpen(false);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Erro ao criar item',
        description: error.message,
      });
    }
  };

  const handleUpdateItem = async (id: string, data: Partial<ShoppingItem>) => {
    try {
      const { error } = await supabase
        .from('shopping_items')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Item atualizado!',
        description: 'As alterações foram salvas.',
      });

      loadItems();
      setDialogOpen(false);
      setEditingItem(null);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Erro ao atualizar item',
        description: error.message,
      });
    }
  };

  const [profileOpen, setProfileOpen] = useState(false);

  const profileName: string = String(
    user?.user_metadata?.name ||
      user?.user_metadata?.full_name ||
      user?.email?.split('@')[0] ||
      'Usuário'
  );

  const profileCreatedAt = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
    : 'Desconhecido';

  const profileInitials =
    String(profileName)
      .match(/\b\w/g)
      ?.slice(0, 2)
      .join('')
      .toUpperCase() || 'US';

  const handleDeleteItem = async (id: string) => {
    try {
      const { error } = await supabase.from('shopping_items').delete().eq('id', id);

      if (error) throw error;

      toast({
        title: 'Item excluído!',
        description: 'O item foi removido da sua lista.',
      });

      loadItems();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Erro ao excluir item',
        description: error.message,
      });
    }
  };

  const handleTogglePurchased = async (item: ShoppingItem) => {
    await handleUpdateItem(item.id, { purchased: !item.purchased });
  };

  const pendingItems = items.filter((item) => !item.purchased);
  const purchasedItems = items.filter((item) => item.purchased);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(124,58,246,0.20),_transparent_35%),linear-gradient(180deg,#02040c_0%,#120628_100%)] text-slate-100">
      <header className="bg-slate-950/95 border-b border-slate-800 shadow-lg shadow-violet-500/10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-violet-600 p-2 rounded-lg shadow-lg shadow-violet-500/20">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <div className="relative">
                <div className="flex items-center gap-3">
                  <div>
                    <h1 className="text-2xl font-bold text-white">Lista de Compras</h1>
                    <p className="text-sm text-slate-400">{user?.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setProfileOpen((value) => !value)}
                    className="h-11 w-11 rounded-full bg-slate-800 text-slate-100 border border-slate-700 shadow-sm hover:bg-slate-700"
                    aria-label="Abrir perfil do usuário"
                  >
                    {profileInitials}
                  </button>
                </div>

                {profileOpen && (
                  <div className="absolute left-0 top-full mt-3 w-80 rounded-3xl border border-slate-800 bg-slate-950 p-5 shadow-2xl shadow-violet-500/20">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-500">Perfil</p>
                        <h2 className="text-xl font-semibold text-slate-900">{profileName}</h2>
                      </div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white text-lg font-semibold shadow-lg shadow-violet-500/20">
                        {profileInitials}
                      </div>
                    </div>
                    <div className="space-y-3 text-sm text-slate-300">
                      <div>
                        <p className="text-slate-500">Email</p>
                        <p>{user?.email}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Conta criada</p>
                        <p>{profileCreatedAt}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Total de itens</p>
                        <p>{items.length}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Pendentes</p>
                        <p>{pendingItems.length}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Comprados</p>
                        <p>{purchasedItems.length}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Itens</CardTitle>
              <ShoppingBag className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{items.length}</div>
              <p className="text-xs text-muted-foreground">na sua lista</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
              <Clock className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingItems.length}</div>
              <p className="text-xs text-muted-foreground">itens para comprar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Comprados</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{purchasedItems.length}</div>
              <p className="text-xs text-muted-foreground">itens concluídos</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Minha Lista</CardTitle>
                <CardDescription>Gerencie seus itens de compras</CardDescription>
              </div>
              <Button
                onClick={() => {
                  setEditingItem(null);
                  setDialogOpen(true);
                }}
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Item
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8 text-slate-400">Carregando...</div>
            ) : items.length === 0 ? (
              <div className="text-center py-8 text-slate-400">
                <ShoppingCart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium">Nenhum item na lista</p>
                <p className="text-sm">Adicione seu primeiro item para começar!</p>
              </div>
            ) : (
              <ItemList
                items={items}
                onTogglePurchased={handleTogglePurchased}
                onEdit={(item) => {
                  setEditingItem(item);
                  setDialogOpen(true);
                }}
                onDelete={handleDeleteItem}
              />
            )}
          </CardContent>
        </Card>
      </main>

      <ItemDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        item={editingItem}
        onSave={(data) => {
          if (editingItem) {
            handleUpdateItem(editingItem.id, data);
          } else {
            handleCreateItem(data);
          }
        }}
      />
    </div>
  );
}
