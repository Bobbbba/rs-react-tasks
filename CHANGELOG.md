# Decision log — Weather Dashboard (Task 1)

### Added

- Создана ветка `functional-components_bobbbba` от ветки `functional-components`.

### Decisions

- **Сессия 0-Setup**: Установлены и настроены Vitest + RTL + jsdom для тестирования, Oxlint + Oxfmt для линтинга и форматирования, Husky + lint-staged для pre-commit проверок.
- **MSW**: Выбран Mock Service Worker для мокирования API в тестах, так как Vitest официально рекомендует его для перехвата сетевых запросов в Node-окружении.
- **Husky**: Pre-commit хук запускает `lint-staged`, который применяет `oxlint --fix` и `oxfmt --write` только к staged-файлам, что ускоряет проверку.
- **Сессия 1-Types**: Создан файл `types.ts` с интерфейсами `SavedLocation`, `CurrentWeather` и `GeocodingResponse`, точно описывающими ответы API Open-Meteo. Включен `import type` из-за настройки `verbatimModuleSyntax`.
- **State Management (Редьюсер)**: Выбрано использование `useReducer` для управления списком сохранённых локаций. Создан `savedLocationsReducer` с использованием дискриминированного union для экшенов (`ADD`, `REMOVE`, `FETCH_START`, `FETCH_SUCCESS`, `FETCH_ERROR`).
  - _Обоснование_: `useReducer` делает явными переходы состояний для каждой локации (idle/loading/success/error), в отличие от `useState` с вложенными объектами, что облегчает тестирование.
  - **Сессия 2 (Тесты редьюсера)**: Написаны unit-тесты для `savedLocationsReducer` с использованием Vitest. Покрыты сценарии добавления (ADD), предотвращения дубликатов, удаления (REMOVE), а также переходы состояний загрузки (FETCH_START, FETCH_SUCCESS, FETCH_ERROR).
  - _Обоснование_: Редьюсер тестируется как чистая функция изолированно от UI. Это гарантирует корректность бизнес-логики до начала работы над компонентами и дает быструю обратную связь без необходимости рендерить DOM.
  **Сессия 3 (Хук useLocalStorage)**: Создан дженерик-хук `useLocalStorage<T>` для синхронизации состояния React с `localStorage`. Написаны тесты с использованием `renderHook` из RTL.
    - *Обоснование*: Вынос логики в хук оправдан, так как он скрывает работу с браузерным API (парсинг JSON, обработка ошибок, `useEffect`). Дженерик `<T>` позволяет использовать хук для любых данных (массив локаций, настройки единиц). Использована ленивая инициализация `useState`, чтобы чтение из `localStorage` происходило один раз при монтировании.
    - **Deploy (GitHub Pages)**: Настроен `base: '/rs-react-tasks/'` в `vite.config.ts` и скрипты `predeploy`/`deploy` через пакет `gh-pages`. Сайт опубликован по адресу https://bobbbba.github.io/rs-react-tasks/.
    - *Обоснование*: GitHub Pages для project site обслуживает приложение из подкаталога `/rs-react-tasks/`, поэтому без `base` статические ресурсы запрашивались бы с корня домена и получали 404. Выбран GitHub Pages для Deploy.
    - **Сессия 4 (SearchBar)**: Создан компонент `SearchBar` с контролируемым инпутом через `useState`. Форма использует `role="search"` и связанный `label` для доступности. Добавлена валидация пустого ввода и обрезка пробелов (`trim`). Написаны тесты через `userEvent` (ввод, клик, проверка вызова `onSearch`).
    - *Обоснование*: Компонент презентационный — вся логика поиска передаётся через `onSearch`. Это позволяет тестировать форму изолированно без сети и делает компонент переиспользуемым.
    - **Сессия 5 (WeatherCard + API)**: Созданы функции `searchCity` и `fetchWeather` для Open-Meteo API. В `App` добавлены состояния `city`, `weather`, `status`, `error`, `unit`, и обработчик `handleSearch`, который последовательно вызывает Geocoding и Forecast API. `WeatherCard` отображает температуру и ветер, конвертирует C → F при рендере (без изменения state).
    - *Обоснование*: Конвертация единиц выполняется в рендере, а не хранится в состоянии, чтобы избежать рассинхронизации данных. Статусы `loading`/`error` обрабатываются в `App` через `FetchStatus`.

### Changed

- Нет

### Fixed

- Синхронизирован `pnpm-lock.yaml` с `package.json` после установки зависимостей через npm (исправлена ошибка CI `ERR_PNPM_OUTDATED_LOCKFILE`).
