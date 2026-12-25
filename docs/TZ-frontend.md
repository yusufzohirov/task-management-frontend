# ТЗ — Task Management Frontend

| | |
|---|---|
| **Проект** | Веб-клиент Task Management (в стиле Plane) |
| **Компонент** | Frontend (Next.js) |
| **Бэкенд** | `Desktop/exam/task-management-backend`, REST API `/api/v1`, Swagger: http://localhost:3000/docs |
| **Версия** | 0.1 |
| **Дата** | 2026-12-24 |

Связанные документы:
- `ROADMAP.md` — план работ с чекбоксами, по нему идёт разработка.
- `CLAUDE.md` — правила для AI-агента (промпт проекта).
- `docs/PROMPTS.md` — готовые промпты для старта задач.
- Бэкенд: `TZ-task-management-backend.md`, `FRONTEND-TASKS.md` (список задач A*/B*).

---

## 1. Что строим

Веб-клиент для управления задачами, по образцу Plane (app.plane.so): workspaces → projects → issues, циклы (спринты), модули (эпики), комментарии, история, вложения, уведомления, участники и роли.

Принцип тот же, что у бэкенда: **чисто и легко**. Покрываем то, что умеет API, без лишнего.

**Не делаем в этой версии:** real-time (WebSocket), OAuth (на бэкенде ещё нет), AI, wiki/pages, интеграции, биллинг, аналитику, saved views.

---

## 2. Стек и главные правила

Стек зафиксирован в документе команды «Frontend Stack» (заменяет раздел Recommended stack в `FRONTEND-TASKS.md`):

| Задача | Выбор |
|---|---|
| Framework, routing | Next.js 16, App Router (`cacheComponents` включён) |
| UI | React 19; страницы серверные, списки и формы клиентские |
| Язык | TypeScript strict |
| Чтение данных | `axios` в клиентских компонентах (`useEffect` + `useState`) |
| Изменение данных | функции с `axios`, затем обновить список |
| Формы | React Hook Form + `@hookform/resolvers` |
| Валидация | Zod 4 (одна схема для формы и для action) |
| Стили | Tailwind CSS 4 |
| UI-компоненты | shadcn/ui (`base-nova`, `@base-ui/react`), `lucide-react`, `sonner`, `next-themes` |
| Markdown | `react-markdown` (тела issues и комментариев хранятся как markdown) |

**Запросы и токены:** `axios` из браузера, токены в `localStorage` — решение автора 2026-12-25. Документ команды требует `fetch`, Server Actions и `httpOnly` cookies: согласовать.

**Запрещено без обсуждения в команде:** TanStack Query, SWR, Redux, Zustand, React Router.

Правила:
1. `page.tsx` серверный; компонент с данными, state или событиями — `'use client'`.
2. Чтение — `axios` в клиентском компоненте через `useEffect`.
3. Изменение — функция из `actions.ts`, после неё обновить список.
4. Браузер не ходит в API напрямую. Исключение: загрузка файлов по presigned URL.
5. Токены — в `localStorage`.
6. Фильтры, сортировка, группировка, `cursor`, вид (список/доска) — в URL (`searchParams`).
7. Для каждого списка: вид загрузки, ошибки и пустое состояние.

```
Чтение:    Клиентский компонент → axios → API
Изменение: RHF + Zod → actions.ts → axios → API → обновить список
```

---

## 3. Роли и права

### 3.1 Роли workspace (их проверяет бэкенд)

Бэкенд считает ранг: `guest (0) < member (1) < admin (2) < owner (3)`. Маршрут требует минимальную роль.

| Роль | Кто это | Коротко |
|---|---|---|
| **Owner** | Создатель workspace. Ровно один. | Всё, включая удаление workspace и передачу владения |
| **Admin** | Менеджер команды | Участники, проекты, состояния, метки, настройки. Не удаляет workspace |
| **Member** | Обычный пользователь | Работает с задачами, циклами, модулями, комментариями, файлами |
| **Guest** | Наблюдатель | Только чтение. Не может даже комментировать |

### 3.2 Матрица прав (по коду бэкенда, `src/modules/*/routes.ts`)

| Действие | Guest | Member | Admin | Owner |
|---|:-:|:-:|:-:|:-:|
| Создать свой workspace | ✅ | ✅ | ✅ | ✅ |
| Смотреть workspace, участников, проекты, задачи, циклы, модули, комментарии, историю, вложения | ✅ | ✅ | ✅ | ✅ |
| Свои уведомления: смотреть, отметить прочитанным | ✅ | ✅ | ✅ | ✅ |
| Покинуть workspace | ✅ | ✅ | ✅ | ❌ (сначала передать владение) |
| Создавать/менять/удалять задачи, исполнителей, метки задачи, связи | ❌ | ✅ | ✅ | ✅ |
| Циклы и модули: CRUD, добавлять/убирать задачи | ❌ | ✅ | ✅ | ✅ |
| Писать комментарии, загружать файлы | ❌ | ✅ | ✅ | ✅ |
| Править/удалять **свой** комментарий, **свой** файл | ❌ | ✅ | ✅ | ✅ |
| Править/удалять **чужой** комментарий или файл | ❌ | ❌ | ✅ | ✅ |
| Создавать, менять, архивировать, удалять проекты | ❌ | ❌ | ✅ | ✅ |
| Участники проекта: добавить/убрать | ❌ | ❌ | ✅ | ✅ |
| Состояния (states) и метки (labels) проекта: CRUD | ❌ | ❌ | ✅ | ✅ |
| Переименовать workspace | ❌ | ❌ | ✅ | ✅ |
| Пригласить по email, сменить роль, удалить участника | ❌ | ❌ | ✅ | ✅ |
| Удалить workspace, передать владение | ❌ | ❌ | ❌ | ✅ |

Ограничения бэкенда, которые UI должен учитывать:
- Роль owner нельзя сменить, owner нельзя удалить.
- Нельзя сменить роль самому себе.
- Назначить можно только роли `admin | member | guest`. Owner появляется только через передачу владения.
- При передаче владения старый owner становится admin.

### 3.3 Как UI применяет права

- Бэкенд — единственный источник правды. UI **прячет или блокирует** то, что запрещено, но всегда готов к `403` (показываем понятную ошибку).
- Текущую роль берём так: `GET /auth/me` → `id`, затем `GET /workspaces/:slug/members` → находим себя. Обернуть в React `cache()`, чтобы за один рендер был один запрос (`src/features/workspaces/queries.ts → getCurrentMember(slug)`).
- Правила дублируем в одном месте: `src/lib/permissions.ts` (`ROLE_RANK`, `can(role, action)`). Компоненты не сравнивают строки ролей сами.
- Guest видит те же страницы, но без кнопок «Создать», без drag-and-drop на доске, без формы комментария, поля задачи только для чтения.

### 3.4 Роли проекта

В базе есть `ProjectRole: admin | member | viewer`, создатель проекта становится его admin. **Бэкенд пока не проверяет роли проекта** при работе с задачами: любой участник workspace видит все проекты. Во фронтенде показываем роль проекта в списке участников проекта, но права считаем по роли workspace. Если бэкенд начнёт проверять — меняем только `lib/permissions.ts`.

---

## 4. Сценарии по ролям

### Owner
1. Регистрируется → попадает на `/workspaces` → создаёт workspace (name + slug).
2. Создаёт проект (name + identifier, например `MOB`). Бэкенд сам создаёт состояния по умолчанию.
3. Настраивает состояния и метки проекта.
4. Приглашает людей по email с ролью (admin/member/guest).
5. Работает с задачами как member.
6. Settings → Danger zone: передать владение, удалить workspace (с подтверждением вводом slug).

### Admin
1. Получает приглашение → `/invites/[token]` → входит или регистрируется → принимает.
2. Управляет участниками: роли, удаление, приглашения.
3. Создаёт и архивирует проекты, добавляет участников проекта, правит states/labels.
4. Модерирует: может править/удалять чужие комментарии и файлы.
5. Не видит «Удалить workspace» и «Передать владение».

### Member
1. Принимает приглашение, видит проекты workspace.
2. Главный экран — список/доска задач проекта: фильтры, сортировка, группировка.
3. Создаёт задачи, двигает по доске, назначает исполнителей, ставит метки, даты, приоритет.
4. Открывает задачу: описание (markdown), подзадачи, связи, комментарии, история, файлы.
5. Планирует циклы и модули.
6. Получает уведомления (назначили, упомянули, прокомментировали).
7. Настройки проекта и workspace видит только для чтения (или не видит пунктов меню).

### Guest
1. Принимает приглашение, видит проекты и задачи только для чтения.
2. Может читать комментарии, историю, скачивать файлы, получать уведомления.
3. Может покинуть workspace.

---

## 5. Экраны и маршруты

Закрытые страницы без токена ведут на `/login` (проверка в браузере).

| Маршрут | Экран | Роль | API |
|---|---|---|---|
| `/` | Редирект: есть сессия → `/workspaces`, нет → `/login` | — | — |
| `/login` | Вход | public | `POST /auth/login` |
| `/register` | Регистрация (`?invite=<token>` пробрасывает `invite_token`) | public | `POST /auth/register` |
| `/invites/[token]` | Приглашение: кто пригласил, workspace, роль → «Принять» | public / вход | `GET /invites/:token`, `POST /invites/:token/accept` |
| `/workspaces` | Мои workspaces + создать | любой | `GET/POST /workspaces` |
| `/workspaces/[slug]` | Редирект на `projects` | guest+ | — |
| `/workspaces/[slug]/projects` | Проекты (карточки/список), создать | guest+ / создать admin+ | `GET/POST /projects` |
| `/workspaces/[slug]/projects/[projectId]/issues` | Задачи: `?layout=list\|board`, фильтры, сортировка, группировка, курсор | guest+ | `GET /issues` |
| `/workspaces/[slug]/projects/[projectId]/issues/[issueId]` | Задача: поля, описание, подзадачи, связи, комментарии, история, файлы | guest+ | issues, comments, relations, activity, attachments |
| `/workspaces/[slug]/projects/[projectId]/cycles` | Циклы: upcoming / active / completed | guest+ | `GET/POST /cycles` |
| `/workspaces/[slug]/projects/[projectId]/cycles/[cycleId]` | Цикл: прогресс + задачи | guest+ | `GET /cycles/:id`, `/cycles/:id/issues` |
| `/workspaces/[slug]/projects/[projectId]/modules` | Модули | guest+ | `GET/POST /modules` |
| `/workspaces/[slug]/projects/[projectId]/modules/[moduleId]` | Модуль: прогресс + задачи | guest+ | `GET /modules/:id` |
| `/workspaces/[slug]/projects/[projectId]/settings` | Проект: общее, архив, удаление | admin+ | `PATCH/DELETE /projects/:id` |
| `/.../settings/members` | Участники проекта | список guest+, правка admin+ | `/projects/:id/members` |
| `/.../settings/states` | Состояния; удаление с выбором, куда перенести задачи | admin+ | `/states` |
| `/.../settings/labels` | Метки с цветом | admin+ | `/labels` |
| `/workspaces/[slug]/notifications` | Все уведомления, прочитать одно/все | guest+ | `/notifications` |
| `/workspaces/[slug]/settings` | Workspace: имя | admin+ | `PATCH /workspaces/:slug` |
| `/workspaces/[slug]/settings/members` | Участники, роли, приглашения | список guest+, правка admin+ | `/members`, `/members/invite` |
| `/workspaces/[slug]/settings/danger` | Покинуть / передать владение / удалить | см. §3.2 | `/leave`, `/transfer-ownership`, `DELETE` |
| `/profile` | Профиль (имя, аватар), смена пароля, выход | любой | `/auth/me`, `/auth/change-password`, `/auth/logout` |

### 5.1 Оболочка приложения (как в Plane)

- **Верхняя панель:** переключатель workspace (слева), поиск задач (позже), колокольчик уведомлений со счётчиком `unread_count`, меню профиля.
- **Левое меню workspace:** Projects, Notifications, Settings. Внутри проекта: Issues, Cycles, Modules, Settings.
- **Контент:** заголовок страницы + панель действий (фильтры, переключатель list/board, кнопка «Создать»).
- Тёмная и светлая тема через CSS-переменные Tailwind. На мобильном меню сворачивается.

### 5.2 Экран задач (главный)

- **Список:** ключ (`MOB-123`), заголовок, состояние, приоритет, исполнители, срок. «Загрузить ещё» по `next_cursor`.
- **Доска:** колонки по состояниям (порядок по `group`: backlog → unstarted → started → completed → cancelled). Перетаскивание карточки → запрос `PATCH state_id`, оптимистично через `useOptimistic`, при ошибке откат. Нативный HTML5 drag-and-drop, без библиотек.
- **Фильтры в URL:** `state`, `priority`, `assignee`, `label`, `cycle`, `module`, `search`, `due_before`, `due_after`. Логика AND. «Сбросить всё».
- **Сортировка:** `sort_by` (`created_at | updated_at | priority | due_date | sort_order`) + `order`.
- **Группировка:** `group_by` (`state | priority | assignee`) — секции со счётчиками.
- **Создание задачи:** модальное окно: заголовок, состояние, приоритет, исполнители, метки, даты, родитель (только один уровень).

### 5.3 Как это выглядит в Plane (просмотрено 2026-12-24, app.plane.so)

Берём устройство экранов, но не копируем бренд, тексты и картинки Plane.

| Экран | Что видно в Plane | Что делаем мы |
|---|---|---|
| Оболочка | Узкая полоса слева (Work, Settings), рядом меню: Home, Your work, Projects; под проектом — Work items, Cycles, Modules. Сверху поиск, inbox, аватар. Тёмная тема | То же меню без Wiki/AI/Views/Pages. Меню проекта раскрывается в левой колонке |
| Проекты | Сетка карточек: обложка, название, код (`YUSUF`), лид, метка «Joined». Сверху сортировка, фильтр, «Add Project» | Сетка `Card`: код, название, описание, лид. Кнопка «Создать проект» открывает `Dialog` |
| Задачи — список | Сгруппированы по состоянию: заголовок группы с иконкой и счётчиком; строка: ключ `YUSUF-3`, заголовок, состояние, приоритет, исполнители; внизу группы «+ New work item» | Список по умолчанию сгруппирован по состоянию (`group_by=state`). Быстрое добавление в группу — одна строка ввода заголовка |
| Задачи — доска | Колонки по состояниям со счётчиком и «+»; карточка: ключ, заголовок, плашки состояния, приоритета, исполнителя | Так же. Перетаскивание меняет состояние |
| Переключатель вида | Иконки: список, доска, календарь, таблица, гант; «Filters», «Display», «Add work item» | Только список и доска (`?layout=`). Фильтры — выпадающее меню, «Display» — сортировка и группировка |
| Карточка задачи | Боковая панель поверх списка (адрес `?workItem=KEY`), можно развернуть на весь экран. Сверху: ключ, заголовок, плашки State / Priority / Assignees / Start date / Due date; описание; «Add sub-work item», связи, файлы; блок свойств (Parent, Labels, Cycle, Modules), кто и когда создал; внизу лента «All / Activity / Comments» с полем комментария | Боковая панель (`Sheet`) по `?issue=<id>` поверх списка + отдельная страница `/issues/[issueId]`. Лента: комментарии и история в одном списке по времени, вкладки «Все / Комментарии / История» |
| Циклы | Вкладки Active / Upcoming / Completed; у цикла кольцо %, даты, разбивка по группам состояний, график burn-down | Вкладки и кольцо % + полоски по группам из `progress` бэкенда. Графика burn-down нет (бэкенд не отдаёт данные по дням) |
| Модули | Строки: кольцо %, название, даты, статус (Planned, Backlog, In Progress), лид, избранное | Строки или карточки: %, название, даты, статус, лид. Без избранного |
| Состояния | Пять блоков по группам (Backlog, Unstarted, Started, Completed, Cancelled), у блока «+», у состояния цвет, метка «Default», меню «…» | Так же |
| Настройки | Отдельный раздел со своим меню: Workspace settings (General, Members) и Project settings (General, Members, States, Labels) | Так же, только эти пункты |
| Участники | Таблица: имя, display name, email, роль (выпадающий список), меню «…»; кнопка «Add member» | Таблица `Table`, роль через `Select` (только admin+), «Пригласить» → `Dialog` с email и ролью |
| Уведомления | Inbox на две колонки: слева список (All / Mentions), справа выбранное; «прочитать всё» | Список с вкладками «Все / Непрочитанные», клик ведёт к задаче, «Прочитать всё» |

Обновление маршрутов по итогам осмотра:
- `/workspaces/[slug]/projects/[projectId]/issues?issue=<issueId>` — открывает задачу в боковой панели, полная страница остаётся.
- `layout` по умолчанию — `list`, `group_by` по умолчанию — `state`.

---

## 6. Особенности API (что учесть)

| Тема | Что учесть |
|---|---|
| Ошибки | `{ error: { code, message, details } }`. Тексты уже английские; технические («Missing or malformed Bearer token») заменяем понятными в `src/lib/errors.ts`, неизвестные — по `code` |
| Даты | `due_date`, `start_date` — ISO datetime. Значение `<input type="date">` переводим в ISO |
| Список задач | Без `group_by`: `{ data, next_cursor }`. С `group_by`: `{ group_by, groups }`. Две Zod-схемы |
| Пагинация | `cursor` + `limit` (до 100, по умолчанию 50) |
| Уведомления | `{ data, unread_count, next_cursor }` |
| Задача | Адресуется по `issueId` (UUID). Ключ `MOB-123` = `project.identifier` + `sequence_id`, только для показа |
| Подзадачи | Один уровень: у подзадачи нельзя создать подзадачу (UI прячет кнопку) |
| Удаление состояния | Нужно выбрать состояние, куда перенести задачи |
| Вложения | `POST /attachments` → presigned URL → браузер грузит файл прямо в хранилище → список. Скачивание по `download_url` |
| Регистрация | `email`, `password` (от 8), `display_name`, опционально `invite_token` |
| Смена пароля | Отзывает все refresh tokens → удаляем токены и ведём на `/login` |
| Выход | `POST /auth/logout` с `refresh_token`, затем удаляем оба токена |
| Добавить участника | Эндпоинт `POST /members` принимает `user_id`, но поиска пользователей нет. В UI добавляем людей **через приглашение по email** |
| Rate limit | 300 запросов/мин на IP, для login/register/refresh — 10. Передаём `X-Forwarded-For` |
| Zod | На бэкенде v3, у нас v4. `z.string().email()` → `z.email()`, `z.string().uuid()` → `z.uuid()` |

### 6.1 Пробелы бэкенда (обсудить с командой бэкенда)

1. Нет поля «моя роль» в `GET /workspaces` и `GET /workspaces/:slug` — приходится запрашивать список участников.
2. Роли проекта (`admin/member/viewer`) хранятся, но не проверяются.
3. Нет поиска пользователей для «добавить существующего» — используем приглашения.
4. OAuth не готов — кнопок «Войти через Google» нет.
5. В `.env` бэкенда `FRONTEND_URL` по умолчанию `http://localhost:5173` — нужно `http://localhost:3001`, иначе ссылки в письмах-приглашениях битые.

---

## 7. Структура проекта

```
src/
  app/
    layout.tsx                       # html, шрифты, тема
    page.tsx                         # редирект
    not-found.tsx
    (auth)/
      layout.tsx                     # центрированная карточка
      login/page.tsx
      register/page.tsx
    invites/[token]/page.tsx
    profile/page.tsx
    workspaces/
      page.tsx                       # мои workspaces + создать
      loading.tsx
      [workspaceSlug]/
        layout.tsx                   # оболочка: верхняя панель + меню (данные в <Suspense>)
        page.tsx                     # redirect → projects
        error.tsx
        notifications/page.tsx (+ loading.tsx)
        settings/
          layout.tsx                 # меню настроек
          page.tsx                   # общее
          members/page.tsx
          danger/page.tsx
        projects/
          page.tsx, loading.tsx, error.tsx
          [projectId]/
            layout.tsx               # вкладки Issues / Cycles / Modules / Settings
            issues/
              page.tsx, loading.tsx, error.tsx
              [issueId]/page.tsx (+ loading.tsx)
            cycles/page.tsx, [cycleId]/page.tsx
            modules/page.tsx, [moduleId]/page.tsx
            settings/
              page.tsx, members/page.tsx, states/page.tsx, labels/page.tsx
  features/                         # один к одному с src/modules/ бэкенда
    auth/          schema.ts, queries.ts, actions.ts, components/   # вход, регистрация, профиль, пароль, выход
    workspaces/    ...                                              # workspaces + участники + приглашения по email
    invites/       ...                                              # публичная страница приглашения, принять
    projects/      ...                                              # проекты + участники проекта
    states/        ...
    labels/        ...
    issues/        ..., search-params.ts                            # задачи, исполнители, метки задачи
      relations/   ...                                              # связи задач (как issues/relations на бэкенде)
    comments/      ...
    activity/      ...
    attachments/   ...
    cycles/        ...
    modules/       ...
    notifications/ ...
  components/
    ui/            компоненты shadcn (npx shadcn@latest add ...): button, input, textarea,
                   label, field, select, badge, avatar, card, table, dialog, alert-dialog,
                   dropdown-menu, separator, skeleton, sonner, tabs, tooltip, checkbox
    theme-provider.tsx
    layout/        app-header, workspace-switcher, sidebar, notifications-bell, user-menu
  lib/
    api.ts           # axios — пишет автор
    permissions.ts   # ROLE_RANK, can()
    errors.ts        # понятные сообщения вместо технических ошибок API
    dates.ts         # date input ↔ ISO, форматирование
    utils.ts         # cn() — склейка классов (shadcn)
```

### 7.1 Структура повторяет бэкенд

Папки в `src/features/` называются **так же, как модули бэкенда** в `src/modules/`. Нужна фича — смотрим модуль с тем же именем на бэкенде.

| Бэкенд `src/...` | Фронтенд `src/...` | Что общего |
|---|---|---|
| `modules/<имя>/` | `features/<имя>/` | Одно имя: `auth`, `workspaces`, `issues`, `issues/relations`... |
| `modules/<имя>/schema.ts` | `features/<имя>/schema.ts` | Те же поля и правила (Zod), имена полей как в API — `snake_case` |
| `modules/<имя>/service.ts` (чтение) | `features/<имя>/queries.ts` | Получить данные |
| `modules/<имя>/service.ts` (запись) | `features/<имя>/actions.ts` | Создать, изменить, удалить |
| `modules/<имя>/routes.ts` | `app/.../page.tsx` | Адреса. На бэкенде — адреса API, у нас — адреса страниц |
| `modules/<имя>/controller.ts` | — | Нет отдельного слоя |
| `lib/errors.ts` | `lib/errors.ts` | Ошибки (там создаём, тут показываем) |
| `lib/jwt.ts` | `features/auth/actions.ts` | Токены (там выпускаем, тут храним в `localStorage`) |
| `plugins/auth-hook.ts` | проверка токена на закрытых страницах | Без входа не пускаем |
| `plugins/workspace-hook.ts` | `lib/permissions.ts` + `getCurrentMember` | Роль в workspace и права |
| `config/env.ts` | `.env.local` (`API_URL`) | Настройки окружения |

Каждая фича устроена одинаково:
- `schema.ts` — Zod-схемы ответа API, входных данных форм, типы.
- `queries.ts` — функции чтения через `axios`.
- `actions.ts` — функции записи через `axios`, при ошибке возвращают текст.
- `components/` — формы и списки, `'use client'`.

---

## 8. Нефункциональные требования

- **Безопасность:** токены в `localStorage` (риск: их может прочитать чужой скрипт, поэтому никакого `dangerouslySetInnerHTML`); пароль и токены нигде не логируются.
- **Производительность:** независимые запросы через `Promise.all`; данные в layout — в отдельном компоненте внутри `<Suspense>`; без общего кеша пользовательских данных (`cache: 'no-store'`).
- **UX:** skeleton при загрузке, пустые состояния с действием («Создайте первый проект»), понятные ошибки, подтверждение опасных действий.
- **Доступность:** `label` у полей, `aria-invalid`, `role="alert"` для ошибок, фокус в модалке, ESC закрывает, всё доступно с клавиатуры.
- **Язык интерфейса:** английский.
- **Качество:** `npm run lint`, `npm run test` и `npm run build` проходят перед каждым PR. Vitest — для логики в `src/lib`, экраны проверяем руками по ролям после каждой фазы.

---

## 9. Definition of Done (MVP)

- Все экраны из §5 работают с живым бэкендом.
- Права из §3.2 соблюдаются в UI для всех четырёх ролей (проверено руками под каждой ролью).
- Каждый список имеет вид загрузки, ошибки и пустое состояние.
- Фильтры, сортировка, группировка и курсор живут в URL и переживают перезагрузку.
- Сессия обновляется при ответе 401, выход и смена пароля удаляют токены.
- `npm run lint`, `npm run test`, `npm run build` проходят.
- Готовы фазы 0–6 и 9 из ROADMAP.md (обязательный минимум).
