# Логика 2 — вошедшего пользователя не пускать на `/login`

> **Устарело (2026-12-25):** здесь описан вариант с cookies. Мы храним токены в `localStorage`, актуальный код — `03-api.md`.

Файл: `src/app/(auth)/login/page.tsx`, строка с `TODO(логика)`.
Нужен готовый `src/lib/session.ts` (хотя бы две константы с именами cookies) — см. `01-session-api-login.md`, шаг 1.

## Зачем

Если пользователь уже вошёл и открыл `/login`, форма ему не нужна — сразу отправляем его в `/workspaces`.
Как понять, что он вошёл: посмотреть, есть ли у него наши cookies. Это и есть «сессия».

## Шаги

1. **Сделать функцию асинхронной.** `LoginPage` → `async`: чтение cookies асинхронное.
2. **Прочитать cookies.** `cookies()` из `next/headers`; в Next.js 16 — `await cookies()`.
3. **Проверить сессию.** Метод `has(имя)`. Проверяем **обе** cookies: access **или** refresh.
   Почему обе: access живёт 14 минут, refresh — 7 дней. Через 20 минут access уже нет,
   но человек всё ещё вошёл. Если проверять только access, через 15 минут он снова увидит форму.
4. **Перенаправить.** Сессия есть → `redirect("/workspaces")` из `next/navigation`, до `return`.
5. Сессии нет → показываем форму, как сейчас.

Импорты: `cookies` (`next/headers`), `redirect` (`next/navigation`), две константы из `@/lib/session`.

## Ловушки

- **`redirect` не в `try/catch`.** Он бросает особую «ошибку», которую ловит Next.js. Поймаете сами — перенаправления не будет.
- **Нужен `loading.tsx`.** Страница, которая читает cookies, — динамическая. С включённым Cache Components без `loading.tsx` (или `<Suspense>`) `npm run build` упадёт. `login/loading.tsx` уже есть.
- **`redirect` ≠ `router.replace`.** `redirect` — на сервере (`page.tsx`, Server Action). `router.replace` — в браузере, в клиентском компоненте (форма после входа).
- **Не `localStorage`.** `page.tsx` выполняется на сервере, а `localStorage` есть только в браузере. Сервер его не видит, а токены там может украсть любой скрипт на странице. Сессия — только в `httpOnly` cookies.

## Проверка

- `npm run lint`, `npm run build` проходят.
- Без cookies `/login` показывает форму.
- DevTools → Application → Cookies → `http://localhost:3001` → добавить вручную `refresh_token` с любым значением → обновить `/login` → перекинет на `/workspaces`. Удалить cookie → форма снова видна.

## Вопрос для обсуждения

Мы проверяем, *есть ли* cookie, но не проверяем, *правильный ли* в ней токен. Что будет, если в cookie лежит мусор?
(Ответ связан с `proxy.ts` — это следующая тема.)
