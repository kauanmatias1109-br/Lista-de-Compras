# Guia Rápido de Início - Lista de Compras

## ⚡ Início Rápido (5 minutos)

### 1. Pré-requisitos
- Node.js 18+ instalado
- Conta no Supabase (gratuita)
- Conta no Vercel (gratuita) - apenas para deploy

### 2. Configurar Supabase

**2.1. Criar Projeto**
1. Acesse https://supabase.com e faça login
2. Clique em "New Project"
3. Nome: `lista-compras`
4. Senha: crie uma senha forte
5. Região: escolha a mais próxima
6. Aguarde a criação (~2 minutos)

**2.2. Criar Tabela**
1. No Supabase, vá em **SQL Editor**
2. Clique em **New Query**
3. Cole este código:

\`\`\`sql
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

ALTER TABLE shopping_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own items" ON shopping_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own items" ON shopping_items FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own items" ON shopping_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own items" ON shopping_items FOR DELETE USING (auth.uid() = user_id);

CREATE INDEX shopping_items_user_id_idx ON shopping_items(user_id);
\`\`\`

4. Clique em **Run**

**2.3. Obter Credenciais**
1. Vá em **Settings > API**
2. Copie:
   - **Project URL**
   - **anon public key**

### 3. Configurar Aplicação

**3.1. Instalar Dependências**
\`\`\`bash
npm install
\`\`\`

**3.2. Configurar Variáveis de Ambiente**
\`\`\`bash
# Copiar arquivo de exemplo
cp .env.example .env

# Editar .env e adicionar suas credenciais
# VITE_SUPABASE_URL=https://seu-projeto.supabase.co
# VITE_SUPABASE_ANON_KEY=sua-chave-aqui
\`\`\`

**3.3. Executar Localmente**
\`\`\`bash
npm run dev
\`\`\`

Acesse: http://localhost:5173

### 4. Primeiro Uso

1. **Criar Conta**:
   - Clique em "Não tem conta? Cadastre-se"
   - Digite email e senha (mín. 6 caracteres)
   - Clique em "Criar Conta"
   - Verifique seu email (pode ir para spam)
   - Confirme seu email

2. **Fazer Login**:
   - Digite email e senha
   - Clique em "Entrar"

3. **Adicionar Item**:
   - Clique em "Adicionar Item"
   - Preencha: nome, quantidade, categoria, prioridade
   - Clique em "Adicionar"

4. **Marcar como Comprado**:
   - Clique no checkbox ao lado do item

5. **Editar/Excluir**:
   - Use os ícones de lápis (editar) ou lixeira (excluir)

## 🚀 Deploy na Vercel

### Opção 1: Via GitHub (Recomendado)

1. **Preparar Repositório**:
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/lista-compras.git
   git push -u origin main
   \`\`\`

2. **Deploy**:
   - Acesse https://vercel.com
   - Clique em "New Project"
   - Importe seu repositório
   - Configure Environment Variables:
     * `VITE_SUPABASE_URL`: sua URL
     * `VITE_SUPABASE_ANON_KEY`: sua chave
   - Clique em "Deploy"

### Opção 2: Via CLI

\`\`\`bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer login
vercel login

# Deploy
vercel

# Configurar variáveis quando solicitado
\`\`\`

## 📱 Estrutura do Projeto

\`\`\`
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes shadcn/ui
│   ├── ItemDialog.tsx  # Diálogo de criar/editar item
│   ├── ItemList.tsx    # Lista de itens
│   └── ProtectedRoute.tsx # Rota protegida
├── contexts/
│   └── AuthContext.tsx # Contexto de autenticação
├── lib/
│   └── supabase.ts     # Cliente Supabase
├── pages/
│   ├── Dashboard.tsx   # Página principal
│   └── Login.tsx       # Página de login/cadastro
├── utils/
│   └── cn.ts          # Utilitário para classes CSS
├── App.tsx            # Componente raiz
└── main.tsx           # Entry point
\`\`\`

## 🔧 Scripts Disponíveis

\`\`\`bash
npm run dev      # Executar em desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview da build
\`\`\`

## ❓ Problemas Comuns

### "Invalid API key"
- Verifique se copiou a chave **anon/public** (não service_role)
- Reinicie o servidor: `npm run dev`

### "Row level security policy violation"
- Execute novamente o script SQL completo
- Verifique se está logado

### Email não chega
- Verifique spam/lixo eletrônico
- Para testes, confirme manualmente no Supabase (Authentication > Users)

### Página em branco
- Abra o console do navegador (F12)
- Verifique as credenciais no arquivo `.env`
- Certifique-se que a tabela foi criada

## 📚 Próximos Passos

- [ ] Personalizar categorias (src/components/ItemDialog.tsx)
- [ ] Adicionar filtros por categoria/prioridade
- [ ] Implementar busca de itens
- [ ] Adicionar tema dark mode
- [ ] Exportar lista em PDF
- [ ] Compartilhar lista com outros usuários

## 🆘 Suporte

- 📖 Documentação completa: `README.md`
- 🔧 Setup Supabase detalhado: `SUPABASE_SETUP.md`
- 🌐 Docs Supabase: https://supabase.com/docs
- 💬 Comunidade: https://discord.supabase.com
