# User Service

Microserviço responsável pelo gerenciamento e autenticação de usuários da aplicação. Desenvolvido com NestJS e TypeScript, ele concentra as regras de negócio, persiste os dados em MySQL e atende tanto requisições HTTP quanto mensagens TCP enviadas pelo gateway `api_prova`.

## Visão geral

O serviço permite cadastrar, consultar, atualizar e remover usuários. Também valida credenciais, gera tokens JWT e protege operações que exigem autenticação.

As senhas nunca são devolvidas pelas APIs e são armazenadas no banco como hash produzido pelo bcrypt.

## Funcionalidades

- Cadastro de usuários.
- Validação de CPF e matrícula duplicados.
- Criptografia de senhas com bcrypt.
- Login por matrícula e senha.
- Emissão de token JWT com validade de um dia.
- Validação de token e existência do usuário autenticado.
- Listagem de usuários.
- Consulta de usuário por ID.
- Atualização de dados cadastrais.
- Exclusão de usuários.
- Validação automática dos dados recebidos.
- Documentação interativa com Swagger.
- Comunicação HTTP e TCP.
- CORS habilitado.

## Tecnologias utilizadas

- Node.js
- TypeScript
- NestJS 11
- NestJS Microservices
- MySQL
- Sequelize e sequelize-typescript
- Passport e passport-jwt
- JSON Web Token (JWT)
- bcrypt
- class-validator e class-transformer
- Swagger/OpenAPI

## Arquitetura

Este serviço funciona de forma híbrida:

- Servidor HTTP na porta `3002`, útil para acesso direto e documentação.
- Microserviço TCP na porta `3001`, utilizado pelo gateway `api_prova`.
- MySQL na porta `3306`, responsável pela persistência.

Fluxo principal:

```text
Cliente HTTP
    |
    v
api_prova :3000
    |
    | TCP :3001
    v
user_service
    |
    v
MySQL :3306
```

## Estrutura de pastas

```text
src/
|-- auth/
|   |-- auth.controller.ts     # Login HTTP e mensagens de autenticação
|   |-- auth.module.ts         # Configuração do módulo de autenticação
|   |-- auth.service.ts        # Geração e validação de JWT
|   |-- jwt-auth.guard.ts      # Proteção das rotas HTTP
|   `-- jwt.strategy.ts        # Estratégia Bearer do Passport
|-- database/
|   `-- database.config.ts     # Configuração do Sequelize e MySQL
|-- user/
|   |-- user.controller.ts     # Endpoints HTTP e mensagens TCP
|   |-- user.dto.ts            # Entrada, validação e Swagger
|   |-- user.module.ts         # Módulo de usuários
|   |-- user.service.ts        # Regras de negócio
|   `-- user.ts                # Modelo Sequelize
|-- app.module.ts
`-- main.ts
```

## Pré-requisitos

- Node.js instalado.
- npm instalado.
- MySQL 8 ou compatível em execução.
- Um banco de dados criado para a aplicação.

## Configuração do ambiente

Crie um arquivo `.env` na raiz do `user_service`:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=provaseg
DB_USERNAME=root
DB_PASSWORD=sua_senha_mysql
JWT_SECRET=uma_chave_longa_e_secreta
PORT=3002
```

Descrição das variáveis:

| Variável | Descrição |
| --- | --- |
| `DB_HOST` | Endereço do servidor MySQL |
| `DB_PORT` | Porta do MySQL |
| `DB_DATABASE` | Nome do banco utilizado pela aplicação |
| `DB_USERNAME` | Usuário do MySQL |
| `DB_PASSWORD` | Senha do MySQL |
| `JWT_SECRET` | Chave usada para assinar e validar tokens |
| `PORT` | Porta da API HTTP |

> O arquivo `.env` contém informações sensíveis e não deve ser enviado para repositórios públicos.

## Instalação

Dentro da pasta `user_service`, execute:

```bash
npm install
```

## Execução

Modo de desenvolvimento, com atualização automática:

```bash
npm run start:dev
```

Modo comum:

```bash
npm run start
```

Modo de produção:

```bash
npm run build
npm run start:prod
```

Quando iniciado corretamente, o serviço disponibiliza:

- API HTTP: `http://localhost:3002`
- Swagger: `http://localhost:3002/api/docs`
- Microserviço TCP: `127.0.0.1:3001`

## Modelo de usuário

| Campo | Tipo | Característica |
| --- | --- | --- |
| `id` | número | Chave primária e incremento automático |
| `nome` | texto | Obrigatório |
| `cpf` | texto | Obrigatório e único |
| `telefone` | texto | Obrigatório |
| `matricula` | texto | Obrigatório, único e utilizado no login |
| `senha` | texto | Obrigatório e armazenado como hash |

O Sequelize cria ou sincroniza a tabela `Users` automaticamente durante a inicialização.

## Endpoints HTTP

| Método | Rota | Descrição | Autenticação |
| --- | --- | --- | --- |
| `GET` | `/` | Verifica se o serviço está funcionando | Não |
| `POST` | `/users` | Cadastra um usuário | Não |
| `POST` | `/auth/login` | Realiza login e retorna um JWT | Não |
| `GET` | `/users` | Lista todos os usuários | Bearer JWT |
| `GET` | `/users/:id` | Consulta um usuário por ID | Bearer JWT |
| `PATCH` | `/users/:id` | Atualiza um usuário | Bearer JWT |
| `DELETE` | `/users/:id` | Remove um usuário | Bearer JWT |

## Mensagens do microserviço TCP

| Comando | Operação |
| --- | --- |
| `create_user` | Cadastra um usuário |
| `login` | Valida as credenciais e gera um JWT |
| `validate_token` | Confirma se um token é válido |
| `find_all_users` | Lista todos os usuários |
| `find_user` | Consulta um usuário pelo ID |
| `update_user` | Atualiza um usuário |
| `delete_user` | Remove um usuário |

## Exemplos de uso

### Cadastro

```http
POST /users
Content-Type: application/json
```

```json
{
  "nome": "Jhonatan Mendes",
  "cpf": "12345678901",
  "telefone": "43999123456",
  "matricula": "2222221",
  "senha": "jhol123"
}
```

### Login

```http
POST /auth/login
Content-Type: application/json
```

```json
{
  "matricula": "2222221",
  "senha": "jhol123"
}
```

Exemplo simplificado de resposta:

```json
{
  "access_token": "token-jwt",
  "user": {
    "id": 1,
    "nome": "Jhonatan Mendes",
    "matricula": "2222221"
  }
}
```

### Consulta autenticada

```http
GET /users
Authorization: Bearer SEU_TOKEN_JWT
```

## Utilização do Swagger

Abra `http://localhost:3002/api/docs` com o serviço em execução.

Para testar uma rota protegida:

1. Execute o endpoint de login.
2. Copie o valor de `access_token`.
3. Clique em **Authorize**.
4. Informe o token.
5. Execute uma rota de consulta, atualização ou exclusão.

## Validação e segurança

- Propriedades desconhecidas são rejeitadas pelo `ValidationPipe`.
- A senha deve possuir pelo menos seis caracteres.
- CPF e matrícula não podem se repetir.
- A senha é processada com bcrypt antes da gravação.
- O campo `senha` é removido de todas as respostas.
- Tokens expirados ou inválidos não permitem acesso às rotas protegidas.
- O segredo JWT deve ser forte e diferente em cada ambiente.

## Respostas de erro comuns

| Status | Significado |
| --- | --- |
| `400` | Dados enviados em formato inválido |
| `401` | Credenciais ou token inválido |
| `404` | Usuário não encontrado |
| `409` | CPF ou matrícula já cadastrado |

## Scripts disponíveis

| Comando | Finalidade |
| --- | --- |
| `npm run start` | Inicia o serviço |
| `npm run start:dev` | Inicia em modo de desenvolvimento |
| `npm run build` | Compila o TypeScript |
| `npm run start:prod` | Executa a versão compilada |
| `npm run test` | Executa os testes unitários |
| `npm run test:e2e` | Executa os testes de integração |
| `npm run test:cov` | Gera relatório de cobertura |
| `npm run lint` | Analisa e corrige o código com ESLint |
| `npm run format` | Formata o código com Prettier |

## Solução de problemas

### Conexão recusada no localhost

Confirme se o serviço está em execução e se a porta `3002` não está sendo utilizada por outro processo.

### Erro de conexão com o MySQL

Verifique se o MySQL está ativo, se o banco informado existe e se as variáveis `DB_*` estão corretas.

### Gateway sem resposta

O `user_service` deve ser iniciado antes do `api_prova`, pois o gateway depende da conexão TCP na porta `3001`.

### Token inválido após alterar o JWT_SECRET

Todos os tokens emitidos com a chave anterior deixam de funcionar. Realize um novo login para gerar outro token.

## Autor

SrJhol/Jhonatan Mendes
