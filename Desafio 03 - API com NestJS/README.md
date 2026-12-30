# Desafio 03 — API com NestJS

API REST do cadastro de funcionários de uma cafeteria, com NestJS 12, TypeScript e validação por DTOs.

## Como rodar

Pré-requisito: Node.js 22+. Este desafio não usa banco de dados.

```bash
npm install
npm run dev
```

A API fica em `http://localhost:3000`. Para mudar a porta, copie `.env.example` para `.env` e ajuste `PORT`.

> Os funcionários ficam em memória: ao reiniciar a API, o cadastro volta vazio.

## O usuário

| Campo | Regra |
|---|---|
| `id` | UUID gerado pelo servidor |
| `name` | obrigatório, de 2 a 100 caracteres |
| `email` | obrigatório, válido e único (gravado em minúsculas) |
| `role` | obrigatório, `admin` ou `member` |

## Endpoints

| Método | Rota | O que faz | Sucesso | Erros |
|---|---|---|---|---|
| POST | `/users` | Cadastra um funcionário | 201 | 400, 409 |
| GET | `/users` | Lista; aceita `?role=admin` ou `?role=member` | 200 | 400 |
| GET | `/users/:id` | Busca pelo id | 200 | 400, 404 |
| PATCH | `/users/:id` | Atualiza um ou mais campos | 200 | 400, 404, 409 |

As mesmas rotas também respondem com versão: `/v1/users`.

Campos fora do DTO são rejeitados com 400. Os erros seguem o formato do NestJS:

```json
{ "message": ["role é obrigatório e deve ser admin ou member"], "error": "Bad Request", "statusCode": 400 }
```

## Como testar

Com a API rodando, use o arquivo [`requests.http`](requests.http) (extensão REST Client do VS Code) ou o PowerShell:

```powershell
$u = Invoke-RestMethod http://localhost:3000/users -Method Post -ContentType "application/json" -Body '{"name":"Ana Souza","email":"ana@cafeteria.com","role":"admin"}'; $u
```

```powershell
Invoke-RestMethod "http://localhost:3000/users?role=admin"
```

```powershell
Invoke-RestMethod "http://localhost:3000/users/$($u.id)" -Method Patch -ContentType "application/json" -Body '{"role":"member"}'
```

## Camadas

```
UsersModule
controller (rotas e pipes) → service (regras) → repository (armazenamento)
```
