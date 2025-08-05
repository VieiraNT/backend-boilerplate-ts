# Express + TypeScript + Prisma Boilerplate

Esse é um boilerplate de backend feito em **TypeScript**, usando **Express** como framework HTTP e **Prisma ORM** para acesso ao banco de dados. A arquitetura foi pensada para ser organizada, escalável e seguir boas práticas de desenvolvimento moderno.

---

## 📂 Estrutura do Projeto

A estrutura de pastas foi projetada com a modularização em mente, onde cada "feature" (como `user` ou `product`) tem seu próprio diretório com todas as responsabilidades separadas.

src/<br>
├── modules/          # Módulos/funções do sistema (ex: users, produtos, etc)<br>
│   └── user/<br>
│       ├── controllers/    # Controllers: lidam com as requisições HTTP<br>
│       ├── services/       # Lógica de negócio e regras<br>
│       ├── repositories/   # Acesso ao banco de dados via Prisma<br>
│       ├── dtos/           # Data Transfer Objects (tipagem para entrada/saída)<br>
│       └── routes/         # Definição das rotas do módulo<br>
├── routes/           # Roteamento principal (agrega os módulos)<br>
├── middlewares/      # Middlewares globais e específicos<br>
├── prisma/           # Arquivos do Prisma (schema e client)<br>
├── server.ts         # Configuração do Express e middlewares globais<br>
└── index.ts          # Ponto de entrada do servidor<br>


---

## 🚀 Como Usar

### Pré-requisitos

Certifique-se de ter o **Node.js** e o **npm** instalados.

### Instalação e Execução

1.  Clone o repositório e instale as dependências:

    ```bash
    git clone https://github.com/VieiraNT/backend-boilerplate-ts
    cd backend-boilerplate-ts
    npm install
    ```

2.  Configure o banco de dados no arquivo `.env` com a variável `DATABASE_URL`.

3.  Gere o client Prisma e faça a migração inicial:

    ```bash
    npx prisma migrate dev --name init
    ```

4.  Defina uma variável secreta JWT no `.env`:

    ```ini
    JWT_SECRET=sua_chave_secreta_aqui
    ```

5.  Rode o servidor em modo desenvolvimento:

    ```bash
    npm run dev
    ```

A API estará disponível em `http://localhost:3000/api`.

---

## 📖 Como Funciona o Template

- **Modularização por Feature**: Cada módulo (ex: `user`) tem suas próprias rotas, controllers, serviços, repositórios e DTOs. Isso facilita a escalabilidade e a manutenção.
- **DTOs (Data Transfer Objects)**: Usamos DTOs para definir os dados esperados em cada operação (ex: criar usuário, atualizar usuário, login). Isso garante tipagem clara e evita inconsistências.
- **Prisma ORM**: Para manipular dados no banco, o repositório encapsula as operações do Prisma, separando a lógica de banco da lógica de negócio.
- **Serviços**: Concentramos as regras de negócio e o tratamento dos dados nos serviços, deixando os controllers mais limpos.
- **Controllers**: Lidam apenas com a requisição e a resposta HTTP, chamando os serviços.
- **Autenticação e Autorização**: O login gera um token JWT que contém informações do usuário (como `isAdmin`). As rotas do CRUD são protegidas por um middleware que verifica o token e a permissão, garantindo a segurança.
- **Tratamento Global de Erros**: Um middleware captura qualquer erro não tratado e retorna um JSON com status 500, evitando o "crash" do servidor e expondo erros de forma controlada.

---

## ⚙️ O que você encontra aqui

- CRUD completo de usuários com campos `name`, `email`, `password` (hash), `isAdmin`.
- Login com geração de JWT.
- Middleware de autorização que só permite administradores acessarem o CRUD.
- Estrutura pronta para você criar novos módulos facilmente.

---

## ✅ Por que usar essa arquitetura?

- **Separação Clara de Responsabilidades**: Cada parte do código tem sua função específica, facilitando leitura, teste e manutenção.
- **Escalabilidade**: É fácil adicionar novos módulos sem bagunçar a estrutura existente.
- **Segurança**: Uso do JWT para autenticação e middleware para proteger rotas.
- **Tipos Fortes com TypeScript**: Reduz erros comuns de tipagem e torna o desenvolvimento mais seguro.
- **Boa Prática de Tratamento de Erros**: O servidor é mais robusto e não cai por erros inesperados.

---

## 🔧 Personalização

Você pode usar esse boilerplate como base para seus projetos backend, adaptando os módulos e regras conforme sua necessidade.

### Rodando localmente

```bash
npm run dev
```

## ✍️ Autor

Este boilerplate foi criado por mim, e é a arquitetura que utilizo em meus projetos para garantir organização, segurança e qualidade no desenvolvimento.
