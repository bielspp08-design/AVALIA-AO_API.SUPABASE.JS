# 📦 Dashboard de Inventário — Digital Express

## 📄 Documentação Técnica (README)

Este projeto implementa um sistema de inventário integrado ao Supabase utilizando sua API REST automática. A aplicação permite gerenciar produtos, controlar estoque e simular operações reais como vendas.

---

## 🔗 Uso da API REST do Supabase

O Supabase fornece automaticamente uma API REST baseada nas tabelas do banco de dados. Neste projeto, utilizamos a tabela:

```
/rest/v1/produtos
```

Todas as operações (CRUD) são feitas via requisições HTTP usando a Fetch API.

### 🔐 Headers obrigatórios

```js
{
  "apikey": "SUA_API_KEY",
  "Authorization": "Bearer SUA_API_KEY",
  "Content-Type": "application/json"
}
```

---

## 📌 Rotas Utilizadas

### 📥 GET — Listar Produtos

Retorna todos os produtos cadastrados no estoque.

```
GET /rest/v1/produtos
```

Também é possível aplicar filtros, por exemplo:

```
GET /rest/v1/produtos?quantidade=lt.5
```

(Usado para identificar estoque baixo)

---

### ➕ POST — Adicionar Produto

Adiciona um novo produto ao banco.

```
POST /rest/v1/produtos
```

O corpo da requisição deve conter:

```json
{
  "nome": "Mouse",
  "categoria": "Eletrônicos",
  "quantidade": 10,
  "preco": 50.00
}
```

---

### ✏️ PATCH — Atualizar Quantidade

Atualiza apenas a quantidade de um produto específico.

```
PATCH /rest/v1/produtos?id=eq.ID
```

Exemplo de corpo:

```json
{
  "quantidade": 9
}
```

---

### ❌ DELETE — Remover Produto

Remove um produto do banco de dados.

```
DELETE /rest/v1/produtos?id=eq.ID
```

---

## 🧪 Como Testar (Simulação de Venda)

Abaixo está um passo a passo para simular a venda de um produto no sistema:

---

### ✅ Passo 1: Consultar o produto "Mouse"

Faça uma requisição filtrando pelo nome:

```
GET /rest/v1/produtos?nome=eq.Mouse
```

Exemplo em JavaScript:

```js
const response = await fetch(`${URL}?nome=eq.Mouse`, {
  headers: HEADERS
});
const produto = await response.json();
```

---

### ✅ Passo 2: Pegar o ID e a quantidade atual

Após obter o produto, capture as informações necessárias:

```js
const id = produto[0].id;
const quantidadeAtual = produto[0].quantidade;
```

---

### ✅ Passo 3: Atualizar subtraindo 1 unidade

Simule a venda reduzindo o estoque:

```js
const novaQuantidade = quantidadeAtual - 1;

await fetch(`${URL}?id=eq.${id}`, {
  method: 'PATCH',
  headers: HEADERS,
  body: JSON.stringify({
    quantidade: novaQuantidade
  })
});
```

---

## ⚠️ Boas Práticas Implementadas

* Validação para impedir preços menores ou iguais a zero.
* Controle para evitar estoque negativo.
* Filtro de produtos com estoque baixo.
* Cálculo do valor total do estoque.

---

## 📄 Conclusão

Este sistema demonstra a integração completa entre front-end e banco de dados utilizando a API REST do Supabase, permitindo operações reais de inventário como cadastro, consulta, atualização e remoção de produtos.

---
