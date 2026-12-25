# Мой стиль кода — образцы

Агент: **перед тем как показать код логики, сравни его с этими примерами.** Код должен выглядеть так, как будто его написал я.

Собрано 2026-12-24 по всем публичным репозиториям `yusufzohirov`: 29 репозиториев (11 пустые), все ветки, вся история коммитов. Стиль логики взят из React/TypeScript-проектов: `homs`, `Redux-Jotai-Zustand`, `The-end-React`, `Next.jsHoms`.

## Образцы (мой код; `...` — пропущено)

### Маленькие функции — `The-end-React/src/lib/Token.ts`

```ts
export function getToken() {
  return localStorage.getItem("access_token");
}
```

### Вход — `homs`, `Login.tsx` (коммит `a3dc1a1`)

```tsx
type LoginForm = {
  email: string;
  password: string;
};

function Login() {
  ...
  async function onSubmit(data: LoginForm) {
    try {
      const res=await axios.post(api,data);
      saveToken(res.data.token);
      naviget(-1)
    } catch (error) {
      console.error(error);
    }
  }
```

### Запросы — `Redux-Jotai-Zustand/src/Store/StoreZa.ts`

```ts
  deletedData: async (id) => {
    try {
      await axios.delete(api + '/' + id)
      get().getData()
    } catch (error) {
      console.log(error)
    }
  },
```

### Одна форма для Add и Edit — `homs`, `QuaryUser.tsx`

```tsx
        if(idx===null){
            await addUser(user)
        }
        else{
            await edituser({id:idx, ...user})
        }

        reset()
        setIdx(null)
        setDialog(false)
        refetch()
```

### Ошибка и загрузка — `Next.jsHoms/app/todos/page.tsx`

```tsx
  async function deleteTodo(id) {
    setLoading(true)
    try {
      await axios.delete(`${API}/${id}`)
      setMessage("Todo deleted")
      await loadTodos()
    } catch {
      setMessage("Could not delete todo")
    } finally {
      setLoading(false)
    }
  }
```

## Мои привычки

- Всегда `async`/`await`. `.then()` нет ни в одном React-проекте.
- Одна функция — одно действие: `getData`, `addData`, `editData`, `deleteData`. Внутри один `try/catch`.
- После изменения сразу обновляю список: `getData()` / `refetch()`.
- Один `Dialog` для Add и Edit: `dialog` + `idx` (`null` — добавить, иначе — изменить).
- Компонент: чаще `function Name() {}` и `export default Name` в конце.
- Обработчики пишу и как `function`, и как `const handleEdit = (todo) => {}`. Имена: `handleAdd`, `handleEdit`, `handleSave`, `openEdit`, `onSubmit`.
- Адрес — константа `api` сверху файла. Путь собираю и через `+`, и через `` `${api}/${id}` ``. Оба варианта мои.
- **Отдельные `type` и `interface` не писать** (просьба автора, 2026-12-25). Параметр-объект: `obj: object`, id: `id: string`. Если без типа TypeScript не пропускает — самый короткий вариант и объяснить почему.
- Использую `...` для объектов, `?.`, `??`, `||`, тернарник в JSX, `.filter().map()`.

## Чего в моём коде нет

- `as const` — нигде.
- Свои generics, `Record<...>`, `unknown` — почти только в `Formik-RHF` (`src/lib/api.ts`). Он сложнее остальных, не бери его за образец.
- Zod почти не использовал: это для меня новое, объясняй подробнее.
- Свои хуки — только `useTodos` в `Formik-RHF`.

Если без чего-то из этого нельзя — объясни мне почему.

## Отличия этого проекта от моих привычек

Правила проекта важнее, на старый вариант не меняй:

| Раньше у меня | В этом проекте |
|---|---|
| Redux / Zustand / Jotai для данных | `useState` + `useEffect` |
| `useNavigate` | `redirect` / `router.replace` |
| `console.log(error)` | `catch { return "текст ошибки" }`, форма покажет его. Без логов и `axios.isAxiosError` |
| `any` или параметр без типа | `obj: object`, `id: string` (иначе `npm run build` или lint упадёт) |
| без `;`, разные кавычки | `;` и двойные кавычки (Prettier сделает сам) |

## На что смотреть при проверке моего кода

Это реально встречалось в моих проектах:

- опечатки в именах: `naviget`, `dilog`, `handeleDelete`, `Funck`, `loding.tsx` (Next.js такой файл не увидит, нужно `loading.tsx`);
- лишний пробел в `name="description "` — поле потом не найти;
- поле формы без `register` — его выбор не попадает в `onSubmit`;
- `file[0]` вместо `files[0]`;
- `"use client"` вместе с `async`-компонентом.

## Коммиты

У меня короткие: `section 3`, `hom10.1`, `jotai Crud`, `login, auth, home card`, `fix`.
Здесь тоже коротко, но чтобы было видно, что сделано: `register form`, `login action`, `fix login form`.
