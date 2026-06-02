# Lista de Compras Pessoal

Uma aplicação web completa para organização de lista de compras pessoais, permitindo que usuários gerenciem seus itens de forma eficiente através de um sistema que controla produtos, quantidades e status de compra.

## 🚀 Tecnologias

- **Vite** - Ferramenta de build
- **React** - Biblioteca de interface
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Supabase** - Backend (autenticação e banco de dados)
- **shadcn/ui** - Componentes de interface
- **React Router DOM** - Roteamento

## 📋 Funcionalidades

### Autenticação
- ✅ Cadastro de novos usuários
- ✅ Login de usuários existentes
- ✅ Recuperação de senha
- ✅ Logout seguro

### Gerenciamento de Itens
- ✅ Criar novos itens
- ✅ Visualizar todos os itens
- ✅ Editar itens existentes
- ✅ Excluir itens
- ✅ Marcar itens como comprados
- ✅ Organização por categorias
- ✅ Sistema de prioridades (baixa, média, alta)

### Dashboard
- ✅ Resumo visual de itens
- ✅ Contadores de itens pendentes e comprados
- ✅ Interface responsiva
- ✅ Feedback de ações (toasts)

## 🔧 Configuração do Supabase

### 1. Criar Projeto no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Crie uma nova conta ou faça login
3. Clique em "New Project"
4. Preencha as informações do projeto:
   - Nome do projeto
   - Senha do banco de dados
   - Região (escolha a mais próxima)
5. Aguarde a criação do projeto

### 2. Criar a Tabela no Banco de Dados

No painel do Supabase, vá em **SQL Editor** e execute o seguinte script:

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

### 3. Configurar Email de Autenticação (Opcional mas Recomendado)

1. No painel do Supabase, vá em **Authentication > Settings**
2. Configure o provedor de email
3. Personalize os templates de email se desejar

### 4. Obter as Credenciais

1. Vá em **Settings > API**
2. Copie:
   - **Project URL** (VITE_SUPABASE_URL)
   - **anon/public key** (VITE_SUPABASE_ANON_KEY)

## 🛠️ Instalação Local

### 1. Clone o repositório

\`\`\`bash
git clone <seu-repositorio>
cd lista-de-compras
\`\`\`

### 2. Instale as dependências

\`\`\`bash
npm install
\`\`\`

### 3. Configure as variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

\`\`\`bash
cp .env.example .env
\`\`\`

Edite o arquivo `.env` e adicione suas credenciais do Supabase:

\`\`\`env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-aqui
\`\`\`

### 4. Execute o projeto

\`\`\`bash
npm run dev
\`\`\`

O aplicativo estará disponível em `http://localhost:5173`

## 🚀 Deploy na Vercel

### 1. Prepare o Projeto

Certifique-se de que o arquivo `vercel.json` está configurado corretamente (já incluído no projeto).

### 2. Deploy via Vercel CLI

\`\`\`bash
# Instalar Vercel CLI (se ainda não tiver)
npm i -g vercel

# Fazer login
vercel login

# Deploy
vercel
\`\`\`

### 3. Deploy via Dashboard da Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe seu repositório do GitHub
4. Configure as variáveis de ambiente:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Clique em "Deploy"

### 4. Configurar Variáveis de Ambiente na Vercel

No dashboard da Vercel:

1. Vá em **Settings > Environment Variables**
2. Adicione as seguintes variáveis:
   - Nome: `VITE_SUPABASE_URL` | Valor: sua URL do Supabase
   - Nome: `VITE_SUPABASE_ANON_KEY` | Valor: sua chave anon do Supabase
3. Salve e faça redeploy se necessário

## 📱 Uso da Aplicação

### Primeiro Acesso

1. Acesse a aplicação
2. Clique em "Não tem conta? Cadastre-se"
3. Preencha seu email e senha (mínimo 6 caracteres)
4. Confirme seu email (verifique sua caixa de entrada)
5. Faça login com suas credenciais

### Gerenciar Lista de Compras

1. **Adicionar Item**: Clique no botão "Adicionar Item" e preencha o formulário
2. **Marcar como Comprado**: Clique no checkbox ao lado do item
3. **Editar Item**: Clique no ícone de edição (lápis)
4. **Excluir Item**: Clique no ícone de exclusão (lixeira) e confirme

### Categorias Disponíveis

- Alimentos
- Bebidas
- Higiene
- Limpeza
- Padaria
- Açougue
- Hortifruti
- Congelados
- Outros

### Prioridades

- **Alta**: Itens urgentes ou essenciais
- **Média**: Itens importantes mas não urgentes
- **Baixa**: Itens opcionais ou que podem esperar

## 🔒 Segurança

- ✅ Autenticação segura via Supabase Auth
- ✅ Row Level Security (RLS) habilitado
- ✅ Cada usuário acessa apenas seus próprios dados
- ✅ Senhas criptografadas
- ✅ Tokens de sessão seguros

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas:

1. Verifique se configurou corretamente as variáveis de ambiente
2. Confirme que criou a tabela no Supabase
3. Verifique se as políticas RLS estão ativas
4. Consulte a documentação do Supabase em [supabase.com/docs](https://supabase.com/docs)
