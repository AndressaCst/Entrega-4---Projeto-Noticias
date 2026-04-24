# 📰 Projeto Notícias

Este projeto é uma aplicação completa (fullstack) composta por:

* 🧱 **API (backend)** para gerenciamento de notícias
* 📱 **Aplicativo mobile (frontend)** em React Native

O sistema permite realizar operações CRUD (Criar, Listar, Atualizar e Deletar) de notícias.

---

# 🎯 Objetivo

Demonstrar a integração entre:

* Backend (API REST)
* Banco de dados
* Aplicação mobile

---

# 🧰 Tecnologias utilizadas

## Backend (API)

* Node.js
* TypeScript
* Express
* SQLite
* Drizzle ORM

## Frontend (Mobile)

* React Native (Expo)
* Axios

---

# 📁 Estrutura do projeto

```bash
Entrega-Projeto-Noticias
 ├── api-noticias      # Backend (API)
 └── app-noticias      # Aplicativo mobile
```

---

# ⚙️ Como executar o projeto

## 📌 Pré-requisitos

Antes de começar, instale:

* Node.js → https://nodejs.org/
* Git → https://git-scm.com/
* Expo Go (no celular)

---

# 🚀 1. Clonar o projeto

```bash
git clone <link-do-repositorio>
cd Entrega-Projeto-Noticias
```

---

# 🧱 2. Rodar a API (Backend)

```bash
cd api-noticias
npm install
npm run dev
```

Você verá:

```text
Servidor rodando em http://localhost:3000
```

---

# 📱 3. Rodar o App (React Native)

Abra outro terminal:

```bash
cd app-noticias
npm install
npm start
```

---

# 📲 4. Executar no celular

1. Abra o app **Expo Go**
2. Escaneie o QR Code exibido no terminal

---

# ⚠️ IMPORTANTE — Configurar IP da API

No arquivo:

```text
app/(tabs)/index.tsx
```

Altere esta linha:

```ts
http://SEU_IP:3000/noticias
```

---

## 🔎 Como descobrir seu IP

No terminal:

```bash
ipconfig
```

Procure por:

```text
IPv4 Address: 192.168.X.X
```

👉 Use esse IP no lugar de `SEU_IP`

---

# 📡 Funcionalidades

## API (Backend)

| Método | Rota          | Descrição         |
| ------ | ------------- | ----------------- |
| POST   | /noticias     | Criar notícia     |
| GET    | /noticias     | Listar notícias   |
| PUT    | /noticias/:id | Atualizar notícia |
| DELETE | /noticias/:id | Deletar notícia   |

---

## App (Mobile)

O aplicativo permite:

* 📄 Visualizar notícias
* ➕ Criar nova notícia
* ❌ Excluir notícia

---

# 🔗 Como funciona a integração

```text
App React Native
      ↓ (Axios)
API (Express)
      ↓
Banco SQLite
```

---

# 🗄️ Banco de dados

* Banco: SQLite
* Arquivo gerado automaticamente: `database.db`
* Não precisa de instalação adicional

---

# ⚠️ Observações importantes

* Não possui autenticação (conforme solicitado)
* `node_modules` não está incluído (usar `npm install`)
* API e App devem rodar ao mesmo tempo
* Celular e computador precisam estar na mesma rede Wi-Fi

---

# 🧠 Dicas para uso

Se o app não carregar dados:

✔ Verifique se a API está rodando
✔ Verifique se o IP está correto
✔ Certifique-se de estar na mesma rede

---

## 👩‍💻 Equipe do Projeto

Este projeto foi desenvolvido por:

- **Sarah Silva**  
- **Andressa Maria**  
- **Lia Costa**  
- **Taís Barbosa**  

Projeto acadêmico desenvolvido para a disciplina **Desenvolvimento Mobile I**
