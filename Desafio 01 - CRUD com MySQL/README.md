# Desafio 01 — CRUD com MySQL

API REST dos produtos de uma cafeteria e confeitaria, com Node.js, TypeScript, Express, MySQL e Zod.

## Como rodar

Pré-requisitos: Node.js 22+ e MySQL 8.

1. Crie um usuário no MySQL (conectado como administrador):

   ```sql
   CREATE USER 'enet'@'localhost' IDENTIFIED BY 'sua_senha';
   GRANT ALL PRIVILEGES ON `enet\_%`.* TO 'enet'@'localhost';
   ```

2. Copie `.env.example` para `.env` e preencha `DB_PASSWORD`.
3. Instale, prepare o banco e suba a API:

   ```bash
   npm install
   npm run db:setup
   npm run dev
   ```

A API fica em `http://localhost:3000`.

## Endpoints

| Método | Rota | O que faz | Sucesso | Erros |
|---|---|---|---|---|
| POST | `/products` | Cadastra um produto | 201 | 400, 500 |
| GET | `/products` | Lista os produtos | 200 | 400, 500 |
| GET | `/products/:id` | Busca por id | 200 | 400, 404, 500 |
| PUT | `/products/:id` | Substitui os dados do produto | 200 | 400, 404, 500 |
| DELETE | `/products/:id` | Remove | 204 | 400, 404, 500 |

Parâmetros opcionais de `GET /products`: `page`, `limit` (máx. 100), `name` (trecho do nome), `category` e `sort` (`price_asc` ou `price_desc`).

Corpo de `POST` e `PUT` (todos os campos obrigatórios):

```json
{ "name": "Torta de limão", "category": "doce", "price": 13.9, "stock": 8 }
```

`category` aceita `cafe`, `bebida`, `doce` ou `salgado`. `price` é maior que zero e `stock` é um inteiro a partir de zero.

Erros seguem sempre o mesmo formato:

```json
{ "error": { "message": "Dados inválidos", "details": [{ "field": "price", "message": "..." }] } }
```

## Como testar

Com a API rodando, use o arquivo [`requests.http`](requests.http) (extensão REST Client do VS Code) ou importe as mesmas chamadas no Postman/Insomnia. No PowerShell:

```powershell
Invoke-RestMethod "http://localhost:3000/products?sort=price_asc" | ConvertTo-Json -Depth 4
```

```powershell
Invoke-RestMethod http://localhost:3000/products -Method Post -ContentType "application/json" -Body '{"name":"Torta de limao","category":"doce","price":13.9,"stock":8}'
```

## Camadas

```
rotas → controller (HTTP e validação) → service (regras) → repository (SQL)
```

## Consultas SQL

A tabela está em [`sql/schema.sql`](sql/schema.sql) e os dados de exemplo em [`sql/seed.sql`](sql/seed.sql). As consultas da aplicação usam parâmetros (`?`), o que evita injeção de SQL:

```sql
-- Criar
INSERT INTO products (name, category, price, stock) VALUES (?, ?, ?, ?);

-- Listar (WHERE e ORDER BY conforme os filtros pedidos)
SELECT id, name, category, price, stock, created_at FROM products
WHERE name LIKE ? AND category = ?
ORDER BY price ASC, id ASC
LIMIT ? OFFSET ?;

-- Total para a paginação
SELECT COUNT(*) AS total FROM products WHERE name LIKE ? AND category = ?;

-- Buscar por id
SELECT id, name, category, price, stock, created_at FROM products WHERE id = ?;

-- Atualizar
UPDATE products SET name = ?, category = ?, price = ?, stock = ? WHERE id = ?;

-- Remover
DELETE FROM products WHERE id = ?;
```
