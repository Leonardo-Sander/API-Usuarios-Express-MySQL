# API de Usuários com Express e MySQL

API REST desenvolvida como projeto acadêmico na Fatec para consultar usuários em um banco MySQL. O código separa a rota, o controller e o model, mostrando o caminho de uma requisição HTTP até a consulta ao banco.

## Tecnologias

Node.js, Express, JavaScript com módulos ES e MySQL (`mysql2`).

## Rotas

| Método | Rota | O que retorna |
| --- | --- | --- |
| `GET` | `/test` | Confirma que o servidor está respondendo. |
| `GET` | `/users` | Lista `id` e `username` dos usuários cadastrados. |

## Como executar

É necessário ter Node.js e MySQL instalados. Crie o banco e uma tabela de exemplo no MySQL:

```sql
CREATE DATABASE api_database;
USE api_database;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL
);

INSERT INTO users (username) VALUES ('usuario_exemplo');
```

Confira os dados de conexão em `backend/src/databases/mysqlDb.js` para o seu MySQL local. Depois, na raiz do repositório:

```bash
npm install
npm run dev
```

Teste em `http://localhost:3500/test` e `http://localhost:3500/users`. Há também uma requisição de exemplo em `backend/src/tests/usersTest.http` para usar com a extensão REST Client do VS Code.

## Organização do projeto

```text
backend/src/
├── server.js                 # Servidor Express
├── view/usersRoutes.js       # Rota GET /users
├── controller/usersController.js
├── model/usersModel.js       # Consulta SQL
├── databases/mysqlDb.js     # Conexão MySQL
└── tests/usersTest.http      # Exemplo de requisição
```

Este é um projeto de estudo com uma rota de leitura. Ele ainda não implementa cadastro, edição, exclusão ou autenticação de usuários.
