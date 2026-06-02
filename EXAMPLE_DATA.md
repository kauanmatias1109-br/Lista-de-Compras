# Dados de Exemplo para Testes

## Criar Usuário de Teste

**Email**: teste@exemplo.com
**Senha**: teste123

## Itens de Exemplo para Adicionar

### Categoria: Alimentos

1. **Arroz**
   - Quantidade: 2
   - Categoria: Alimentos
   - Prioridade: Alta

2. **Feijão**
   - Quantidade: 1
   - Categoria: Alimentos
   - Prioridade: Alta

3. **Macarrão**
   - Quantidade: 3
   - Categoria: Alimentos
   - Prioridade: Média

4. **Óleo de Soja**
   - Quantidade: 1
   - Categoria: Alimentos
   - Prioridade: Média

### Categoria: Bebidas

5. **Suco de Laranja**
   - Quantidade: 2
   - Categoria: Bebidas
   - Prioridade: Baixa

6. **Refrigerante 2L**
   - Quantidade: 1
   - Categoria: Bebidas
   - Prioridade: Baixa

7. **Água Mineral**
   - Quantidade: 6
   - Categoria: Bebidas
   - Prioridade: Média

### Categoria: Higiene

8. **Sabonete**
   - Quantidade: 4
   - Categoria: Higiene
   - Prioridade: Média

9. **Pasta de Dente**
   - Quantidade: 2
   - Categoria: Higiene
   - Prioridade: Alta

10. **Shampoo**
    - Quantidade: 1
    - Categoria: Higiene
    - Prioridade: Baixa

### Categoria: Limpeza

11. **Detergente**
    - Quantidade: 3
    - Categoria: Limpeza
    - Prioridade: Média

12. **Água Sanitária**
    - Quantidade: 1
    - Categoria: Limpeza
    - Prioridade: Média

13. **Sabão em Pó**
    - Quantidade: 1
    - Categoria: Limpeza
    - Prioridade: Alta

### Categoria: Padaria

14. **Pão Frances**
    - Quantidade: 10
    - Categoria: Padaria
    - Prioridade: Alta

15. **Pão de Forma**
    - Quantidade: 1
    - Categoria: Padaria
    - Prioridade: Média

### Categoria: Açougue

16. **Frango**
    - Quantidade: 2
    - Categoria: Açougue
    - Prioridade: Alta

17. **Carne Moída**
    - Quantidade: 1
    - Categoria: Açougue
    - Prioridade: Média

### Categoria: Hortifruti

18. **Tomate**
    - Quantidade: 5
    - Categoria: Hortifruti
    - Prioridade: Alta

19. **Alface**
    - Quantidade: 1
    - Categoria: Hortifruti
    - Prioridade: Média

20. **Banana**
    - Quantidade: 1
    - Categoria: Hortifruti
    - Prioridade: Baixa

## Script SQL para Inserir Dados de Exemplo

**IMPORTANTE**: Substitua `'USER_ID_AQUI'` pelo ID real do usuário.

Para obter o user_id:
1. Vá no Supabase
2. Authentication > Users
3. Copie o UUID do usuário

\`\`\`sql
-- Inserir itens de exemplo
-- SUBSTITUA 'USER_ID_AQUI' pelo ID real do seu usuário de teste

INSERT INTO shopping_items (user_id, name, quantity, category, priority, purchased) VALUES
('USER_ID_AQUI', 'Arroz', 2, 'Alimentos', 'alta', false),
('USER_ID_AQUI', 'Feijão', 1, 'Alimentos', 'alta', false),
('USER_ID_AQUI', 'Macarrão', 3, 'Alimentos', 'média', false),
('USER_ID_AQUI', 'Óleo de Soja', 1, 'Alimentos', 'média', false),
('USER_ID_AQUI', 'Suco de Laranja', 2, 'Bebidas', 'baixa', false),
('USER_ID_AQUI', 'Refrigerante 2L', 1, 'Bebidas', 'baixa', true),
('USER_ID_AQUI', 'Água Mineral', 6, 'Bebidas', 'média', false),
('USER_ID_AQUI', 'Sabonete', 4, 'Higiene', 'média', false),
('USER_ID_AQUI', 'Pasta de Dente', 2, 'Higiene', 'alta', false),
('USER_ID_AQUI', 'Shampoo', 1, 'Higiene', 'baixa', true),
('USER_ID_AQUI', 'Detergente', 3, 'Limpeza', 'média', false),
('USER_ID_AQUI', 'Água Sanitária', 1, 'Limpeza', 'média', false),
('USER_ID_AQUI', 'Sabão em Pó', 1, 'Limpeza', 'alta', false),
('USER_ID_AQUI', 'Pão Frances', 10, 'Padaria', 'alta', false),
('USER_ID_AQUI', 'Pão de Forma', 1, 'Padaria', 'média', false),
('USER_ID_AQUI', 'Frango', 2, 'Açougue', 'alta', false),
('USER_ID_AQUI', 'Carne Moída', 1, 'Açougue', 'média', false),
('USER_ID_AQUI', 'Tomate', 5, 'Hortifruti', 'alta', false),
('USER_ID_AQUI', 'Alface', 1, 'Hortifruti', 'média', false),
('USER_ID_AQUI', 'Banana', 1, 'Hortifruti', 'baixa', true);
\`\`\`

## Como Usar os Dados de Exemplo

### Opção 1: Pela Aplicação (Recomendado)
1. Faça login na aplicação
2. Clique em "Adicionar Item" para cada item da lista acima
3. Preencha os campos conforme especificado

### Opção 2: Via SQL Editor
1. Crie um usuário pela aplicação
2. Vá no Supabase > Authentication > Users
3. Copie o UUID do usuário
4. Vá em SQL Editor
5. Cole o script acima, substituindo 'USER_ID_AQUI'
6. Execute o script

## Cenários de Teste

### Teste 1: Adicionar Item
- [x] Adicionar novo item
- [x] Validar campos obrigatórios
- [x] Verificar se aparece na lista

### Teste 2: Editar Item
- [x] Clicar no ícone de editar
- [x] Modificar informações
- [x] Salvar alterações
- [x] Verificar se foi atualizado

### Teste 3: Marcar como Comprado
- [x] Clicar no checkbox do item
- [x] Verificar se item vai para seção "Comprados"
- [x] Contador deve atualizar

### Teste 4: Excluir Item
- [x] Clicar no ícone de excluir
- [x] Confirmar exclusão no diálogo
- [x] Verificar se item foi removido

### Teste 5: Filtros e Organização
- [x] Verificar separação pendentes/comprados
- [x] Verificar contadores no dashboard
- [x] Verificar ordenação por data de criação

### Teste 6: Prioridades
- [x] Criar itens com diferentes prioridades
- [x] Verificar cores das badges (verde/amarelo/vermelho)
- [x] Verificar se tags estão corretas

### Teste 7: Categorias
- [x] Criar itens em todas as categorias
- [x] Verificar se categorias aparecem corretamente
- [x] Testar todas as opções do select

### Teste 8: Validações
- [x] Tentar criar item sem nome (deve bloquear)
- [x] Tentar quantidade negativa (deve bloquear)
- [x] Verificar mensagens de erro

### Teste 9: Autenticação
- [x] Fazer logout
- [x] Fazer login novamente
- [x] Verificar se dados persistiram
- [x] Criar segundo usuário
- [x] Verificar isolamento de dados

### Teste 10: Responsividade
- [x] Testar em mobile (Chrome DevTools)
- [x] Testar em tablet
- [x] Testar em desktop
- [x] Verificar menu e layout

## Dados Esperados no Dashboard

Após adicionar todos os 20 itens de exemplo:

- **Total de Itens**: 20
- **Pendentes**: 17
- **Comprados**: 3

### Distribuição por Categoria
- Alimentos: 4
- Bebidas: 3
- Higiene: 3
- Limpeza: 3
- Padaria: 2
- Açougue: 2
- Hortifruti: 3

### Distribuição por Prioridade
- Alta: 8
- Média: 9
- Baixa: 3
