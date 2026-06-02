# 🚀 Primeiro Uso - Lista de Compras

## Bem-vindo!

Este guia vai te ajudar a começar a usar a aplicação em **menos de 10 minutos**.

## 📋 Antes de Começar

Você vai precisar de:
- [ ] Conta no Supabase (gratuita) - https://supabase.com
- [ ] Node.js 18+ instalado
- [ ] Um editor de código (VS Code recomendado)

## 🎯 Passo a Passo Completo

### 1️⃣ Configurar Supabase (5 minutos)

#### a) Criar Projeto
1. Acesse https://supabase.com
2. Faça login ou crie uma conta
3. Clique em **"New Project"**
4. Preencha:
   - **Name**: lista-compras
   - **Database Password**: crie uma senha forte e **GUARDE**
   - **Region**: South America (São Paulo) ou mais próxima
5. Clique em **"Create new project"**
6. ⏳ Aguarde 2-3 minutos (tome um café ☕)

#### b) Criar Tabela no Banco
1. No menu lateral, clique em **SQL Editor**
2. Clique em **"New Query"**
3. **Copie e cole** este código completo:

```sql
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
```

4. Clique em **"Run"** (ou Ctrl+Enter)
5. ✅ Você deve ver: **"Success. No rows returned"**

#### c) Obter Credenciais
1. No menu lateral, clique em **⚙️ Settings**
2. Clique em **API**
3. 📋 **COPIE e GUARDE** estas informações:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbGc...` (chave longa)

### 2️⃣ Configurar Aplicação (2 minutos)

#### a) Instalar Dependências
Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

⏳ Aguarde a instalação (~1 minuto)

#### b) Configurar Variáveis de Ambiente
1. Abra o arquivo **`.env`** no editor
2. **Substitua** os valores pelas suas credenciais do Supabase:

```env
VITE_SUPABASE_URL=https://seu-projeto-aqui.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-muito-longa-aqui
```

3. **Salve o arquivo** (Ctrl+S)

> ⚠️ **IMPORTANTE**: Não compartilhe o arquivo `.env` com ninguém!

### 3️⃣ Executar Aplicação (1 minuto)

```bash
npm run dev
```

Você deve ver algo como:
```
VITE v7.3.2  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

🎉 **Sucesso!** A aplicação está rodando!

## 🎯 Primeiro Acesso

### 1. Abrir Aplicação
1. Abra o navegador
2. Acesse: **http://localhost:5173**

### 2. Criar Sua Conta
1. Você verá a tela de login
2. Clique em **"Não tem conta? Cadastre-se"**
3. Preencha:
   - **Email**: seu-email@exemplo.com
   - **Senha**: mínimo 6 caracteres
4. Clique em **"Criar Conta"**

### 3. Confirmar Email
1. ✅ Você verá: "Conta criada! Verifique seu email..."
2. Abra seu email (pode demorar 1-2 minutos)
3. **Não viu?** Verifique SPAM/Lixo Eletrônico
4. Clique no link de confirmação

> 💡 **Dica para Testes**: Se não quiser esperar email, confirme manualmente:
> - Vá no Supabase > Authentication > Users
> - Encontre seu usuário
> - Clique nos 3 pontinhos > "Confirm Email"

### 4. Fazer Login
1. Volte para a aplicação
2. Digite email e senha
3. Clique em **"Entrar"**
4. 🎊 Bem-vindo ao Dashboard!

## ✅ Usando a Aplicação

### Adicionar Seu Primeiro Item

1. No Dashboard, clique no botão **"+ Adicionar Item"**

2. Preencha o formulário:
   - **Nome do Produto**: Arroz
   - **Quantidade**: 2
   - **Categoria**: Alimentos
   - **Prioridade**: Alta

3. Clique em **"Adicionar"**

4. ✅ Você verá a notificação: "Item criado!"

5. O item aparece na lista! 🎉

### Adicionar Mais Itens (Sugestões)

Experimente adicionar:

**Item 2:**
- Nome: Feijão
- Quantidade: 1
- Categoria: Alimentos
- Prioridade: Alta

**Item 3:**
- Nome: Sabonete
- Quantidade: 4
- Categoria: Higiene
- Prioridade: Média

**Item 4:**
- Nome: Refrigerante 2L
- Quantidade: 1
- Categoria: Bebidas
- Prioridade: Baixa

### Testar Funcionalidades

#### ✅ Marcar como Comprado
1. Clique no **checkbox** ao lado de um item
2. Item muda para seção "Comprados"
3. Contador atualiza automaticamente

#### ✏️ Editar Item
1. Clique no **ícone de lápis** (editar)
2. Modifique alguma informação
3. Clique em **"Salvar"**
4. Alterações são aplicadas

#### 🗑️ Excluir Item
1. Clique no **ícone de lixeira** (excluir)
2. Confirme a exclusão
3. Item é removido

#### 🚪 Logout
1. Clique em **"Sair"** no canto superior direito
2. Você volta para tela de login
3. Seus dados estão salvos!

## 📊 Entendendo o Dashboard

### Cards Superiores
- **Total de Itens**: Quantidade total na lista
- **Pendentes**: Itens ainda não comprados
- **Comprados**: Itens já adquiridos

### Seções da Lista
- **Pendentes**: Itens que você ainda precisa comprar
- **Comprados**: Itens já marcados como comprados

### Cores das Prioridades
- 🔴 **Vermelho**: Alta (urgente, importante)
- 🟡 **Amarelo**: Média (importante, não urgente)
- 🟢 **Verde**: Baixa (pode esperar)

## 🎓 Próximos Passos

Agora que você já sabe o básico:

### Para Usuários
- [ ] Crie sua lista de compras completa
- [ ] Organize por categorias
- [ ] Use prioridades para planejar
- [ ] Marque itens conforme compra

### Para Desenvolvedores
- [ ] Explore o código em `src/`
- [ ] Leia `CUSTOMIZATION.md` para personalizar
- [ ] Veja `PROJECT_STRUCTURE.md` para entender arquitetura
- [ ] Consulte `README.md` para documentação completa

## ❓ Problemas Comuns

### "Invalid API key"
**Solução:**
1. Verifique se copiou a chave **anon/public** (não service_role)
2. Confirme que colou no `.env` corretamente
3. Reinicie o servidor: Ctrl+C e `npm run dev` novamente

### "Failed to fetch"
**Solução:**
1. Verifique se a URL do Supabase está correta
2. Confirme que o projeto Supabase está ativo
3. Teste sua conexão com a internet

### Página em Branco
**Solução:**
1. Abra o console do navegador (F12)
2. Veja os erros em vermelho
3. Verifique se executou o SQL no Supabase
4. Confirme que o `.env` está configurado

### Email Não Chega
**Solução:**
1. Verifique SPAM/Lixo eletrônico
2. Aguarde até 5 minutos
3. Para testes, confirme manualmente no Supabase:
   - Authentication > Users > seu usuário > "Confirm Email"

### "Row level security policy violation"
**Solução:**
1. Certifique-se que executou **TODO** o script SQL
2. Verifique se está logado na aplicação
3. Se persistir, delete e recrie a tabela

## 🆘 Precisa de Ajuda?

### Documentação
- 📘 Guia Completo: `README.md`
- ⚡ Início Rápido: `QUICK_START.md`
- 🔧 Setup Supabase: `SUPABASE_SETUP.md`
- 🎨 Personalização: `CUSTOMIZATION.md`

### Recursos Online
- 📚 Docs Supabase: https://supabase.com/docs
- 💬 Discord Supabase: https://discord.supabase.com
- 🐛 Issues GitHub: (se disponível no seu repositório)

## 🎉 Parabéns!

Você configurou e está usando a aplicação Lista de Compras! 

**Dicas finais:**
- ⭐ Favorite o projeto
- 📱 Use no celular também (responsivo)
- 🚀 Faça deploy na Vercel quando quiser acessar de qualquer lugar
- 💡 Personalize conforme suas necessidades

---

**Desenvolvido com ❤️ para facilitar suas compras!**
