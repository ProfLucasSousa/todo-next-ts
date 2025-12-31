# Next.js + TypeScript (intro prática)

## Objetivo

Levantar um app Next com TypeScript, entender **App Router**, diferenciar **client/server**, e montar uma lista de tarefas tipada.

## O que vamos construir

Uma **To-do mínima** com:

- Página inicial (`app/page.tsx`) como **Client Component**
- Tipo `Task` em TypeScript
- Componente de item
- Endpoint `/api/ping` para sentir o “lado server”

---

## Passo 0 — Pré-requisitos

- Node 18+ e npm
- VS Code com extensão TypeScript (já vem)

---

## Passo 1 — Criar o projeto

```bash
npx create-next-app@latest todo-next-ts \
  --typescript \
  --eslint \
  --app \
  --tailwind
cd todo-next-ts
npm run dev
```

Abra em `http://localhost:3000`

1. --typescript

Faz o projeto já nascer configurado com TypeScript (tsconfig.json pronto e arquivos .tsx).
Sem essa flag, ele criaria em JavaScript puro.

2. --eslint

Inclui ESLint no setup inicial, já integrado com Next.
Serve pra padronizar e alertar sobre más práticas no código.

3. --app

Força o projeto a usar o App Router (a nova estrutura introduzida no Next 13).
Isso gera a pasta app/ em vez da antiga pages/.
É o modelo que a Vercel recomenda pra projetos novos.

4. --tailwind

Adiciona o Tailwind CSS já configurado no projeto.
Inclui tailwind.config.js, postcss.config.js e o setup no globals.css.

---

## Passo 2 — Limpeza rápida

Apague o conteúdo de `app/page.tsx` e `app/globals.css` pode ficar. Tailwind já vem pronto.

---

## Passo 3 — Layout base (server)

`app/layout.tsx`

```tsx
export const metadata = {
  title: "To-do Next TS",
  description: "Intro Next.js + TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh bg-zinc-50 text-zinc-900">
        <div className="mx-auto max-w-xl p-6">{children}</div>
      </body>
    </html>
  );
}
```

---

## Passo 4 — Tipo e componente (client)

`app/types.ts`

```ts
export type Task = {
  id: string;
  text: string;
  done: boolean;
};
```

`app/components/TaskItem.tsx`

```tsx
"use client";

import { Task } from "../types";

type Props = {
  task: Task;
  onToggle(id: string): void;
  onRemove(id: string): void;
};

export default function TaskItem({ task, onToggle, onRemove }: Props) {
  return (
    <li className="flex items-center gap-3 border-b py-2">
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        className="size-4"
      />
      <span className={task.done ? "line-through text-zinc-500" : ""}>
        {task.text}
      </span>
      <button
        onClick={() => onRemove(task.id)}
        className="ml-auto text-sm underline"
      >
        remover
      </button>
    </li>
  );
}
```

---

## Passo 5 — Página inicial (client)

`app/page.tsx`

```tsx
"use client";

import { useState } from "react";
import { Task } from "./types";
import TaskItem from "./components/TaskItem";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");

  function addTask() {
    const value = text.trim();
    if (!value) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: value,
      done: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    setText("");
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function removeTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <main>
      <h1 className="text-2xl font-semibold mb-4">To-do Next + TS</h1>

      <div className="flex gap-2 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          placeholder="Digite e Enter…"
          className="flex-1 border rounded px-3 py-2"
        />
        <button
          onClick={addTask}
          className="rounded bg-black text-white px-4 py-2"
        >
          adicionar
        </button>
      </div>

      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onRemove={removeTask}
          />
        ))}
      </ul>
    </main>
  );
}
```

Notas:

- `page.tsx` é Client Component porque usa `useState`.

- Tipos do TS garantem que `Task` sempre tenha `id/text/done`.

---

## Passo 6 — Rota API (server)

`app/api/ping/route.ts`

```ts
export async function GET() {
  return Response.json({
    ok: true,
    time: new Date().toISOString(),
  });
}
```

Teste em `http://localhost:3000/api/ping`

---

## Passo 7 — Pequeno consumo de API (opcional)

Adicione um botão só pra testar fetch:

```tsx
// no app/page.tsx
async function ping() {
  const res = await fetch("/api/ping");
  const data = await res.json();
  alert(`API ok: ${data.ok} @ ${data.time}`);
}

// no JSX, perto do adicionar:
<button onClick={ping} className="rounded border px-3 py-2">
  testar API
</button>
```

---

## Recursos Adicionais

- [Documentação do Next.js](https://nextjs.org/)  
- [Documentação do TypeScript](https://www.typescriptlang.org/)

## Fazer o Deploy

Fazer o deploy pela interface da web, vá até a dashboard da Vercel, clique em "New Project" e selecione seu repositório. O Vercel fará o setup automático.

O Vercel irá detectar automaticamente que você está usando Vite e configurará o deploy.

## Configurar as Rotas

Se você estiver utilizando o React Router ou qualquer outro sistema de rotas, você pode precisar configurar a página 404 na Vercel para evitar erros 404 ao recarregar. Para isso, você pode criar um arquivo `vercel.json` na raiz do seu projeto e adicionar as seguintes configurações:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

---

## Encerramento

Você viu:

- App Router (server por padrão) vs Client Components (com state)
- TS dando shape no dado (Task)
- Uma rota API simples
  Peça básica pronta. A partir daqui, dá pra puxar persistência real, validação e UI mais caprichada. Mas o esqueleto já está vivo.
