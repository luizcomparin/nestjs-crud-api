# Docker Commands - nestjs-crud-api

## Subir ambiente completo
```bash
docker compose up -d --build
```

## Subir apenas um serviço
```bash
docker compose up -d postgres
docker compose up -d mongo
docker compose up -d api
```

## Ver status dos containers
```bash
docker compose ps
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"
```

## Ver logs
```bash
docker compose logs -f
docker compose logs -f api
docker compose logs --tail 100 postgres
docker compose logs --tail 100 mongo
```

## Rebuild da API
```bash
docker compose up -d --build api
```

## Parar ambiente
```bash
docker compose stop
docker compose down
```

## Parar e remover tudo (incluindo dados)
```bash
docker compose down -v
```

## Reinício rápido
```bash
docker compose restart
docker compose restart api
```

## Executar comandos dentro da API
```bash
docker compose exec api sh
docker compose exec api npm run migration:run
docker compose exec api npm run migration:revert
```

## Acessar PostgreSQL no container
```bash
docker exec -it nestjs-postgres psql -U nestjs -d nestjs_users
```

Consultas úteis:
```sql
\dt
SELECT id, name, email, created_at FROM users;
```

## Acessar MongoDB no container
```bash
docker exec -it nestjs-mongo mongosh mongodb://localhost:27017/nestjs_logs
```

Consultas úteis:
```javascript
show collections
db.request_logs.find().limit(20).pretty()
```

## Limpeza de recursos Docker não usados (cuidado)
```bash
docker system prune
docker volume prune
```

## Fluxo recomendado no dia a dia
1. `docker compose up -d postgres mongo`
2. Rodar API local com `npm run dev` (opcional) ou subir `api` no Docker.
3. Validar endpoints com `endpoint.tests.http`.
