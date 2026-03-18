## Верхнеуровневые бизнес-процессы игры

### A. Процессы игрока (Player Journey)

**1. Аутентификация и персонализация**

- BP-PLAYER-001: Создание персонажа (выбор внешности, ника)
- BP-PLAYER-002: Первый вход и обучение (туториал базовых механик)
- BP-PLAYER-003: Загрузка мира и спавн персонажа
- BP-PLAYER-004: Сохранение и загрузка прогресса

**2. Исследование и навигация**

- BP-WORLD-001: Посещение миров других игроков
- BP-WORLD-002: Создание собственного мира
- BP-WORLD-003: Процедурная генерация нового мира
- BP-WORLD-004: Телепортация между мирами (порталы)

### B. Основные игровые механики (Core Gameplay)

**3. Система фарминга и крафтинга**

- BP-FARM-001: Разрушение блоков (punch механика)[1]
- BP-FARM-002: Сбор семян и ресурсов
- BP-FARM-003: Посадка семян и рост деревьев
- BP-CRAFT-001: Сплайсинг семян (комбинирование двух семян в новый блок)[2]
- BP-CRAFT-002: Валидация рецептов крафта
- BP-FARM-004: Автоматизация фарма (машины, боты)

**4. Экономическая система**

- BP-ECON-001: Торговля между игроками (peer-to-peer)
- BP-ECON-002: Создание и управление магазином (vending machines)
- BP-ECON-003: Система цен и валюты (gems/byte coins)
- BP-ECON-004: Аукцион и биржа предметов
- BP-ECON-005: Налоговая система и комиссии (для балансировки экономики)[4]

**5. Система вознаграждений**

- BP-REWARD-001: Награды за рыбалку
- BP-REWARD-002: Прохождение подземелий (dungeons)
- BP-REWARD-003: Событийные квесты и достижения
- BP-REWARD-004: Ежедневные задания и бонусы
- BP-REWARD-005: Система прогрессии и уровней навыков

**6. PvP и социальные активности**

- BP-PVP-001: Боевая система (атака, защита, урон)
- BP-PVP-002: Арены и мини-игры
- BP-SOCIAL-001: Система друзей и гильдий
- BP-SOCIAL-002: Чат (глобальный, локальный, личный)
- BP-SOCIAL-003: События и конкурсы, создаваемые игроками

### C. Системные процессы ECS (Technical Layer)

**7. Игровой цикл и системы**

- BP-ECS-001: Инициализация ECS-систем при запуске
- BP-ECS-002: Главный игровой цикл (Input → Logic → Physics → Render)
- BP-ECS-003: Система ввода (InputSystem)
- BP-ECS-004: Система движения и физики (MovementSystem, PhysicsSystem)
- BP-ECS-005: Система рендеринга (RenderSystem, CameraSystem)
- BP-ECS-006: Система управления сущностями (EntityManager)

**8. Мультиплеер и синхронизация**

- BP-NET-001: Подключение к серверу мира
- BP-NET-002: Синхронизация состояния мира (блоки, предметы)
- BP-NET-003: Синхронизация позиций игроков
- BP-NET-004: Обработка конфликтов и lag compensation
- BP-NET-005: Система событий (event broadcasting)

**9. Управление данными**

- BP-DATA-001: Сохранение состояния мира (chunks, блоки)
- BP-DATA-002: Загрузка и выгрузка чанков (chunk streaming)
- BP-DATA-003: Система инвентаря (ItemSystem, InventoryComponent)
- BP-DATA-004: Кэширование и оптимизация памяти

### D. Мета-процессы и расширения

**10. UI/UX потоки**

- BP-UI-001: Главное меню и навигация
- BP-UI-002: Управление инвентарём (drag-and-drop)
- BP-UI-003: Интерфейс крафта и сплайсинга
- BP-UI-004: Интерфейс торговли
- BP-UI-005: Настройки (графика, управление, звук)

**11. Контент и балансировка**

- BP-CONTENT-001: Процесс добавления новых предметов (recipe tree)
- BP-CONTENT-002: Балансировка экономики (мониторинг инфляции)[4]
- BP-CONTENT-003: Античит и защита от эксплойтов
- BP-CONTENT-004: Модерация контента (миры, имена)

## Рекомендации по приоритизации

**MVP процессы (начните с них):**

- BP-FARM-001/002/003 + BP-CRAFT-001/002 — базовая механика разрушения/посадки/сплайсинга[2][1]
- BP-ECS-001/002/003/004/005 — технический фундамент игрового цикла
- BP-WORLD-002/003 + BP-DATA-001/002 — создание и сохранение миров
- BP-UI-001/002/003 — минимальный интерфейс для игры

**Post-MVP (для улучшения игры):**

- BP-ECON-001/002/003/004/005 — глубокая экономическая система как в Pixel Worlds[3]
- BP-REWARD-001/002/003/004 — разнообразие способов заработка
- BP-NET-001/002/003/004 — мультиплеер и синхронизация
- BP-PVP-001/002 + BP-SOCIAL-001/002 — социальные функции

**Swimlanes для моделирования:**
Player Entity → Input System → Game Logic Systems → World/Chunk Manager → Network System → Server → Database

[1](https://www.bluestacks.com/blog/game-guides/growtopia/gtp-beginners-guide-en.html)
[2](https://news.ubisoft.com/en-us/article/3tCqgdSlsYhmaKvKl4vz3v/growtopia-creativity-abounds-in-ubisofts-mmo)
[3](https://pixel-worlds.en.softonic.com)
[4](https://www.youtube.com/watch?v=fejaYvu6-qU)
[5](https://growtopia.fandom.com/wiki/Guides_and_Tutorials)
[6](https://www.youtube.com/watch?v=T_hkqWu8Q-s)
[7](https://en.wikipedia.org/wiki/Growtopia)
[8](https://www.gamedeveloper.com/design/my-ideal-mmo-a-5-part-series-on-a-theoretical-sandbox-mmo)
[9](https://growtopia.fandom.com/wiki/Guide:Games)
[10](https://www.reddit.com/r/MMORPG/comments/256dr7/developing_an_25d_sandbox_style_mmorpg_what_do/)


Идейки:
 - Добавить FSM для анимаций и врагов
 - Использовать Event-bus для общения между inventory -> systems -> chat. ИСПОЛЬЗОВАТЬ СТРОГО ТОЛЬКО В ui/ecs.
 - Переписать инвентарь, чтобы можно было хранить любые предметы в инвентаре (не только блоки).
 - Исправить pickup-system. Подбираться должно только, если игрок стоит в области предмета.
 - Переписать на typescript.
 - узнать про tweening.
 - 