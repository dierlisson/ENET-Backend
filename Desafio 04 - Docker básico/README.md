# Desafio 04 — Docker básico

API do cardápio de uma cafeteria (Node.js, TypeScript, Express, Zod e MongoDB) empacotada em um container Docker.

## Como rodar com Docker

Pré-requisito: Docker (no Windows, o Docker Desktop aberto). Os comandos abaixo são executados dentro desta pasta.

1. Gerar a imagem:

```bash
docker build -t cardapio-api .
```

2. Criar uma rede e subir o MongoDB nela:

```bash
docker network create cardapio
```

```bash
docker run -d --name cardapio-mongo --network cardapio -v cardapio-dados:/data/db mongo:8
```

3. Subir a API, passando as variáveis de conexão e publicando a porta:

```bash
docker run -d --name cardapio-api --network cardapio -p 127.0.0.1:3000:3000 -e MONGODB_URI=mongodb://cardapio-mongo:27017 -e MONGODB_DB=enet_desafio04 cardapio-api
```

4. Conferir:

```bash
docker logs cardapio-api
```

```bash
docker ps
```

A API responde em `http://localhost:3000`. O `docker ps` mostra `healthy` depois de cerca de 30 segundos.

A porta é publicada só em `127.0.0.1`, então a API não fica exposta na rede. No Windows com WSL 3.0, publicar com `-p 3000:3000` fez as chamadas para `localhost` ficarem sem resposta, porque elas iam pelo IPv6.

### Usando o MongoDB instalado na máquina (Docker Desktop)

Em vez do passo 2, aponte a API para `host.docker.internal`:

```bash
docker run -d --name cardapio-api -p 127.0.0.1:3000:3000 -e MONGODB_URI=mongodb://host.docker.internal:27017 -e MONGODB_DB=enet_desafio04 cardapio-api
```

### Parar e limpar

```bash
docker rm -f -v cardapio-api cardapio-mongo
```

```bash
docker network rm cardapio
```

```bash
docker volume rm cardapio-dados
```

## Como rodar sem Docker

Pré-requisito: Node.js 22+ e um MongoDB local. Copie `.env.example` para `.env` e rode:

```bash
npm install
npm run dev
```

## Variáveis de ambiente

| Variável | Obrigatória | Padrão |
|---|---|---|
| `MONGODB_URI` | sim | — |
| `MONGODB_DB` | não | `enet_desafio04` |
| `PORT` | não | `3000` |

A imagem não leva o arquivo `.env`: a configuração é informada no `docker run`.

## Endpoints

| Método | Rota | O que faz | Sucesso | Erros |
|---|---|---|---|---|
| GET | `/health` | Situação da API e do banco | 200 | 503 |
| POST | `/menu` | Cadastra um item | 201 | 400 |
| GET | `/menu` | Lista; aceita `?category=` e `?available=` | 200 | 400 |
| GET | `/menu/:id` | Busca pelo id | 200 | 400, 404 |
| PATCH | `/menu/:id` | Atualiza um ou mais campos | 200 | 400, 404 |
| DELETE | `/menu/:id` | Remove | 204 | 400, 404 |

Item do cardápio: `name` (2 a 80 caracteres), `category` (`bebida`, `doce` ou `salgado`), `priceInCents` (inteiro positivo), `description` (opcional) e `available` (opcional, padrão `true`).

## Como testar

Use o arquivo [`requests.http`](requests.http) (extensão REST Client do VS Code) ou o PowerShell:

```powershell
$i = Invoke-RestMethod http://localhost:3000/menu -Method Post -ContentType "application/json" -Body '{"name":"Cappuccino","category":"bebida","priceInCents":1200}'; $i
```

```powershell
Invoke-RestMethod "http://localhost:3000/menu?category=bebida"
```

## O que há no Dockerfile

- Imagem oficial `node:22-alpine`.
- `package*.json` copiados antes do código, para o cache reaproveitar as dependências.
- Multi-stage build: a imagem final leva só o JavaScript compilado e as dependências de produção.
- Execução com o usuário `node`, sem root.
- `HEALTHCHECK` na rota `/health` e encerramento limpo no `docker stop`.
