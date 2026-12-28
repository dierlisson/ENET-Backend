# Desafio 02 — MongoDB básico

API REST das tarefas da equipe de uma cafeteria, com Node.js, TypeScript, Express, MongoDB (driver oficial) e Zod.

## Como rodar

Pré-requisitos: Node.js 22+ e MongoDB rodando.

1. Copie `.env.example` para `.env`. Ajuste `MONGODB_URI` se o seu MongoDB não estiver em `127.0.0.1:27017` ou exigir senha.
2. Instale, prepare o banco e suba a API:

   ```bash
   npm install
   npm run db:setup
   npm run dev
   ```

A API fica em `http://localhost:3000`. O `db:setup` cria os índices e, se a coleção estiver vazia, insere tarefas de exemplo.

## O documento

Cada tarefa é um documento da coleção `tasks`:

```json
{
  "_id": "6b32b0320ee15eb49b4e8ab5",
  "title": "Repor leite e chantilly",
  "description": "Conferir a validade antes de guardar",
  "status": "pending",
  "tags": ["estoque"],
  "createdAt": "2026-12-28T18:00:00.000Z"
}
```

| Campo | Regra |
|---|---|
| `title` | obrigatório, de 2 a 120 caracteres |
| `description` | opcional, até 1000 caracteres |
| `status` | `pending` (padrão), `in_progress` ou `done` |
| `tags` | até 10, gravadas em minúsculas e sem repetição |
| `createdAt` | preenchido pelo servidor |

## Endpoints

| Método | Rota | O que faz | Sucesso | Erros |
|---|---|---|---|---|
| POST | `/tasks` | Cadastra uma tarefa | 201 | 400, 500 |
| GET | `/tasks` | Lista, da mais nova para a mais antiga | 200 | 400, 500 |
| PATCH | `/tasks/:id/status` | Muda o status | 200 | 400, 404, 500 |
| DELETE | `/tasks/:id` | Remove (soft delete) | 204 | 400, 404, 500 |

Filtros de `GET /tasks`, que podem ser combinados:

| Parâmetro | Exemplo | Consulta no MongoDB |
|---|---|---|
| `status` | `?status=pending` | `{ status: { $eq: "pending" } }` |
| `status` (vários) | `?status=pending,done` | `{ status: { $in: [...] } }` |
| `tag` | `?tag=estoque,cafe` | `{ tags: { $in: [...] } }` |
| `title` | `?title=leite` | `{ title: { $regex: "leite", $options: "i" } }` |

Erros seguem sempre o mesmo formato:

```json
{ "error": { "message": "Dados inválidos", "details": [{ "field": "status", "message": "..." }] } }
```

## Soft delete

`DELETE` não apaga o documento: grava o campo `deletedAt`. Tarefas com esse campo somem da listagem e respondem 404 ao serem alteradas.

## Como testar

Com a API rodando, use o arquivo [`requests.http`](requests.http) (extensão REST Client do VS Code) ou o PowerShell:

```powershell
Invoke-RestMethod "http://localhost:3000/tasks?status=pending" | ConvertTo-Json -Depth 4
```

```powershell
$t = Invoke-RestMethod http://localhost:3000/tasks -Method Post -ContentType "application/json" -Body '{"title":"Montar a vitrine","tags":["balcao"]}'; $t
```

```powershell
Invoke-RestMethod "http://localhost:3000/tasks/$($t._id)/status" -Method Patch -ContentType "application/json" -Body '{"status":"done"}'
```

```powershell
Invoke-RestMethod "http://localhost:3000/tasks/$($t._id)" -Method Delete
```

## Camadas

```
rotas → controller (HTTP e validação) → service (regras) → repository (MongoDB)
```
