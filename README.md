# movie-graphql-serve

Servidor GraphQL (Apollo Server 3) que expõe uma API REST de filmes através de um schema GraphQL.

## Requisitos

- Node.js **22 ou superior** (o projeto usa `--env-file` e executa arquivos `.ts` diretamente, sem etapa de build)

## Instalação

```bash
npm install
```

## Configuração

Copie o arquivo de exemplo e preencha a variável `API_URL` com a URL base da API REST de filmes:

```bash
cp .env.example .env.local
```

Para testes, sugerimos usar esta API pública:

```env
API_URL=https://pltaforma-de-video-json-server-api.vercel.app
```

## Executando

```bash
npm start
```

O servidor sobe em `http://localhost:4000/`. Abra essa URL no navegador para usar o Apollo Sandbox e testar as queries.

## Estrutura

```
src/
├── index.ts         # Inicializa o Apollo Server
├── resolvers.ts     # Resolvers que consultam a API REST
├── schema.graphql   # Definição do schema GraphQL
└── types.ts         # Tipos dos argumentos das queries
```

## Queries disponíveis

| Query | Descrição |
| --- | --- |
| `movies` | Lista todos os filmes |
| `movie(id: ID!)` | Busca um filme pelo id |
| `featuredMovies` | Lista os filmes em destaque |
| `moviesByGenre(genre: String!, limit: Int)` | Lista filmes de um gênero, com limite opcional |

### Exemplos

```graphql
query {
  movies {
    id
    title
    yearLaunched
  }
}
```

```graphql
query {
  movie(id: 1) {
    title
    description
    genres
  }
}
```

```graphql
query {
  moviesByGenre(genre: "Drama", limit: 5) {
    id
    title
  }
}
```

### Via curl

```bash
curl -X POST http://localhost:4000/ \
  -H "Content-Type: application/json" \
  -d '{"query":"{ featuredMovies { id title } }"}'
```
