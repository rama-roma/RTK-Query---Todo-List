# Tanstack Query - Todo-list 📝

A modern React application for managing todos with async API, image uploads, and state management powered by **RTK Query**.

---

## 🚀 Tech Stack

- **React**
- **Redux Toolkit**
- **RTK Query**
- **React Router**
- **Ant Design**
- **Tailwind CSS**
- **REST API**
- **Multipart/FormData**

---

## 📂 Project Structure

```bash
src/
│
├── components/          # Reusable UI components
│   ├── addButton.jsx
│   ├── button1.jsx
│   ├── deleteButton.jsx
│   ├── editButton.jsx
│   └── infoButton.jsx
│
├── pages/               # Application pages
│   ├── asyncTodo.jsx
│   ├── asyncTodos.jsx
│   ├── home.jsx
│   ├── infoTodo.jsx
│   └── infoTodos.jsx
│
├── services/            # RTK Query API services
│   ├── todo.js
│   └── todos.js
│
├── store/               # Redux store configuration
│   └── store.js
│
├── App.jsx
├── layout.jsx
├── main.jsx
└── index.css


🔄 RTK Query (Core Feature)

All server communication is handled using RTK Query.

Key features:

Fetch all todos

Fetch todo by ID

Create, update, delete todos

Toggle todo status

Upload and delete images

Automatic cache invalidation