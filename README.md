# Meetly — blended-заняття 03

Шаблон командної практики курсу React+Next (модулі 5–6: Next.js — основи й робота з даними).
Технічне завдання — на сторінці «Заняття 03 / Завдання» в Notion.

## Підготовка (Team Lead)

1. **Use this template** → **Create a new repository**, тип **Public**.
2. **Settings → Collaborators** → додай учасників команди.

## Запуск (кожен учасник)

```bash
git clone <посилання-на-репозиторій-команди>
cd <назва-репозиторію>
npm install
```

2. Скопіюй `.env.example` у `.env.local`.
3. Термінал 1 — локальний бекенд: `npm run server` (http://localhost:3001). Під час кожного запуску дані скидаються до `server/db.seed.json`.
4. Термінал 2 — застосунок: `npm run dev`.

Застосунок відкривається за адресою http://localhost:3000.

## Робота в команді

Драйвер перед своїм етапом:

```bash
git switch main
git pull
git switch -c task-1
```

Після етапу: `git add .`, `git commit -m "Complete task 1"`, `git push -u origin task-1`, Pull Request у `main`. Наступний драйвер починає лише після злиття попереднього PR.

## Що вже є в шаблоні

Next.js-проєкт із перенесеними з занять 01–02 компонентами (`MeetupCard`, `MeetupList`, `MeetupDetails`, `MeetupForm`, `MessagePanel`), схема форми `schemas/meetups.ts`, локальний сервер, заготовки сервісів, дії й розмітка `SearchBox`, `CategoryFilter`, `Pagination`, `DeleteButton`.

Місця для коду позначено коментарями «Задача N». Перед кожним PR: `npm run lint` і `npm run build` без помилок.
