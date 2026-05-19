# ArticleManager-backend

API RESTful para gerenciamento de matérias, categorias e usuários, desenvolvida com Node.js, Express e PostgreSQL.

O sistema funciona como uma plataforma editorial/CMS, permitindo autenticação de usuários redatores, gerenciamento de categorias hierárquicas e publicação de matérias.

---

# Tecnologias Utilizadas

- Node.js
- Express
- PostgreSQL
- MongoDB
- Knex.js
- JWT Authentication
- Bcrypt
- Mongoose
- Node Schedule

---

# Funcionalidades

## Autenticação
- Login com JWT
- Criptografia de senha
- Validação de token
- Controle de permissões administrativas

---

## Usuários
- Cadastro de usuários
- Atualização de usuários
- Exclusão lógica (soft delete)
- Busca de usuários
- Validação de dados

---

## Categorias
- Cadastro de categorias
- Categorias hierárquicas
- Subcategorias
- Estrutura em árvore

Exemplo:

Tecnologia > Backend > Node.js

---

## Artigos / Matérias
- Cadastro de matérias
- Relacionamento com categorias
- Relacionamento com autores
- Paginação
- Busca por categoria

---

## Estatísticas
- Agendamento automático de tarefas
- Contagem de usuários
- Contagem de artigos
- Contagem de categorias

---

# Conceitos Aplicados

- API REST
- Estrutura backend inspirada em MVC
- Relacionamentos SQL
- Soft Delete
- Paginação Backend
- Autenticação JWT
- Migrations
- Organização modular
- Integração SQL + NoSQL

---

# Estrutura do Projeto

```bash
backend/
├── api/
├── config/
├── migrations/
├── schedule/
├── package.json
└── server.js
```

---

# Configuração do Projeto

## 1. Clone o repositório

```bash
git clone https://github.com/viniAssis/ArticleManager-backend.git
```

---

## 2. Instale as dependências

```bash
npm install
```

---

## 3. Configure o banco de dados

Crie um banco PostgreSQL chamado:

```sql
CREATE DATABASE knowledge;
```

---

## 4. Configure o arquivo de conexão

Crie o arquivo de configuração .env:

```javascript
module.exports = {
    authSecret: 'seu_token_jwt',

    db: {
        host: '127.0.0.1',
        port: 5432,
        database: 'knowledge',
        user: 'postgres',
        password: 'sua_senha'
    }
}
```

---

## 5. Execute as migrations

```bash
npx knex migrate:latest
```

---

## 6. Inicie o servidor

```bash
npm start
```

Ou:

```bash
node index.js
```

---

# Objetivo do Projeto

Este projeto foi desenvolvido com objetivo de aprofundar conhecimentos em:

- Desenvolvimento Backend
- Node.js
- APIs RESTful
- Banco de dados relacionais
- Banco de dados não relacionais
- PostgreSQL
- MongoDB
- Autenticação JWT
- Arquitetura de software
- Integração SQL + NoSQL

---

# Autor

Vinícius Silva de Assis

LinkedIn: https://www.linkedin.com/in/vinicius-assis96/

GitHub: https://github.com/viniAssis