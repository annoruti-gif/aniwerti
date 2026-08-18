# Архитектура ANIWERTI

## Общая схема

```
ANIWERTI Frontend (React + Next.js)
         ↓
    ┌────┴────┐
    ↓         ↓
Shikimori  Kodik
 (каталог) (видео)
```

## Компоненты

### Frontend
- Header
- BottomNav (🏠 🔍 🔖 👤)
- AnimeCard
- Player (встроенный)
- SearchBar
- ProfileSettings

### API
- Shikimori: список, поиск, метаданные, расписание
- Kodik: видеопотоки, озвучка, качество

### Хранилище
- IndexedDB: закладки, история, позиция просмотра
- LocalStorage: настройки пользователя

## Данные (IndexedDB)

**bookmarks** - сохраненные аниме
**watchHistory** - история просмотра
**userSettings** - настройки (тема, качество, язык и т.д.)