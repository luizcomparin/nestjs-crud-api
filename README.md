## API NestJS Users + Auth

API completa com:
- NestJS (Node 20)
- PostgreSQL + TypeORM 0.3.x (migrations, `synchronize=false`)
- MongoDB + Mongoose (logs por request)
- JWT Auth (`/auth/register`, `/auth/login`)
- CRUD `/users` protegido por Bearer Token
- ValidationPipe global + ExceptionFilter global + interceptores globais

## Arquitetura

Estrutura por módulo/feature em camadas:
- `domain`: entidades e interfaces de repositório
- `application`: DTOs e use-cases
- `infrastructure`: TypeORM/Mongoose/strategies
- `presentation`: controllers/presenters/guards

Pastas principais:
- `src/modules/users`
- `src/modules/auth`
- `src/modules/logging`
- `src/shared`

## Requisitos

- Node.js 20+
- Docker + Docker Compose (para ambiente completo)

## Variáveis de ambiente

Arquivo de exemplo: `.env.example`

Para Docker, já existe `.env` apontando para os serviços `postgres` e `mongo`.

## Rodando em desenvolvimento (local)

1. Suba os bancos:
```bash
docker compose up -d postgres mongo
```

2. Instale dependências:
```bash
npm install
```

3. Rode migrations:
```bash
npm run migration:run
```

4. Inicie a API em watch mode:
```bash
npm run dev
```

API disponível em: `http://localhost:3000`

Healthcheck: `GET /health`

## Rodando em produção (Docker)

```bash
docker compose up -d --build
```

Esse fluxo:
- aguarda healthcheck de Postgres e Mongo
- executa migrations no container da API
- inicia a aplicação em `node dist/main.js`

## Comandos de migration

Criar migration vazia:
```bash
npm run migration:create
```

Gerar migration automaticamente:
```bash
npm run migration:generate
```

Aplicar migrations:
```bash
npm run migration:run
```

Reverter última migration:
```bash
npm run migration:revert
```

## Endpoints

### Auth

`POST /auth/register`
- body:
```json
{
  "name": "Luiz",
  "email": "luiz@example.com",
  "password": "123456"
}
```

`POST /auth/login`
- body:
```json
{
  "email": "luiz@example.com",
  "password": "123456"
}
```
- resposta:
```json
{
  "success": true,
  "data": {
    "accessToken": "..."
  }
}
```

### Users (Bearer obrigatório)

- `POST /users`
- `GET /users`
- `GET /users/:id`
- `PUT /users/:id`
- `DELETE /users/:id`

## Exemplos de curl

Registrar:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Luiz","email":"luiz@example.com","password":"123456"}'
```

Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"luiz@example.com","password":"123456"}'
```

Listar usuários (substitua `$TOKEN`):
```bash
curl http://localhost:3000/users \
  -H "Authorization: Bearer $TOKEN"
```

Criar usuário:
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Maria","email":"maria@example.com","password":"123456"}'
```

Buscar usuário por id:
```bash
curl http://localhost:3000/users/<USER_ID> \
  -H "Authorization: Bearer $TOKEN"
```

Atualizar usuário:
```bash
curl -X PUT http://localhost:3000/users/<USER_ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"Maria Silva"}'
```

Excluir usuário:
```bash
curl -X DELETE http://localhost:3000/users/<USER_ID> \
  -H "Authorization: Bearer $TOKEN"
```

## Formato padrão de resposta

Sucesso:
```json
{
  "success": true,
  "data": {}
}
```

Erro:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": []
  }
}
```
