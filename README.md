# HW 62 - Express + Middleware + Pug/EJS

## Опис проєкту

Це домашнє завдання 62.1. Розширення існуючого сервера на Express:

- Додані middleware для логування, валідації та авторизації.
- Реалізовані маршрути GET/POST/PUT/DELETE для користувачів та статей.
- Інтегровані шаблонізатори:
  - **Pug** для `/users` та `/users/:userId`
  - **EJS** для `/articles` та `/articles/:articleId`
- Сторінки стилізовані через `public/styles.css`.

## Встановлення та запуск

1. Клонування репозиторію:
   git clone

2. Встановлення залежностей:
   npm install

3. Запуск сервера:
   node src/server.mjs
   Сервер слухає на порті 3000.

# Маршрути

## Root

- GET / → "Get root route"

## Користувачі (Pug)

- GET /users → Список користувачів
- GET /users/:userId → Деталі користувача
- POST /users → Додавання користувача (з middleware basicAuth та валідацією)
- PUT /users/:userId → Оновлення користувача
- DELETE /users/:userId → Видалення користувача

## Статті (EJS)

- GET /articles → Список статей
- GET /articles/:articleId → Деталі статті
- POST /articles → Додавання статті (з middleware checkArticlePermission та валідацією)
- PUT /articles/:articleId → Оновлення статті
- DELETE /articles/:articleId → Видалення статті
