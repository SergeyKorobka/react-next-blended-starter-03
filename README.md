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
3. Отримай токен: відкрий https://meetly-api.goit.study/docs, виконай `POST /tokens` зі своїм email і впиши токен з відповіді в `API_TOKEN`.
4. `npm run dev`.

Бекенд — [Meetly API](https://meetly-api.goit.study/docs): маршрути, поля й помилки описано у Swagger.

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

Next.js-проєкт із компонентами, перенесеними з занять 01–02 (`MeetupCard`, `MeetupList`, `MeetupDetails`, `MeetupForm`), схема форми `schemas/meetups.ts`, хедер, сторінки помилок і запит категорій `services/categories.ts` — зразок для ваших запитів.

`NavLink`, `SearchBox`, `CategoryFilter`, `Pagination` і `DeleteButton` мають розмітку й стилі, а логіку додаєте ви.

Перед кожним PR: `npm run lint` і `npm run build` без помилок.
