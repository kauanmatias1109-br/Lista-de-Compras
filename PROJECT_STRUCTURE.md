# Estrutura do Projeto - Lista de Compras

## 📁 Estrutura de Diretórios

```
lista-de-compras/
├── dist/                          # Build de produção (gerado)
├── node_modules/                  # Dependências (gerado)
├── public/                        # Arquivos públicos estáticos
├── src/                          # Código fonte
│   ├── components/               # Componentes React
│   │   ├── ui/                  # Componentes shadcn/ui
│   │   │   ├── button.tsx       # Componente Button
│   │   │   ├── card.tsx         # Componente Card
│   │   │   ├── checkbox.tsx     # Componente Checkbox
│   │   │   ├── dialog.tsx       # Componente Dialog
│   │   │   ├── input.tsx        # Componente Input
│   │   │   ├── label.tsx        # Componente Label
│   │   │   ├── select.tsx       # Componente Select
│   │   │   ├── toast.tsx        # Componente Toast
│   │   │   ├── toaster.tsx      # Toast Provider
│   │   │   └── use-toast.ts     # Hook do Toast
│   │   ├── ItemDialog.tsx       # Dialog criar/editar item
│   │   ├── ItemList.tsx         # Lista de itens
│   │   └── ProtectedRoute.tsx   # Rota protegida
│   ├── contexts/                # Contexts do React
│   │   └── AuthContext.tsx      # Contexto de autenticação
│   ├── lib/                     # Bibliotecas e configurações
│   │   └── supabase.ts          # Cliente Supabase + tipos
│   ├── pages/                   # Páginas da aplicação
│   │   ├── Dashboard.tsx        # Página principal (dashboard)
│   │   └── Login.tsx            # Página de login/cadastro
│   ├── utils/                   # Utilitários
│   │   └── cn.ts               # Utilitário para classes CSS
│   ├── App.tsx                  # Componente raiz
│   ├── index.css                # Estilos globais + Tailwind
│   ├── main.tsx                 # Entry point
│   └── vite-env.d.ts           # Tipos do Vite
├── .env                         # Variáveis de ambiente (local)
├── .env.example                 # Exemplo de variáveis
├── .gitignore                   # Arquivos ignorados pelo Git
├── CHECKLIST.md                 # Checklist de funcionalidades
├── CUSTOMIZATION.md             # Guia de personalização
├── EXAMPLE_DATA.md              # Dados de exemplo
├── index.html                   # HTML principal
├── package.json                 # Dependências e scripts
├── PROJECT_STRUCTURE.md         # Este arquivo
├── QUICK_START.md               # Guia rápido
├── README.md                    # Documentação principal
├── SUPABASE_SETUP.md           # Setup do Supabase
├── tsconfig.json                # Configuração TypeScript
├── vercel.json                  # Configuração Vercel
└── vite.config.ts               # Configuração Vite

```

## 📄 Descrição dos Arquivos Principais

### Configuração

#### `package.json`
Gerencia dependências e scripts do projeto.
- **dependencies**: Bibliotecas usadas em produção
- **devDependencies**: Ferramentas de desenvolvimento
- **scripts**: Comandos npm (dev, build, preview)

#### `vite.config.ts`
Configuração do Vite (ferramenta de build).
- Plugins (React, Tailwind)
- Path aliases (@/)
- Configurações de build

#### `tsconfig.json`
Configuração do TypeScript.
- Target ES2020
- Strict mode habilitado
- Path mapping (@/* → src/*)

#### `.env`
Variáveis de ambiente (não commitado).
- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY

#### `vercel.json`
Configuração para deploy na Vercel.
- Build command
- Output directory
- Rewrites para SPA

### Código Fonte

#### `src/main.tsx`
Entry point da aplicação.
- Renderiza App no DOM
- Importa estilos globais

#### `src/App.tsx`
Componente raiz.
- Providers (AuthProvider)
- Roteamento principal
- Toast notifications

#### `src/index.css`
Estilos globais.
- Diretivas Tailwind
- Reset CSS
- Estilos customizados

#### `src/vite-env.d.ts`
Definições de tipos para Vite.
- Interface ImportMetaEnv
- Variáveis de ambiente tipadas

### Contextos

#### `src/contexts/AuthContext.tsx`
Gerenciamento de autenticação.
- **Estado**: user, session, loading
- **Funções**: signUp, signIn, signOut, resetPassword
- **Provider**: AuthProvider
- **Hook**: useAuth()

### Páginas

#### `src/pages/Login.tsx`
Página de autenticação.
- Formulário de login
- Formulário de cadastro
- Recuperação de senha
- Alternância entre modos
- Validações
- Feedback visual

#### `src/pages/Dashboard.tsx`
Página principal após login.
- **Resumo**: Cards com estatísticas
- **Lista**: Todos os itens do usuário
- **CRUD**: Operações completas
- **Header**: Informações do usuário e logout
- **Estados**: loading, empty, error

### Componentes

#### `src/components/ProtectedRoute.tsx`
Wrapper para rotas protegidas.
- Verifica autenticação
- Redireciona para login se necessário
- Loading state durante verificação

#### `src/components/ItemDialog.tsx`
Modal para criar/editar itens.
- Formulário completo
- Validações
- Modo criar vs editar
- Integração com Select
- Reset automático

#### `src/components/ItemList.tsx`
Lista de itens com interações.
- Separação pendentes/comprados
- Checkbox para marcar como comprado
- Botões editar/excluir
- Dialog de confirmação
- Badges de prioridade

### Componentes UI (shadcn/ui)

Todos seguem o padrão shadcn/ui com Radix UI:

#### `src/components/ui/button.tsx`
Botão com variantes.
- default, destructive, outline, secondary, ghost, link
- Tamanhos: default, sm, lg, icon

#### `src/components/ui/input.tsx`
Campo de entrada de texto.
- Suporta todos os tipos HTML
- Estilização consistente
- Estados: focus, disabled

#### `src/components/ui/label.tsx`
Label para formulários.
- Acessibilidade
- Associação com inputs

#### `src/components/ui/card.tsx`
Container para conteúdo.
- CardHeader, CardTitle, CardDescription
- CardContent, CardFooter
- Layout flexível

#### `src/components/ui/dialog.tsx`
Modal/Dialog.
- Overlay escuro
- Animações de entrada/saída
- DialogHeader, DialogTitle, DialogDescription
- DialogFooter para ações
- Botão de fechar

#### `src/components/ui/select.tsx`
Dropdown de seleção.
- SelectTrigger, SelectContent
- SelectItem para opções
- Scroll automático
- Teclado acessível

#### `src/components/ui/checkbox.tsx`
Caixa de seleção.
- Estados: checked, unchecked
- Ícone de check
- Acessibilidade

#### `src/components/ui/toast.tsx`
Notificações temporárias.
- Variantes: default, destructive
- Posicionamento configurável
- Auto-dismiss
- Título e descrição

#### `src/components/ui/use-toast.ts`
Hook e lógica do Toast.
- Gerenciamento de estado
- Funções: toast(), dismiss()
- Queue de notificações

#### `src/components/ui/toaster.tsx`
Provider do Toast.
- Renderiza toasts ativos
- Viewport configurável

### Biblioteca

#### `src/lib/supabase.ts`
Cliente e tipos do Supabase.
- Inicialização do cliente
- Type ShoppingItem
- Validação de env vars
- Exportações centralizadas

### Utilitários

#### `src/utils/cn.ts`
Utilitário para merge de classes CSS.
- Combina clsx e tailwind-merge
- Evita conflitos de classes
- Usado em todos os componentes UI

## 🔄 Fluxo de Dados

### 1. Autenticação
```
Login.tsx
    ↓ (signIn)
AuthContext
    ↓ (Supabase Auth)
Session criada
    ↓
ProtectedRoute permite acesso
    ↓
Dashboard.tsx
```

### 2. Carregamento de Itens
```
Dashboard.tsx (useEffect)
    ↓
supabase.from('shopping_items').select()
    ↓ (RLS aplica user_id filter)
Apenas itens do usuário logado
    ↓
setItems(data)
    ↓
ItemList renderiza
```

### 3. Criar Item
```
Dashboard.tsx (botão Adicionar)
    ↓
ItemDialog abre (dialogOpen = true)
    ↓
Usuário preenche formulário
    ↓
handleSave → handleCreateItem
    ↓
supabase.insert({ ...data, user_id })
    ↓ (RLS valida user_id)
Item criado no banco
    ↓
loadItems() recarrega lista
    ↓
Toast de sucesso
```

### 4. Editar Item
```
ItemList (botão editar)
    ↓
setEditingItem(item)
    ↓
ItemDialog abre pré-preenchido
    ↓
Usuário modifica campos
    ↓
handleSave → handleUpdateItem
    ↓
supabase.update({ ...data })
    ↓ (RLS valida ownership)
Item atualizado
    ↓
loadItems() recarrega
    ↓
Toast de sucesso
```

### 5. Excluir Item
```
ItemList (botão excluir)
    ↓
Dialog de confirmação
    ↓
Usuário confirma
    ↓
handleDelete
    ↓
supabase.delete().eq('id', id)
    ↓ (RLS valida ownership)
Item removido
    ↓
loadItems() recarrega
    ↓
Toast de sucesso
```

### 6. Marcar como Comprado
```
ItemList (checkbox)
    ↓
onTogglePurchased
    ↓
handleUpdateItem({ purchased: !current })
    ↓
supabase.update()
    ↓
Item atualizado
    ↓
loadItems() recarrega
    ↓
Item move de seção visualmente
```

## 🔐 Segurança

### Row Level Security (RLS)

Todas as queries passam pelo RLS do Supabase:

```
Query do Frontend
    ↓
Supabase verifica auth.uid()
    ↓
Aplica políticas RLS
    ↓
Retorna apenas dados permitidos
```

**Políticas Ativas:**
- SELECT: `auth.uid() = user_id`
- INSERT: `auth.uid() = user_id`
- UPDATE: `auth.uid() = user_id`
- DELETE: `auth.uid() = user_id`

## 🎯 Estados da Aplicação

### Estados de Autenticação
- **loading**: verificando sessão
- **authenticated**: usuário logado
- **unauthenticated**: sem sessão

### Estados do Dashboard
- **loading**: carregando itens
- **loaded**: itens carregados
- **empty**: sem itens
- **error**: erro ao carregar

### Estados de Dialogs
- **closed**: dialog fechado
- **create**: modo criação
- **edit**: modo edição

## 🚀 Build e Deploy

### Build Local
```bash
npm run build
    ↓
Vite compila TypeScript → JavaScript
    ↓
Tailwind processa CSS
    ↓
Otimiza e minifica
    ↓
Gera dist/index.html (SPA)
```

### Deploy Vercel
```bash
git push
    ↓
Vercel detecta push
    ↓
Executa npm run build
    ↓
Injeta variáveis de ambiente
    ↓
Publica em CDN global
    ↓
URL de produção disponível
```

## 📱 Performance

### Otimizações Implementadas
- Code splitting (React.lazy possível)
- Tree shaking (Vite)
- Minificação (terser)
- CSS purging (Tailwind)
- Índice no banco (user_id)
- Queries eficientes (select específico)

### Tamanho do Bundle
- **index.html**: ~585 KB
- **gzip**: ~170 KB
- Tempo de build: ~4s

## 🧪 Testes

### Áreas para Testar
1. Autenticação (cadastro, login, logout)
2. CRUD de itens (criar, ler, editar, excluir)
3. Marcar como comprado
4. Filtros e ordenação
5. Responsividade
6. Validações
7. Mensagens de erro
8. Loading states
9. Empty states

### Ferramentas Sugeridas
- Jest + React Testing Library
- Cypress (E2E)
- Playwright (E2E)

## 📚 Tecnologias Detalhadas

### Frontend
- **React 19**: Biblioteca UI
- **TypeScript 5**: Tipagem estática
- **Vite 7**: Build tool
- **Tailwind CSS 4**: Utility-first CSS
- **shadcn/ui**: Componentes

### Backend (Supabase)
- **PostgreSQL**: Banco de dados
- **PostgREST**: API REST automática
- **GoTrue**: Autenticação
- **Realtime**: Subscriptions (não usado ainda)

### Bibliotecas Auxiliares
- **@supabase/supabase-js**: Cliente oficial
- **@radix-ui**: Primitivos de UI
- **lucide-react**: Ícones
- **class-variance-authority**: Variantes CSS
- **clsx + tailwind-merge**: Merge de classes

## 🔮 Próximas Melhorias Possíveis

1. **Real-time**: Sincronização em tempo real
2. **Offline**: Service Worker + IndexedDB
3. **PWA**: Instalável no mobile
4. **Compartilhamento**: Listas colaborativas
5. **Estatísticas**: Gráficos e análises
6. **Exportação**: PDF, Excel
7. **Lembretes**: Notificações push
8. **Fotos**: Upload de imagens de produtos
9. **Preços**: Controle de gastos
10. **Histórico**: Compras anteriores
