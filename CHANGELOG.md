# Decision log — Weather Dashboard (Task 1)

### Added
- Создана ветка `functional-components_bobbbba` от ветки `functional-components`.

### Decisions
- **Setup**: Установлены и настроены Vitest + RTL + jsdom для тестирования, Oxlint + Oxfmt для линтинга и форматирования, Husky + lint-staged для pre-commit проверок.
- **MSW**: Выбран Mock Service Worker для мокирования API в тестах, так как Vitest официально рекомендует его для перехвата сетевых запросов в Node-окружении.
- **Husky**: Pre-commit хук запускает `lint-staged`, который применяет `oxlint --fix` и `oxfmt --write` только к staged-файлам, что ускоряет проверку.

### Changed
- Нет

### Fixed
- Нет