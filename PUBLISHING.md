# Publishing Guide

## Подготовка к публикации

### 1. Убедитесь, что вы залогинены в npm

```bash
npm login
```

Введите свои credentials:
- Username
- Password
- Email
- One-time password (если включена 2FA)

Проверить текущего пользователя:
```bash
npm whoami
```

### 2. Проверьте package.json

Убедитесь, что все поля заполнены корректно:
- ✅ `name`: "react-native-thumbmark"
- ✅ `version`: "1.0.0" (или следующая версия)
- ✅ `description`: заполнено
- ✅ `repository`: ссылка на GitHub
- ✅ `author`: ваше имя и email
- ✅ `license`: "MIT"
- ✅ `keywords`: список ключевых слов для поиска

### 3. Подготовьте код

```bash
# Очистите старые build файлы
yarn clean

# Соберите библиотеку
yarn prepare

# Проверьте TypeScript
yarn typecheck

# Проверьте lint
yarn lint
```

### 4. Проверьте, что будет опубликовано

```bash
npm pack --dry-run
```

Эта команда покажет список файлов, которые будут включены в пакет.

### 5. Git: Закоммитьте все изменения

```bash
git add .
git commit -m "chore: prepare for v1.0.0 release"
git push origin main
```

## Публикация

### Вариант 1: Автоматическая публикация с release-it (Рекомендуется)

```bash
# Это создаст новый тег, обновит CHANGELOG, и опубликует на npm
yarn release

# Или для конкретной версии:
yarn release -- patch   # 1.0.0 -> 1.0.1
yarn release -- minor   # 1.0.0 -> 1.1.0
yarn release -- major   # 1.0.0 -> 2.0.0
```

release-it автоматически:
1. Создаст новый git tag
2. Обновит version в package.json
3. Создаст CHANGELOG.md
4. Закоммитит изменения
5. Опубликует на npm
6. Создаст GitHub Release

### Вариант 2: Ручная публикация

```bash
# 1. Обновите версию (выберите одну из команд)
npm version patch   # 1.0.0 -> 1.0.1
npm version minor   # 1.0.0 -> 1.1.0
npm version major   # 1.0.0 -> 2.0.0

# 2. Соберите пакет
yarn prepare

# 3. Опубликуйте на npm
npm publish

# 4. Запушьте tags в GitHub
git push --follow-tags
```

## После публикации

### 1. Проверьте пакет на npm

Откройте: https://www.npmjs.com/package/react-native-thumbmark

### 2. Установите и протестируйте

```bash
# В новом проекте
npm install react-native-thumbmark

# Проверьте, что все работает
```

### 3. Создайте GitHub Release (если не использовали release-it)

1. Перейдите на https://github.com/maxbsoft/react-native-thumbmark/releases
2. Нажмите "Draft a new release"
3. Выберите созданный tag
4. Добавьте описание изменений
5. Опубликуйте

## Versioning Guide

Следуйте [Semantic Versioning](https://semver.org/):

- **MAJOR** (1.0.0 -> 2.0.0): Breaking changes (несовместимые изменения API)
- **MINOR** (1.0.0 -> 1.1.0): Новая функциональность (обратно совместимая)
- **PATCH** (1.0.0 -> 1.0.1): Bug fixes (обратно совместимые исправления)

### Примеры:

- `1.0.0` - Initial release
- `1.0.1` - Исправлены баги
- `1.1.0` - Добавлен новый метод `getPersistentId()`
- `2.0.0` - Изменен API, удален старый метод

## Beta/Alpha releases

Для тестовых версий:

```bash
# Установите версию с тегом
npm version 1.1.0-beta.0

# Опубликуйте с тегом beta
npm publish --tag beta

# Пользователи смогут установить:
npm install react-native-thumbmark@beta
```

## Troubleshooting

### Ошибка: "You do not have permission to publish"

- Убедитесь, что вы залогинены: `npm whoami`
- Проверьте, что имя пакета свободно или принадлежит вам
- Если пакет под scoped (@maxbsoft/react-native-thumbmark), используйте: `npm publish --access public`

### Ошибка: "version already exists"

- Увеличьте версию: `npm version patch`
- Или измените version вручную в package.json

### Ошибка при сборке

```bash
# Очистите все и пересоберите
yarn clean
rm -rf node_modules
yarn install
yarn prepare
```

## Checklist перед публикацией

- [ ] README.md обновлен
- [ ] CHANGELOG.md обновлен (или создан)
- [ ] Все тесты проходят
- [ ] TypeScript проверка пройдена
- [ ] Lint проверка пройдена
- [ ] Версия обновлена
- [ ] Git изменения закоммичены
- [ ] Залогинены в npm
- [ ] iOS и Android примеры работают

## Полезные команды

```bash
# Посмотреть информацию о пакете
npm view react-native-thumbmark

# Посмотреть все версии
npm view react-native-thumbmark versions

# Удалить версию (только в течение 72 часов!)
npm unpublish react-native-thumbmark@1.0.0

# Устаревшая версия (deprecate)
npm deprecate react-native-thumbmark@1.0.0 "Please use version 1.0.1"
```
