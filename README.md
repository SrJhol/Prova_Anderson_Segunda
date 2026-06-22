# API de Gerenciamento de Usuários

Projeto desenvolvido com NestJS e TypeScript para cadastro, autenticação e consulta de usuários. A aplicação utiliza uma arquitetura de microserviços composta por um gateway HTTP e um serviço responsável pelas regras de negócio e persistência dos dados.

## Funcionalidades

- Cadastro de usuários com nome, CPF, telefone, matrícula e senha.
- Senhas protegidas com hash utilizando bcrypt.
- Login por matrícula e senha.
- Autenticação e autorização com JWT.
- Consulta de todos os usuários e consulta por ID.
- Proteção das rotas de consulta por token Bearer.
- Persistência em banco de dados MySQL com Sequelize.
- Comunicação entre os serviços pelo transporte TCP do NestJS.
- CORS habilitado nas APIs HTTP.
- Documentação interativa com Swagger.

## Arquitetura

O projeto é dividido em dois serviços:

- `api_prova`: gateway HTTP utilizado pelos clientes. Recebe as requisições e encaminha as operações ao microserviço.
- `user_service`: microserviço responsável por usuários, autenticação JWT, regras de negócio e acesso ao MySQL.

Portas utilizadas:

- Gateway HTTP: `3000`
- Microserviço TCP: `3001`
- API HTTP do serviço de usuários: `3002`
- MySQL: `3306`

## Tecnologias

- Node.js
- TypeScript
- NestJS
- NestJS Microservices
- MySQL
- Sequelize
- JWT e Passport
- bcrypt
- Swagger/OpenAPI

## Configuração

Crie o arquivo `user_service/.env` com as configurações do ambiente:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=provaseg
DB_USERNAME=root
DB_PASSWORD=sua_senha
JWT_SECRET=sua_chave_jwt
PORT=3002
```

O banco informado em `DB_DATABASE` deve existir no MySQL. Com `synchronize` habilitado, o Sequelize cria a tabela de usuários ao iniciar o serviço.

## Instalação

Instale as dependências dos dois serviços:

```bash
npm --prefix user_service install
npm --prefix api_prova install
```

## Execução

Inicie primeiro o serviço de usuários:

```bash
npm --prefix user_service run start:dev
```

Em outro terminal, inicie o gateway:

```bash
npm --prefix api_prova run start:dev
```

## Endpoints do gateway

| Método | Rota | Descrição | Autenticação |
| --- | --- | --- | --- |
| `GET` | `/` | Verifica o funcionamento da API | Não |
| `POST` | `/user/create_user` | Cadastra um usuário | Não |
| `POST` | `/auth/login` | Realiza login e retorna um JWT | Não |
| `GET` | `/user` | Lista os usuários | Bearer JWT |
| `GET` | `/user/:id` | Consulta um usuário por ID | Bearer JWT |

## Documentação

Com os serviços em execução, a documentação Swagger pode ser acessada em:

- Gateway: `http://localhost:3000/api/docs`
- Serviço de usuários: `http://localhost:3002/api/docs`

Para acessar as consultas protegidas no Swagger, faça login, copie o `access_token` retornado e informe-o na opção **Authorize**.

## Compilação

```bash
npm --prefix user_service run build
npm --prefix api_prova run build
```

## Autor

SrJhol/Jhonatan Mendes
