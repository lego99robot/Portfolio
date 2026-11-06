# MyProjectsWebsite

Отдельный локальный сайт-портфолио с проектами. Первая вкладка — интерактивная презентация Video2English.

## Безопасность

Проект не связан с репозиторием, переменными окружения, базой данных или Vercel-проектом Video2English. Он не импортирует файлы из `D:\video2english` и не может изменить рабочий сервис.

## Локальный просмотр

Проект не требует установки зависимостей. Можно запустить любой локальный статический сервер, например:

```powershell
node D:\MyProjectsWebsite\server.mjs
```

После этого открыть `http://127.0.0.1:4173`.

## Файлы

```text
MyProjectsWebsite/
├── assets/
│   └── video2english-logo.svg
├── docs/
│   └── VIDEO2ENGLISH_ARCHITECTURE.md
├── AGENTS.md
├── PROJECT_CONTEXT.md
├── README.md
├── app.js
├── index.html
├── server.mjs
└── styles.css
```

## Работа в новом чате

Попросить ассистента сначала прочитать `AGENTS.md`, `PROJECT_CONTEXT.md` и `docs/VIDEO2ENGLISH_ARCHITECTURE.md`. Этого достаточно, чтобы восстановить основные продуктовые и технические границы без пересказа истории чата.
