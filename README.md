# webdev-pr7-nestjs-typeorm

Практична робота №7 — «Реалізація операцій CRUD засобами TypeORM та PostgreSQL».

Варіант 1 — Електроніка та гаджети.

Виконала: Бецанич Тетяна.

## Мета роботи

Навчитися підключати PostgreSQL до NestJS-застосунку за допомогою Docker Compose та TypeORM, замінити in-memory сховище на збереження даних у базі, реалізувати пагінацію, пошук і м'яке видалення.

## Структура проєкту

```
store-typeorm/
├── docker-compose.yml
├── requests.http
├── package.json
└── src/
    ├── main.ts
    ├── app.module.ts
    └── gadgets/
        ├── entities/
        │   └── gadget.entity.ts
        ├── dto/
        │   ├── create-gadget.dto.ts
        │   ├── update-gadget.dto.ts
        │   └── pagination-query.dto.ts
        ├── gadgets.controller.ts
        ├── gadgets.service.ts
        └── gadgets.module.ts
```

## Що реалізовано

- Рівень 1: `docker-compose.yml` з PostgreSQL 16, підключення через `TypeOrmModule.forRoot()`, сутність `GadgetEntity` (UUID, varchar, decimal, integer, boolean, дати створення та оновлення).
- Рівень 2: сервіс працює через `Repository<GadgetEntity>`, CRUD зберігається в базі й не зникає після перезапуску.
- Рівень 3: пагінація (`page`, `limit`), пошук за назвою (`search`), сортування, м'яке видалення через `@DeleteDateColumn()` та відновлення `PATCH /gadgets/:id/restore`.

## Вимоги

- Node.js 18+
- NPM
- Docker Desktop

У `docker-compose.yml` контейнер доступний на порту 5433, бо порт 5432 на комп'ютері вже зайнятий локальним PostgreSQL.

## Запуск

```
docker compose up -d
npm install
npm run start:dev
```

Запити для перевірки знаходяться у файлі `requests.http`.

## Результат

### Docker-контейнер

![docker](screenshots/01-docker-ps.png)

### Запуск застосунку

![start](screenshots/02-start-log.png)

### Створення товару

![create](screenshots/03-create.png)

### Дані в базі після перезапуску

![restart](screenshots/04-after-restart.png)

### Пагінація

![page1](screenshots/05-page1.png)

![page2](screenshots/06-page2.png)

### Пошук

![search](screenshots/07-search.png)

### М'яке видалення

![delete](screenshots/08-delete.png)

### Відновлення

![restore](screenshots/09-restore.png)

![after-restore](screenshots/10-after-restore.png)

### Помилка валідації

![error](screenshots/11-validation-error.png)
