# Guia de Personalização

Este guia mostra como personalizar a aplicação Lista de Compras de acordo com suas necessidades.

## 🎨 Cores e Tema

### Alterar Cores Principais

As cores são controladas pelo Tailwind CSS. Para alterar as cores principais:

**Arquivo**: `src/components/ui/*.tsx`

#### Exemplos de Alterações:

**Mudar cor do botão principal:**
```tsx
// De azul para verde
className="bg-slate-900" → className="bg-green-600"
className="hover:bg-slate-900/90" → className="hover:bg-green-700"
```

**Mudar cor de prioridades:**
```tsx
// src/components/ItemList.tsx
const priorityColors = {
  baixa: 'bg-blue-100 text-blue-800',    // Personalizar
  média: 'bg-purple-100 text-purple-800', // Personalizar
  alta: 'bg-orange-100 text-orange-800',  // Personalizar
};
```

### Alterar Gradiente de Fundo

**Arquivos**: `src/pages/Login.tsx` e `src/pages/Dashboard.tsx`

```tsx
// Mudar de azul/indigo para rosa/laranja
className="bg-gradient-to-br from-blue-50 to-indigo-100"
// para
className="bg-gradient-to-br from-pink-50 to-orange-100"
```

## 📝 Categorias

### Adicionar/Remover Categorias

**Arquivo**: `src/components/ItemDialog.tsx`

```tsx
const categories = [
  'Alimentos',
  'Bebidas',
  'Higiene',
  'Limpeza',
  'Padaria',
  'Açougue',
  'Hortifruti',
  'Congelados',
  'Outros',
  // Adicione suas categorias aqui:
  'Eletrônicos',
  'Pet Shop',
  'Farmácia',
];
```

## 🎯 Prioridades

### Alterar Níveis de Prioridade

**Arquivo**: `src/lib/supabase.ts`

```tsx
// Alterar tipos
priority: 'baixa' | 'média' | 'alta';
// para
priority: 'urgente' | 'normal' | 'pode_esperar';
```

**Não esqueça de atualizar também:**

1. `src/components/ItemDialog.tsx` - options do Select
2. `src/components/ItemList.tsx` - priorityColors e priorityLabels
3. Banco de dados Supabase - constraint CHECK

**SQL para atualizar no Supabase:**
```sql
ALTER TABLE shopping_items 
DROP CONSTRAINT shopping_items_priority_check;

ALTER TABLE shopping_items
ADD CONSTRAINT shopping_items_priority_check
CHECK (priority IN ('urgente', 'normal', 'pode_esperar'));
```

## 🏷️ Adicionar Novos Campos

### Exemplo: Adicionar Campo "Marca"

**1. Atualizar tipo no TypeScript:**
```tsx
// src/lib/supabase.ts
export type ShoppingItem = {
  id: string;
  user_id: string;
  name: string;
  quantity: number;
  category: string;
  priority: 'baixa' | 'média' | 'alta';
  purchased: boolean;
  brand?: string; // NOVO CAMPO
  created_at: string;
  updated_at: string;
};
```

**2. Adicionar campo no formulário:**
```tsx
// src/components/ItemDialog.tsx
const [brand, setBrand] = useState('');

// No formulário, adicionar:
<div className="space-y-2">
  <Label htmlFor="brand">Marca (opcional)</Label>
  <Input
    id="brand"
    placeholder="Ex: Tio João, Camil..."
    value={brand}
    onChange={(e) => setBrand(e.target.value)}
  />
</div>

// No handleSubmit:
onSave({
  name,
  quantity,
  category,
  priority,
  brand, // Incluir
  purchased: item?.purchased || false,
});
```

**3. Atualizar banco de dados:**
```sql
-- No Supabase SQL Editor
ALTER TABLE shopping_items
ADD COLUMN brand TEXT;
```

**4. Exibir na lista:**
```tsx
// src/components/ItemList.tsx
<div className="flex items-center space-x-3 mt-1">
  <p className="text-sm text-gray-500">Qtd: {item.quantity}</p>
  <span className="text-gray-300">•</span>
  <p className="text-sm text-gray-500">{item.category}</p>
  {item.brand && (
    <>
      <span className="text-gray-300">•</span>
      <p className="text-sm text-gray-500">{item.brand}</p>
    </>
  )}
</div>
```

## 🔍 Adicionar Busca/Filtro

### Exemplo: Buscar por Nome

**src/pages/Dashboard.tsx**

```tsx
// Adicionar state
const [searchTerm, setSearchTerm] = useState('');

// Adicionar filtro
const filteredItems = items.filter(item =>
  item.name.toLowerCase().includes(searchTerm.toLowerCase())
);

// Adicionar input de busca no JSX
<div className="mb-4">
  <Input
    type="search"
    placeholder="Buscar item..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>

// Passar filteredItems ao invés de items
<ItemList items={filteredItems} ... />
```

### Exemplo: Filtrar por Categoria

```tsx
// Adicionar state
const [selectedCategory, setSelectedCategory] = useState('Todas');

// Filtro
const filteredItems = items.filter(item =>
  selectedCategory === 'Todas' || item.category === selectedCategory
);

// Select para escolher categoria
<Select value={selectedCategory} onValueChange={setSelectedCategory}>
  <SelectTrigger>
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="Todas">Todas</SelectItem>
    <SelectItem value="Alimentos">Alimentos</SelectItem>
    {/* ... outras categorias */}
  </SelectContent>
</Select>
```

## 📊 Adicionar Gráficos/Estatísticas

### Exemplo: Gráfico de Pizza com Recharts

**1. Instalar biblioteca:**
```bash
npm install recharts
```

**2. Criar componente:**
```tsx
// src/components/CategoryChart.tsx
import { PieChart, Pie, Cell } from 'recharts';

export function CategoryChart({ items }) {
  const categoryCount = items.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(categoryCount).map(([name, value]) => ({
    name,
    value,
  }));

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <PieChart width={400} height={400}>
      <Pie
        data={data}
        cx={200}
        cy={200}
        labelLine={false}
        label
        outerRadius={80}
        fill="#8884d8"
        dataKey="value"
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
    </PieChart>
  );
}
```

## 💾 Exportar Lista

### Exemplo: Exportar como Texto

```tsx
// src/pages/Dashboard.tsx

const exportToText = () => {
  const text = items.map(item => 
    `${item.purchased ? '✓' : '○'} ${item.name} - Qtd: ${item.quantity} - ${item.category}`
  ).join('\n');
  
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'lista-de-compras.txt';
  a.click();
};

// Adicionar botão
<Button onClick={exportToText}>
  Exportar Lista
</Button>
```

## 🌙 Dark Mode

### Implementar Tema Escuro

**1. Adicionar toggle:**
```tsx
// src/contexts/ThemeContext.tsx
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
```

**2. Adicionar classes dark:**
```tsx
// Exemplo de componente
className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
```

## 🔔 Notificações

### Adicionar Lembretes

```tsx
// Exemplo com Web Push API ou emails via Supabase Edge Functions
// Ver documentação: https://supabase.com/docs/guides/functions
```

## 📱 PWA (Progressive Web App)

### Tornar a aplicação instalável

**1. Instalar plugin:**
```bash
npm install vite-plugin-pwa -D
```

**2. Configurar vite.config.ts:**
```ts
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    // ... outros plugins
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Lista de Compras',
        short_name: 'Compras',
        description: 'Organize sua lista de compras',
        theme_color: '#1e40af',
        icons: [
          {
            src: '/icon-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
});
```

## 🌐 Internacionalização (i18n)

### Adicionar múltiplos idiomas

**1. Instalar i18next:**
```bash
npm install react-i18next i18next
```

**2. Configurar:**
```tsx
// src/i18n/config.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n.use(initReactI18next).init({
  resources: {
    pt: {
      translation: {
        'add_item': 'Adicionar Item',
        'edit_item': 'Editar Item',
      },
    },
    en: {
      translation: {
        'add_item': 'Add Item',
        'edit_item': 'Edit Item',
      },
    },
  },
  lng: 'pt',
  fallbackLng: 'pt',
});
```

## 🤝 Compartilhar Lista

### Permitir Múltiplos Usuários

**1. Criar tabela de compartilhamento:**
```sql
CREATE TABLE shared_lists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users(id),
  shared_with_id UUID REFERENCES auth.users(id),
  permission TEXT CHECK (permission IN ('view', 'edit')),
  created_at TIMESTAMP DEFAULT NOW()
);
```

**2. Atualizar políticas RLS:**
```sql
-- Adicionar política para ver itens compartilhados
CREATE POLICY "Users can view shared items"
ON shopping_items FOR SELECT
USING (
  auth.uid() = user_id OR
  auth.uid() IN (
    SELECT shared_with_id FROM shared_lists 
    WHERE owner_id = shopping_items.user_id
  )
);
```

## 🎨 Personalizar Aparência Completa

### Usar seu próprio design system

Substitua os componentes shadcn/ui pelos seus próprios ou use outras bibliotecas como:
- Material-UI
- Chakra UI
- Ant Design
- Mantine

## 💡 Dicas Finais

1. **Sempre teste** suas mudanças antes de fazer deploy
2. **Faça backup** do banco de dados antes de alterações grandes
3. **Versionamento**: use Git para controlar mudanças
4. **Documentação**: mantenha a documentação atualizada
5. **Performance**: otimize queries do Supabase se tiver muitos dados

## 📚 Recursos

- Tailwind CSS: https://tailwindcss.com/docs
- Supabase: https://supabase.com/docs
- shadcn/ui: https://ui.shadcn.com
- React: https://react.dev
- TypeScript: https://www.typescriptlang.org/docs
