# Dicas Avançadas - Lista de Compras

## 🚀 Otimizações e Recursos Avançados

### 1. Otimizar Performance

#### 1.1 Lazy Loading de Componentes

```tsx
// src/App.tsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/Login'));

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<LoadingSpinner />}>
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      </Suspense>
      <Toaster />
    </AuthProvider>
  );
}
```

#### 1.2 Memoização de Componentes

```tsx
// src/components/ItemList.tsx
import { memo } from 'react';

export const ItemList = memo(function ItemList({ items, onToggle, onEdit, onDelete }) {
  // ... código do componente
});
```

#### 1.3 useMemo para Cálculos Pesados

```tsx
// src/pages/Dashboard.tsx
import { useMemo } from 'react';

const Dashboard = () => {
  const stats = useMemo(() => ({
    total: items.length,
    pending: items.filter(i => !i.purchased).length,
    completed: items.filter(i => i.purchased).length,
  }), [items]);
};
```

### 2. Real-time Updates (Supabase Realtime)

```tsx
// src/pages/Dashboard.tsx
import { useEffect } from 'react';

useEffect(() => {
  const subscription = supabase
    .channel('shopping_items_changes')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'shopping_items',
        filter: `user_id=eq.${user?.id}`,
      },
      (payload) => {
        console.log('Change received!', payload);
        loadItems(); // Recarrega a lista
      }
    )
    .subscribe();

  return () => {
    subscription.unsubscribe();
  };
}, [user?.id]);
```

### 3. Cache de Dados

#### 3.1 React Query (TanStack Query)

```bash
npm install @tanstack/react-query
```

```tsx
// src/hooks/useItems.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useItems() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const { data: items, isLoading } = useQuery({
    queryKey: ['items', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('shopping_items')
        .select('*')
        .eq('user_id', user?.id);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id,
  });

  const createItem = useMutation({
    mutationFn: async (newItem) => {
      const { error } = await supabase
        .from('shopping_items')
        .insert([{ ...newItem, user_id: user?.id }]);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['items', user?.id]);
    },
  });

  return { items, isLoading, createItem };
}
```

### 4. Validação Avançada com Zod

```bash
npm install zod react-hook-form @hookform/resolvers
```

```tsx
// src/schemas/item.schema.ts
import { z } from 'zod';

export const itemSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(100),
  quantity: z.number().min(1).max(999),
  category: z.enum(['Alimentos', 'Bebidas', 'Higiene', /* ... */]),
  priority: z.enum(['baixa', 'média', 'alta']),
});

export type ItemFormData = z.infer<typeof itemSchema>;
```

```tsx
// src/components/ItemDialog.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

function ItemDialog({ item, onSave }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: item || {},
  });

  return (
    <form onSubmit={handleSubmit(onSave)}>
      <input {...register('name')} />
      {errors.name && <span>{errors.name.message}</span>}
      {/* ... */}
    </form>
  );
}
```

### 5. Testes Automatizados

#### 5.1 Configurar Vitest

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
```

#### 5.2 Teste de Componente

```tsx
// src/components/__tests__/ItemList.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ItemList } from '../ItemList';

describe('ItemList', () => {
  it('deve renderizar lista de itens', () => {
    const items = [
      { id: '1', name: 'Arroz', quantity: 2, category: 'Alimentos', priority: 'alta', purchased: false },
    ];
    const onToggle = vi.fn();
    
    render(<ItemList items={items} onTogglePurchased={onToggle} />);
    
    expect(screen.getByText('Arroz')).toBeInTheDocument();
  });

  it('deve chamar onToggle ao clicar no checkbox', () => {
    const items = [/* ... */];
    const onToggle = vi.fn();
    
    render(<ItemList items={items} onTogglePurchased={onToggle} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(onToggle).toHaveBeenCalledWith(items[0]);
  });
});
```

### 6. Modo Offline (PWA)

#### 6.1 Service Worker

```bash
npm install -D vite-plugin-pwa
```

```ts
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*\.supabase\.co\/.*/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'supabase-api',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24, // 24 horas
              },
            },
          },
        ],
      },
    }),
  ],
});
```

### 7. Busca Avançada

#### 7.1 Busca com Debounce

```tsx
// src/hooks/useDebounce.ts
import { useState, useEffect } from 'react';

export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
```

```tsx
// src/pages/Dashboard.tsx
const [searchTerm, setSearchTerm] = useState('');
const debouncedSearch = useDebounce(searchTerm);

const filteredItems = items.filter(item =>
  item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
);
```

#### 7.2 Busca Full-Text no Supabase

```sql
-- No Supabase SQL Editor
ALTER TABLE shopping_items ADD COLUMN search_vector tsvector;

CREATE INDEX search_vector_idx ON shopping_items USING GIN (search_vector);

CREATE FUNCTION shopping_items_search_trigger() RETURNS trigger AS $$
BEGIN
  NEW.search_vector := to_tsvector('portuguese', NEW.name || ' ' || NEW.category);
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER tsvectorupdate BEFORE INSERT OR UPDATE
ON shopping_items FOR EACH ROW EXECUTE FUNCTION shopping_items_search_trigger();
```

```tsx
// No frontend
const searchItems = async (query: string) => {
  const { data } = await supabase
    .from('shopping_items')
    .select('*')
    .textSearch('search_vector', query, {
      type: 'websearch',
      config: 'portuguese',
    });
  return data;
};
```

### 8. Backup Automático

```tsx
// src/utils/backup.ts
export const exportBackup = async () => {
  const { data: items } = await supabase
    .from('shopping_items')
    .select('*');

  const backup = {
    version: '1.0',
    timestamp: new Date().toISOString(),
    data: items,
  };

  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: 'application/json',
  });
  
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `backup-${new Date().toISOString()}.json`;
  a.click();
};

export const importBackup = async (file: File) => {
  const text = await file.text();
  const backup = JSON.parse(text);
  
  // Validar e importar dados
  const { error } = await supabase
    .from('shopping_items')
    .insert(backup.data);
    
  if (error) throw error;
};
```

### 9. Analytics

#### 9.1 Google Analytics

```bash
npm install react-ga4
```

```tsx
// src/lib/analytics.ts
import ReactGA from 'react-ga4';

export const initGA = () => {
  ReactGA.initialize('G-XXXXXXXXXX');
};

export const logPageView = () => {
  ReactGA.send({ hitType: 'pageview', page: window.location.pathname });
};

export const logEvent = (category: string, action: string, label?: string) => {
  ReactGA.event({
    category,
    action,
    label,
  });
};
```

```tsx
// src/App.tsx
useEffect(() => {
  initGA();
  logPageView();
}, []);

// Ao criar item
const handleCreate = async (data) => {
  await createItem(data);
  logEvent('Item', 'Create', data.category);
};
```

### 10. Notificações Push

```tsx
// src/utils/notifications.ts
export const requestNotificationPermission = async () => {
  if ('Notification' in window) {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  return false;
};

export const sendNotification = (title: string, options?: NotificationOptions) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/icon-192x192.png',
      badge: '/badge.png',
      ...options,
    });
  }
};

// Exemplo de uso
const handleAddItem = async (data) => {
  await createItem(data);
  sendNotification('Item Adicionado!', {
    body: `${data.name} foi adicionado à lista`,
  });
};
```

### 11. Supabase Edge Functions

Criar função serverless para enviar emails:

```bash
# Instalar Supabase CLI
npm install -g supabase

# Criar função
supabase functions new send-reminder-email
```

```ts
// supabase/functions/send-reminder-email/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';

serve(async (req) => {
  const { email, items } = await req.json();

  // Lógica para enviar email
  // Pode usar SendGrid, Resend, etc.

  return new Response(
    JSON.stringify({ success: true }),
    { headers: { 'Content-Type': 'application/json' } }
  );
});
```

### 12. Multi-tenancy (Compartilhamento)

```sql
-- Tabela de listas compartilhadas
CREATE TABLE shared_lists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  owner_id UUID REFERENCES auth.users(id) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE shared_list_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  list_id UUID REFERENCES shared_lists(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id),
  permission TEXT CHECK (permission IN ('view', 'edit')) DEFAULT 'view',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Alterar shopping_items para incluir list_id
ALTER TABLE shopping_items ADD COLUMN list_id UUID REFERENCES shared_lists(id);
```

### 13. Internacionalização (i18n)

```bash
npm install i18next react-i18next
```

```tsx
// src/i18n/config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      'dashboard.title': 'Lista de Compras',
      'item.add': 'Adicionar Item',
      'item.edit': 'Editar Item',
      'item.delete': 'Excluir Item',
      // ...
    },
  },
  en: {
    translation: {
      'dashboard.title': 'Shopping List',
      'item.add': 'Add Item',
      'item.edit': 'Edit Item',
      'item.delete': 'Delete Item',
      // ...
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'pt',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
```

```tsx
// Uso nos componentes
import { useTranslation } from 'react-i18next';

function Dashboard() {
  const { t } = useTranslation();
  
  return <h1>{t('dashboard.title')}</h1>;
}
```

### 14. Tema Dinâmico

```tsx
// src/contexts/ThemeContext.tsx
import { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark' | 'auto';

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (theme: Theme) => void;
}>({
  theme: 'light',
  setTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const root = window.document.documentElement;
    const isDark =
      theme === 'dark' ||
      (theme === 'auto' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);

    root.classList.remove('light', 'dark');
    root.classList.add(isDark ? 'dark' : 'light');
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
```

### 15. Logs e Monitoramento

```bash
npm install @sentry/react
```

```tsx
// src/main.tsx
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: 'YOUR_SENTRY_DSN',
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Sentry.ErrorBoundary fallback={<ErrorFallback />}>
      <App />
    </Sentry.ErrorBoundary>
  </React.StrictMode>
);
```

## 🎓 Recursos de Aprendizado

### Documentações Oficiais
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org
- Supabase: https://supabase.com/docs
- Tailwind: https://tailwindcss.com
- Vite: https://vitejs.dev

### Cursos e Tutoriais
- Supabase YouTube: https://www.youtube.com/@Supabase
- React Docs (novo): https://react.dev/learn
- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/

### Comunidades
- Discord Supabase: https://discord.supabase.com
- Reddit r/reactjs: https://reddit.com/r/reactjs
- Stack Overflow: Use tags [react], [supabase], [typescript]

---

**Continue aprendendo e melhorando sua aplicação! 🚀**
