# Configuração do Supabase - Guia Passo a Passo

## 1. Criar Conta e Projeto

1. Acesse https://supabase.com
2. Clique em "Start your project"
3. Faça login com GitHub, Google ou Email
4. Clique em "New Project"
5. Preencha:
   - **Name**: lista-de-compras (ou nome de sua preferência)
   - **Database Password**: Crie uma senha forte e guarde-a
   - **Region**: Escolha a região mais próxima (ex: South America - São Paulo)
   - **Pricing Plan**: Free (suficiente para começar)
6. Clique em "Create new project"
7. Aguarde alguns minutos até o projeto estar pronto

## 2. Criar a Tabela no Banco de Dados

### Opção A: Via SQL Editor (Recomendado)

1. No painel esquerdo, clique em **SQL Editor**
2. Clique em **New Query**
3. Cole o seguinte código SQL:

\`\`\`sql
-- Criar tabela shopping_items
CREATE TABLE shopping_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  category TEXT NOT NULL,
  priority TEXT NOT NULL CHECK (priority IN ('baixa', 'média', 'alta')),
  purchased BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Habilitar Row Level Security
ALTER TABLE shopping_items ENABLE ROW LEVEL SECURITY;

-- Política: Usuários podem ver apenas seus próprios itens
CREATE POLICY "Users can view own items" 
  ON shopping_items FOR SELECT 
  USING (auth.uid() = user_id);

-- Política: Usuários podem inserir seus próprios itens
CREATE POLICY "Users can insert own items" 
  ON shopping_items FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- Política: Usuários podem atualizar apenas seus próprios itens
CREATE POLICY "Users can update own items" 
  ON shopping_items FOR UPDATE 
  USING (auth.uid() = user_id);

-- Política: Usuários podem deletar apenas seus próprios itens
CREATE POLICY "Users can delete own items" 
  ON shopping_items FOR DELETE 
  USING (auth.uid() = user_id);

-- Criar índice para melhor performance
CREATE INDEX shopping_items_user_id_idx ON shopping_items(user_id);
\`\`\`

4. Clique em **Run** (ou pressione Ctrl+Enter)
5. Você deve ver a mensagem "Success. No rows returned"

### Opção B: Via Table Editor

1. No painel esquerdo, clique em **Table Editor**
2. Clique em **Create a new table**
3. Configure:
   - **Name**: shopping_items
   - **Description**: Tabela para armazenar itens da lista de compras
4. Adicione as colunas:
   - `id` (uuid, primary key, default: gen_random_uuid())
   - `user_id` (uuid, foreign key para auth.users)
   - `name` (text, required)
   - `quantity` (int4, default: 1)
   - `category` (text, required)
   - `priority` (text, required)
   - `purchased` (bool, default: false)
   - `created_at` (timestamptz, default: now())
   - `updated_at` (timestamptz, default: now())
5. **IMPORTANTE**: Depois vá em SQL Editor e execute as políticas RLS (mostradas acima)

## 3. Configurar Autenticação

### Configurar Email Auth

1. No painel esquerdo, clique em **Authentication**
2. Clique em **Providers**
3. Verifique se **Email** está habilitado (deve estar por padrão)
4. Em **Settings**, você pode configurar:
   - **Site URL**: URL da sua aplicação (localhost durante desenvolvimento)
   - **Redirect URLs**: URLs permitidas para redirecionamento

### Personalizar Templates de Email (Opcional)

1. Vá em **Authentication > Email Templates**
2. Personalize os templates:
   - Confirm signup
   - Reset password
   - Magic Link

## 4. Obter Credenciais do Projeto

1. No painel esquerdo, clique em **Settings** (ícone de engrenagem)
2. Clique em **API**
3. Na seção **Project API keys**, você encontrará:
   - **Project URL**: `https://xxxxxxxxxxxxx.supabase.co`
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

## 5. Configurar Variáveis de Ambiente Localmente

1. No seu projeto, copie o arquivo `.env.example` para `.env`:
   \`\`\`bash
   cp .env.example .env
   \`\`\`

2. Edite o arquivo `.env` e adicione suas credenciais:
   \`\`\`env
   VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   \`\`\`

3. Salve o arquivo

## 6. Testar a Conexão

1. Inicie o servidor de desenvolvimento:
   \`\`\`bash
   npm run dev
   \`\`\`

2. Acesse http://localhost:5173
3. Tente criar uma conta
4. Verifique seu email para confirmar
5. Faça login

## 7. Verificar no Supabase

### Verificar Usuários

1. Vá em **Authentication > Users**
2. Você deve ver o usuário que acabou de criar

### Verificar Dados

1. Vá em **Table Editor**
2. Selecione a tabela `shopping_items`
3. Adicione alguns itens pela aplicação
4. Volte aqui e atualize - você deve ver os dados

## 8. Configurar na Vercel (Para Deploy)

1. Faça login na Vercel: https://vercel.com
2. Importe seu repositório
3. Vá em **Settings > Environment Variables**
4. Adicione:
   - Nome: `VITE_SUPABASE_URL`
   - Valor: sua URL do Supabase
   - Environment: Production, Preview, Development
5. Adicione:
   - Nome: `VITE_SUPABASE_ANON_KEY`
   - Valor: sua anon key do Supabase
   - Environment: Production, Preview, Development
6. Faça redeploy se necessário

## Troubleshooting

### Erro: "Invalid API key"
- Verifique se copiou a chave correta (anon/public, não service_role)
- Certifique-se de que não há espaços extras
- Reinicie o servidor de desenvolvimento

### Erro: "Failed to fetch"
- Verifique se a URL do Supabase está correta
- Verifique sua conexão com a internet
- Confirme que o projeto Supabase está ativo

### Erro: "Row level security policy violation"
- Certifique-se de que executou todas as políticas RLS
- Verifique se está logado
- Confirme que user_id está sendo passado corretamente

### Usuário não recebe email de confirmação
- Verifique a pasta de spam
- Em desenvolvimento, vá em Authentication > Users e confirme manualmente
- Configure um provedor de email SMTP customizado em Authentication > Settings

### Erro: "relation 'shopping_items' does not exist"
- Execute novamente o script SQL de criação da tabela
- Verifique o nome da tabela (deve ser exatamente `shopping_items`)
- Recarregue a página do Table Editor

## Recursos Adicionais

- **Documentação oficial**: https://supabase.com/docs
- **Guias de autenticação**: https://supabase.com/docs/guides/auth
- **Row Level Security**: https://supabase.com/docs/guides/auth/row-level-security
- **Comunidade Discord**: https://discord.supabase.com
