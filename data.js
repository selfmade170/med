/* ============================================
   GENO-GAME — Data & Localization
   ============================================ */

// Game Types Configuration
const GAME_TYPES = {
    situational: {
        id: 'situational',
        mandatoryField: {
            ru: { label: 'Контекст игры', placeholder: 'в аэропорту / у врача / на собеседовании...' },
            en: { label: 'Game Context', placeholder: 'at the airport / at the doctor / job interview...' }
        },
        suggestions: {
            ru: ['в аэропорту', 'в ресторане', 'у врача', 'на собеседовании', 'в отеле', 'в магазине', 'на вокзале', 'в банке', 'в полиции', 'на таможне'],
            en: ['at the airport', 'at a restaurant', 'at the doctor', 'job interview', 'at a hotel', 'at a store', 'at the train station', 'at the bank', 'at the police station', 'at customs']
        }
    },
    simulation: {
        id: 'simulation',
        mandatoryField: {
            ru: { label: 'Что моделируем?', placeholder: 'миссия на Марс / управление городом / экосистема...' },
            en: { label: 'What are we simulating?', placeholder: 'Mars mission / city management / ecosystem...' }
        },
        suggestions: {
            ru: ['миссия на Марс', 'управление городом', 'работа экосистемы', 'выборы президента', 'запуск стартапа', 'международные переговоры', 'управление больницей', 'работа фондовой биржи'],
            en: ['Mars mission', 'city management', 'ecosystem dynamics', 'presidential election', 'startup launch', 'international negotiations', 'hospital management', 'stock exchange']
        }
    },
    debates: {
        id: 'debates',
        mandatoryField: {
            ru: { label: 'Какой вопрос обсуждают?', placeholder: 'нужны ли роботы? / город vs деревня...' },
            en: { label: 'What question is being debated?', placeholder: 'do we need robots? / city vs countryside...' }
        },
        suggestions: {
            ru: ['нужны ли роботы в школе?', 'город или деревня — где лучше жить?', 'должны ли дети иметь смартфоны?', 'нужна ли школьная форма?', 'ИИ — друг или враг?', 'онлайн или очное обучение?'],
            en: ['should robots be in schools?', 'city or countryside — where is life better?', 'should children have smartphones?', 'is school uniform necessary?', 'AI — friend or foe?', 'online or in-person learning?']
        }
    },
    reconstruction: {
        id: 'reconstruction',
        mandatoryField: {
            ru: { label: 'Какое событие разыгрываем?', placeholder: 'Суд над Сократом / Открытие ДНК...' },
            en: { label: 'What event are we recreating?', placeholder: 'Trial of Socrates / Discovery of DNA...' }
        },
        suggestions: {
            ru: ['Суд над Сократом', 'Открытие ДНК', 'Первый полёт братьев Райт', 'Венский конгресс', 'Встреча Ялтинской конференции', 'День основания ООН', 'Эксперимент Менделя'],
            en: ['Trial of Socrates', 'Discovery of DNA', 'Wright Brothers first flight', 'Congress of Vienna', 'Yalta Conference', 'UN founding day', 'Mendel\'s experiment']
        }
    },
    dilemma: {
        id: 'dilemma',
        mandatoryField: {
            ru: { label: 'В чём дилемма?', placeholder: 'кого спасать первым? / как распределить ресурсы...' },
            en: { label: 'What is the dilemma?', placeholder: 'who to save first? / how to distribute resources...' }
        },
        suggestions: {
            ru: ['кого спасать первым?', 'как распределить ограниченные ресурсы?', 'проблема вагонетки', 'раскрыть правду или защитить друга?', 'личный интерес vs общее благо', 'экология vs экономика'],
            en: ['who to save first?', 'how to distribute limited resources?', 'trolley problem', 'reveal truth or protect a friend?', 'personal interest vs common good', 'ecology vs economy']
        }
    },
    timecapsule: {
        id: 'timecapsule',
        mandatoryField: {
            ru: { label: 'Какие объекты/артефакты?', placeholder: 'артефакты эпохи / музей будущего...' },
            en: { label: 'What objects/artifacts?', placeholder: 'artifacts of the era / museum of the future...' }
        },
        suggestions: {
            ru: ['музей эпохи Возрождения', 'капсула времени для 2100 года', 'выставка научных открытий', 'артефакты литературного произведения', 'музей изобретений XX века', 'галерея математических идей'],
            en: ['Renaissance museum', 'time capsule for year 2100', 'exhibition of scientific discoveries', 'artifacts from a literary work', 'museum of 20th century inventions', 'gallery of mathematical ideas']
        }
    },
    detective: {
        id: 'detective',
        mandatoryField: {
            ru: { label: 'Что нужно разгадать?', placeholder: 'ошибка в данных / пропавший артефакт...' },
            en: { label: 'What needs to be solved?', placeholder: 'error in data / missing artifact...' }
        },
        suggestions: {
            ru: ['ошибка в научных данных', 'пропавший исторический артефакт', 'загадка математической формулы', 'таинственное исчезновение книги', 'кто изменил результаты эксперимента?', 'разгадка шифра'],
            en: ['error in scientific data', 'missing historical artifact', 'mystery of a mathematical formula', 'mysterious disappearance of a book', 'who changed the experiment results?', 'decoding a cipher']
        }
    }
};

// Educational Goals
const EDUCATIONAL_GOALS = {
    vocabulary: { ru: 'Отработка лексики', en: 'Vocabulary Practice' },
    grammar: { ru: 'Отработка грамматики / структур', en: 'Grammar / Structures Practice' },
    communication: { ru: 'Коммуникативная практика (говорение)', en: 'Communication Practice (Speaking)' },
    analysis: { ru: 'Анализ и аргументация', en: 'Analysis and Argumentation' },
    application: { ru: 'Применение знаний в новой ситуации', en: 'Applying Knowledge in New Situations' },
    review: { ru: 'Обобщение / повторение темы', en: 'Review / Topic Summary' },
    critical: { ru: 'Развитие критического мышления', en: 'Critical Thinking Development' },
    softskills: { ru: 'Развитие soft skills', en: 'Soft Skills Development' }
};

// Work Formats
const WORK_FORMATS = {
    individual: { ru: 'индивидуально', en: 'individually' },
    pairs: { ru: 'в парах', en: 'in pairs' },
    groups: { ru: 'в группах', en: 'in groups' }
};

// Levels
const LEVELS = {
    A1: { ru: 'A1 (начальный)', en: 'A1 (beginner)' },
    A2: { ru: 'A2 (элементарный)', en: 'A2 (elementary)' },
    B1: { ru: 'B1 (средний)', en: 'B1 (intermediate)' },
    B2: { ru: 'B2 (выше среднего)', en: 'B2 (upper-intermediate)' },
    C1: { ru: 'C1 (продвинутый)', en: 'C1 (advanced)' },
    low: { ru: 'низкий', en: 'low' },
    medium: { ru: 'средний', en: 'medium' },
    high: { ru: 'высокий', en: 'high' }
};

// Prompt Templates
const PROMPT_TEMPLATES = {
    situational: {
        full: {
            ru: `Создай ситуационную ролевую игру для урока.

ПАРАМЕТРЫ УРОКА:
• Предмет: {subject}
• Тема: {topic}
• Образовательная цель: {goal}
• Уровень учащихся: {level}
• Количество учеников: {students}
• Формат работы: {format}
• Время подготовки учителя: {prepTime} минут
• Время проведения игры: {playTime} минут

ФОРМАТ ИГРЫ: Ситуационная ролевая игра
КОНТЕКСТ: {mandatoryField}
{extendedSettings}

ТРЕБОВАНИЯ К ИГРЕ:
1. Создай реалистичную ситуацию с понятными ролями для каждого участника
2. Опиши карточки ролей с задачами, которые соответствуют образовательной цели "{goal}"
3. Включи конфликт или проблему, которую нужно решить через диалог
4. Предусмотри материалы: карточки ролей, ключевые фразы, оценочный лист
5. Укажи, как распределить {students} учеников для формата "{format}"
6. Добавь критерии оценки и рефлексии

СТРУКТУРА ОТВЕТА:
1. Название и краткое описание игры
2. Цели и задачи
3. Подготовка (что нужно учителю)
4. Роли и их описания
5. Ход игры (пошагово)
6. Материалы (карточки, фразы)
7. Критерии оценки
8. Варианты усложнения/упрощения`,

            en: `Create a situational role-playing game for a lesson.

LESSON PARAMETERS:
• Subject: {subject}
• Topic: {topic}
• Educational Goal: {goal}
• Student Level: {level}
• Number of Students: {students}
• Work Format: {format}
• Teacher Preparation Time: {prepTime} minutes
• Game Duration: {playTime} minutes

GAME FORMAT: Situational Role Play
CONTEXT: {mandatoryField}
{extendedSettings}

GAME REQUIREMENTS:
1. Create a realistic situation with clear roles for each participant
2. Describe role cards with tasks matching the educational goal "{goal}"
3. Include a conflict or problem to solve through dialogue
4. Provide materials: role cards, key phrases, assessment sheet
5. Explain how to distribute {students} students for "{format}" format
6. Add assessment criteria and reflection

RESPONSE STRUCTURE:
1. Game name and brief description
2. Goals and objectives
3. Preparation (what the teacher needs)
4. Roles and descriptions
5. Game flow (step by step)
6. Materials (cards, phrases)
7. Assessment criteria
8. Variations for simplification/complexity`
        },
        chain: {
            ru: [
                { title: 'Идеи и концепция', prompt: `Предложи 3 варианта ситуационной ролевой игры для урока.

Предмет: {subject}
Тема: {topic}
Контекст: {mandatoryField}
Цель: {goal}

Для каждого варианта укажи:
- Название
- Краткое описание ситуации
- Какие роли будут
- В чём конфликт/задача` },
                { title: 'Роли участников', prompt: `Разработай детальные роли для ситуационной игры.

Игра: {mandatoryField}
Количество учеников: {students}
Формат: {format}

Для каждой роли опиши:
- Имя/должность персонажа
- Цель и мотивация
- Секретная информация (если есть)
- Ключевые фразы для использования
- Ограничения` },
                { title: 'Правила и ход игры', prompt: `Опиши подробные правила и ход игры.

Ситуация: {mandatoryField}
Время игры: {playTime} минут
Уровень: {level}

Включи:
- Этапы игры с таймингом
- Правила взаимодействия
- Что делать, если диалог зашёл в тупик
- Как завершить игру` },
                { title: 'Материалы и оценка', prompt: `Создай материалы для игры и критерии оценки.

Ситуация: {mandatoryField}
Цель урока: {goal}

Подготовь:
- Карточки ролей (готовые к печати)
- Список полезных фраз по уровню {level}
- Оценочный лист
- Вопросы для рефлексии` }
            ],
            en: [
                { title: 'Ideas and Concept', prompt: `Suggest 3 options for a situational role-playing game.

Subject: {subject}
Topic: {topic}
Context: {mandatoryField}
Goal: {goal}

For each option provide:
- Title
- Brief situation description
- What roles will be involved
- What is the conflict/task` },
                { title: 'Participant Roles', prompt: `Develop detailed roles for the situational game.

Game: {mandatoryField}
Number of students: {students}
Format: {format}

For each role describe:
- Character name/position
- Goal and motivation
- Secret information (if any)
- Key phrases to use
- Constraints` },
                { title: 'Rules and Game Flow', prompt: `Describe detailed rules and game flow.

Situation: {mandatoryField}
Game time: {playTime} minutes
Level: {level}

Include:
- Game stages with timing
- Interaction rules
- What to do if dialogue reaches a dead end
- How to end the game` },
                { title: 'Materials and Assessment', prompt: `Create game materials and assessment criteria.

Situation: {mandatoryField}
Lesson goal: {goal}

Prepare:
- Role cards (print-ready)
- Useful phrases list for {level} level
- Assessment sheet
- Reflection questions` }
            ]
        }
    },
    
    simulation: {
        full: {
            ru: `Создай симуляцию/имитационную модель для урока.

ПАРАМЕТРЫ УРОКА:
• Предмет: {subject}
• Тема: {topic}
• Образовательная цель: {goal}
• Уровень учащихся: {level}
• Количество учеников: {students}
• Формат работы: {format}
• Время подготовки учителя: {prepTime} минут
• Время проведения игры: {playTime} минут

ФОРМАТ ИГРЫ: Симуляция / имитационная модель
ЧТО МОДЕЛИРУЕМ: {mandatoryField}
{extendedSettings}

ТРЕБОВАНИЯ К СИМУЛЯЦИИ:
1. Создай реалистичную модель системы/процесса с понятными механиками
2. Определи роли участников и их функции в системе
3. Включи элементы принятия решений, влияющих на исход
4. Свяжи механики игры с образовательной целью "{goal}"
5. Предусмотри раунды/этапы развития симуляции
6. Добавь элемент непредсказуемости (карточки событий)

СТРУКТУРА ОТВЕТА:
1. Название и описание симуляции
2. Образовательные цели
3. Роли и функции участников
4. Механика игры (ресурсы, действия, последствия)
5. Этапы/раунды симуляции
6. Карточки событий
7. Правила взаимодействия
8. Критерии успеха и оценки
9. Дебрифинг и рефлексия`,

            en: `Create a simulation/model for a lesson.

LESSON PARAMETERS:
• Subject: {subject}
• Topic: {topic}
• Educational Goal: {goal}
• Student Level: {level}
• Number of Students: {students}
• Work Format: {format}
• Teacher Preparation Time: {prepTime} minutes
• Game Duration: {playTime} minutes

GAME FORMAT: Simulation / Modeling
WHAT WE'RE SIMULATING: {mandatoryField}
{extendedSettings}

SIMULATION REQUIREMENTS:
1. Create a realistic system/process model with clear mechanics
2. Define participant roles and their functions in the system
3. Include decision-making elements that affect outcomes
4. Connect game mechanics to the educational goal "{goal}"
5. Plan rounds/stages of simulation development
6. Add unpredictability element (event cards)

RESPONSE STRUCTURE:
1. Simulation name and description
2. Educational goals
3. Roles and participant functions
4. Game mechanics (resources, actions, consequences)
5. Simulation stages/rounds
6. Event cards
7. Interaction rules
8. Success and assessment criteria
9. Debriefing and reflection`
        },
        chain: {
            ru: [
                { title: 'Концепция симуляции', prompt: `Разработай концепцию симуляции для урока.

Предмет: {subject}
Тема: {topic}
Что моделируем: {mandatoryField}

Опиши:
- Какую систему/процесс имитируем
- Ключевые элементы модели
- Как это связано с темой урока
- Какие роли нужны` },
                { title: 'Механика и правила', prompt: `Создай механику симуляции.

Модель: {mandatoryField}
Участники: {students} человек ({format})
Время: {playTime} минут

Определи:
- Ресурсы и их функции
- Возможные действия игроков
- Последствия решений
- Условия победы/завершения` },
                { title: 'Материалы', prompt: `Подготовь материалы для симуляции.

Модель: {mandatoryField}
Уровень: {level}

Создай:
- Карточки ролей
- Карточки событий (минимум 10)
- Трекер ресурсов
- Инструкции для участников` },
                { title: 'Дебрифинг', prompt: `Разработай план дебрифинга после симуляции.

Модель: {mandatoryField}
Цель урока: {goal}

Включи:
- Вопросы для обсуждения
- Связь игрового опыта с реальностью
- Выводы по теме урока
- Задания для закрепления` }
            ],
            en: [
                { title: 'Simulation Concept', prompt: `Develop a simulation concept for the lesson.

Subject: {subject}
Topic: {topic}
What we're simulating: {mandatoryField}

Describe:
- What system/process we're imitating
- Key model elements
- How it relates to the lesson topic
- What roles are needed` },
                { title: 'Mechanics and Rules', prompt: `Create simulation mechanics.

Model: {mandatoryField}
Participants: {students} people ({format})
Time: {playTime} minutes

Define:
- Resources and their functions
- Possible player actions
- Decision consequences
- Win/completion conditions` },
                { title: 'Materials', prompt: `Prepare simulation materials.

Model: {mandatoryField}
Level: {level}

Create:
- Role cards
- Event cards (minimum 10)
- Resource tracker
- Participant instructions` },
                { title: 'Debriefing', prompt: `Develop a post-simulation debriefing plan.

Model: {mandatoryField}
Lesson goal: {goal}

Include:
- Discussion questions
- Connecting game experience to reality
- Topic conclusions
- Reinforcement tasks` }
            ]
        }
    },
    
    debates: {
        full: {
            ru: `Создай ролевые дебаты для урока.

ПАРАМЕТРЫ УРОКА:
• Предмет: {subject}
• Тема: {topic}
• Образовательная цель: {goal}
• Уровень учащихся: {level}
• Количество учеников: {students}
• Формат работы: {format}
• Время подготовки учителя: {prepTime} минут
• Время проведения игры: {playTime} минут

ФОРМАТ ИГРЫ: Ролевые дебаты
ВОПРОС ДЛЯ ОБСУЖДЕНИЯ: {mandatoryField}
{extendedSettings}

ТРЕБОВАНИЯ К ДЕБАТАМ:
1. Сформулируй чёткий тезис для обсуждения
2. Определи минимум 2 противоположные позиции
3. Создай роли (представители позиций + аналитики/судьи)
4. Подготовь аргументы для каждой стороны
5. Включи формат для образовательной цели "{goal}"
6. Предусмотри распределение {students} учеников

СТРУКТУРА ОТВЕТА:
1. Тема и тезис дебатов
2. Позиции сторон
3. Роли участников (спикеры, оппоненты, судьи, аналитики)
4. Формат дебатов (регламент, этапы)
5. Банк аргументов для каждой стороны
6. Правила выступлений
7. Критерии оценки
8. Вопросы для рефлексии`,

            en: `Create role-play debates for a lesson.

LESSON PARAMETERS:
• Subject: {subject}
• Topic: {topic}
• Educational Goal: {goal}
• Student Level: {level}
• Number of Students: {students}
• Work Format: {format}
• Teacher Preparation Time: {prepTime} minutes
• Game Duration: {playTime} minutes

GAME FORMAT: Role-Play Debates
DISCUSSION QUESTION: {mandatoryField}
{extendedSettings}

DEBATE REQUIREMENTS:
1. Formulate a clear thesis for discussion
2. Define at least 2 opposing positions
3. Create roles (position representatives + analysts/judges)
4. Prepare arguments for each side
5. Include format for educational goal "{goal}"
6. Plan distribution of {students} students

RESPONSE STRUCTURE:
1. Debate topic and thesis
2. Sides' positions
3. Participant roles (speakers, opponents, judges, analysts)
4. Debate format (regulations, stages)
5. Argument bank for each side
6. Speaking rules
7. Assessment criteria
8. Reflection questions`
        },
        chain: {
            ru: [
                { title: 'Тема и позиции', prompt: `Сформулируй тему и позиции для дебатов.

Предмет: {subject}
Тема урока: {topic}
Вопрос: {mandatoryField}

Определи:
- Чёткий тезис
- Позицию "за"
- Позицию "против"
- Возможную третью позицию (если уместно)` },
                { title: 'Роли и распределение', prompt: `Распредели роли для дебатов.

Вопрос: {mandatoryField}
Участники: {students} человек

Опиши роли:
- Спикеры (сколько с каждой стороны)
- Судьи/жюри
- Аналитики
- Таймкипер
- Как вовлечь всех` },
                { title: 'Аргументы', prompt: `Подготовь банк аргументов для обеих сторон.

Тезис: {mandatoryField}
Уровень: {level}

Для каждой стороны дай:
- 5-7 сильных аргументов
- Примеры и факты
- Возможные контраргументы
- Ключевые фразы для аргументации` },
                { title: 'Регламент и оценка', prompt: `Создай регламент дебатов и критерии оценки.

Время: {playTime} минут
Цель: {goal}

Включи:
- Этапы дебатов с таймингом
- Правила выступлений
- Критерии оценки выступлений
- Оценочный лист для судей` }
            ],
            en: [
                { title: 'Topic and Positions', prompt: `Formulate the topic and positions for debates.

Subject: {subject}
Lesson topic: {topic}
Question: {mandatoryField}

Define:
- Clear thesis
- "For" position
- "Against" position
- Possible third position (if appropriate)` },
                { title: 'Roles and Distribution', prompt: `Distribute roles for debates.

Question: {mandatoryField}
Participants: {students} people

Describe roles:
- Speakers (how many per side)
- Judges/jury
- Analysts
- Timekeeper
- How to involve everyone` },
                { title: 'Arguments', prompt: `Prepare an argument bank for both sides.

Thesis: {mandatoryField}
Level: {level}

For each side provide:
- 5-7 strong arguments
- Examples and facts
- Possible counterarguments
- Key phrases for argumentation` },
                { title: 'Regulations and Assessment', prompt: `Create debate regulations and assessment criteria.

Time: {playTime} minutes
Goal: {goal}

Include:
- Debate stages with timing
- Speaking rules
- Speaking assessment criteria
- Judge's assessment sheet` }
            ]
        }
    },
    
    reconstruction: {
        full: {
            ru: `Создай историческую/научную реконструкцию для урока.

ПАРАМЕТРЫ УРОКА:
• Предмет: {subject}
• Тема: {topic}
• Образовательная цель: {goal}
• Уровень учащихся: {level}
• Количество учеников: {students}
• Формат работы: {format}
• Время подготовки учителя: {prepTime} минут
• Время проведения игры: {playTime} минут

ФОРМАТ ИГРЫ: Историческая/научная реконструкция
СОБЫТИЕ: {mandatoryField}
{extendedSettings}

ТРЕБОВАНИЯ К РЕКОНСТРУКЦИИ:
1. Изучи исторический/научный контекст события
2. Определи ключевых участников и их мотивации
3. Создай достоверные роли с исторической/научной базой
4. Включи реальные документы, факты, цитаты
5. Свяжи реконструкцию с образовательной целью "{goal}"
6. Предусмотри возможные отклонения от истории

СТРУКТУРА ОТВЕТА:
1. Историческая справка о событии
2. Участники и их роли
3. Контекст и обстоятельства
4. Сценарий реконструкции
5. Реплики/документы для ролей
6. Ход события (этапы)
7. Вопросы для анализа после
8. Связь с современностью`,

            en: `Create a historical/scientific reconstruction for a lesson.

LESSON PARAMETERS:
• Subject: {subject}
• Topic: {topic}
• Educational Goal: {goal}
• Student Level: {level}
• Number of Students: {students}
• Work Format: {format}
• Teacher Preparation Time: {prepTime} minutes
• Game Duration: {playTime} minutes

GAME FORMAT: Historical/Scientific Reconstruction
EVENT: {mandatoryField}
{extendedSettings}

RECONSTRUCTION REQUIREMENTS:
1. Study the historical/scientific context of the event
2. Identify key participants and their motivations
3. Create authentic roles with historical/scientific basis
4. Include real documents, facts, quotes
5. Connect the reconstruction to educational goal "{goal}"
6. Plan for possible deviations from history

RESPONSE STRUCTURE:
1. Historical background of the event
2. Participants and their roles
3. Context and circumstances
4. Reconstruction scenario
5. Lines/documents for roles
6. Event flow (stages)
7. Post-analysis questions
8. Connection to modern times`
        },
        chain: {
            ru: [
                { title: 'Историческая справка', prompt: `Подготовь историческую справку о событии.

Событие: {mandatoryField}
Предмет: {subject}

Опиши:
- Когда и где произошло
- Предыстория и причины
- Ключевые участники
- Значение события
- Последствия` },
                { title: 'Роли участников', prompt: `Создай роли для реконструкции.

Событие: {mandatoryField}
Количество участников: {students}

Для каждой роли:
- Имя и биография
- Позиция и мотивация
- Ключевые цитаты (реальные)
- Отношения с другими участниками` },
                { title: 'Сценарий', prompt: `Напиши сценарий реконструкции.

Событие: {mandatoryField}
Время: {playTime} минут

Включи:
- Вводную часть (контекст)
- Ключевые моменты/сцены
- Диалоги участников
- Кульминацию
- Финал` },
                { title: 'Анализ и рефлексия', prompt: `Подготовь материалы для анализа после реконструкции.

Событие: {mandatoryField}
Цель урока: {goal}

Создай:
- Вопросы для обсуждения
- Что если бы... (альтернативные сценарии)
- Связь с современностью
- Задания для закрепления` }
            ],
            en: [
                { title: 'Historical Background', prompt: `Prepare historical background about the event.

Event: {mandatoryField}
Subject: {subject}

Describe:
- When and where it happened
- Background and causes
- Key participants
- Significance of the event
- Consequences` },
                { title: 'Participant Roles', prompt: `Create roles for the reconstruction.

Event: {mandatoryField}
Number of participants: {students}

For each role:
- Name and biography
- Position and motivation
- Key quotes (real)
- Relationships with other participants` },
                { title: 'Scenario', prompt: `Write the reconstruction scenario.

Event: {mandatoryField}
Time: {playTime} minutes

Include:
- Introduction (context)
- Key moments/scenes
- Participant dialogues
- Climax
- Finale` },
                { title: 'Analysis and Reflection', prompt: `Prepare materials for post-reconstruction analysis.

Event: {mandatoryField}
Lesson goal: {goal}

Create:
- Discussion questions
- What if... (alternative scenarios)
- Connection to modern times
- Reinforcement tasks` }
            ]
        }
    },
    
    dilemma: {
        full: {
            ru: `Создай игру на социальную дилемму для урока.

ПАРАМЕТРЫ УРОКА:
• Предмет: {subject}
• Тема: {topic}
• Образовательная цель: {goal}
• Уровень учащихся: {level}
• Количество учеников: {students}
• Формат работы: {format}
• Время подготовки учителя: {prepTime} минут
• Время проведения игры: {playTime} минут

ФОРМАТ ИГРЫ: Социальная дилемма
ДИЛЕММА: {mandatoryField}
{extendedSettings}

ТРЕБОВАНИЯ К ИГРЕ:
1. Сформулируй дилемму без очевидного правильного ответа
2. Создай роли с разными интересами и ценностями
3. Включи моральные, этические, практические аспекты
4. Свяжи с образовательной целью "{goal}"
5. Предусмотри процесс принятия группового решения
6. Добавь элемент рефлексии

СТРУКТУРА ОТВЕТА:
1. Описание ситуации и дилеммы
2. Роли участников с их интересами
3. Факторы для принятия решения
4. Процедура обсуждения
5. Варианты решений и их последствия
6. Критерии оценки аргументации
7. Вопросы для рефлексии
8. Связь с реальными проблемами`,

            en: `Create a social dilemma game for a lesson.

LESSON PARAMETERS:
• Subject: {subject}
• Topic: {topic}
• Educational Goal: {goal}
• Student Level: {level}
• Number of Students: {students}
• Work Format: {format}
• Teacher Preparation Time: {prepTime} minutes
• Game Duration: {playTime} minutes

GAME FORMAT: Social Dilemma
DILEMMA: {mandatoryField}
{extendedSettings}

GAME REQUIREMENTS:
1. Formulate a dilemma without an obvious right answer
2. Create roles with different interests and values
3. Include moral, ethical, practical aspects
4. Connect to educational goal "{goal}"
5. Plan group decision-making process
6. Add reflection element

RESPONSE STRUCTURE:
1. Situation and dilemma description
2. Participant roles with their interests
3. Decision-making factors
4. Discussion procedure
5. Solution options and their consequences
6. Argumentation assessment criteria
7. Reflection questions
8. Connection to real problems`
        },
        chain: {
            ru: [
                { title: 'Постановка дилеммы', prompt: `Сформулируй дилемму для обсуждения.

Тема: {topic}
Дилемма: {mandatoryField}

Опиши:
- Ситуацию подробно
- Почему это дилемма (нет простого ответа)
- Какие ценности сталкиваются
- Контекст принятия решения` },
                { title: 'Роли и интересы', prompt: `Создай роли с разными позициями.

Дилемма: {mandatoryField}
Участники: {students} человек

Для каждой роли:
- Кто этот человек
- Какой у него интерес
- Какие ценности важны
- Что он может потерять/приобрести` },
                { title: 'Аргументы и факторы', prompt: `Подготовь факторы для принятия решения.

Дилемма: {mandatoryField}
Уровень: {level}

Включи:
- Этические аргументы
- Практические соображения
- Возможные последствия каждого решения
- Исторические прецеденты (если есть)` },
                { title: 'Процедура и рефлексия', prompt: `Опиши процедуру обсуждения и рефлексии.

Дилемма: {mandatoryField}
Время: {playTime} минут
Цель: {goal}

Создай:
- Этапы обсуждения
- Как прийти к решению
- Вопросы для рефлексии
- Связь с темой урока` }
            ],
            en: [
                { title: 'Setting the Dilemma', prompt: `Formulate the dilemma for discussion.

Topic: {topic}
Dilemma: {mandatoryField}

Describe:
- The situation in detail
- Why it's a dilemma (no simple answer)
- What values conflict
- Decision-making context` },
                { title: 'Roles and Interests', prompt: `Create roles with different positions.

Dilemma: {mandatoryField}
Participants: {students} people

For each role:
- Who is this person
- What is their interest
- What values are important
- What can they lose/gain` },
                { title: 'Arguments and Factors', prompt: `Prepare decision-making factors.

Dilemma: {mandatoryField}
Level: {level}

Include:
- Ethical arguments
- Practical considerations
- Possible consequences of each decision
- Historical precedents (if any)` },
                { title: 'Procedure and Reflection', prompt: `Describe discussion and reflection procedure.

Dilemma: {mandatoryField}
Time: {playTime} minutes
Goal: {goal}

Create:
- Discussion stages
- How to reach a decision
- Reflection questions
- Connection to lesson topic` }
            ]
        }
    },
    
    timecapsule: {
        full: {
            ru: `Создай игру "Капсула времени / Музей / Артефакты" для урока.

ПАРАМЕТРЫ УРОКА:
• Предмет: {subject}
• Тема: {topic}
• Образовательная цель: {goal}
• Уровень учащихся: {level}
• Количество учеников: {students}
• Формат работы: {format}
• Время подготовки учителя: {prepTime} минут
• Время проведения игры: {playTime} минут

ФОРМАТ ИГРЫ: Капсула времени / Музей / Артефакты
ОБЪЕКТЫ: {mandatoryField}
{extendedSettings}

ТРЕБОВАНИЯ К ИГРЕ:
1. Определи концепцию (музей, капсула, выставка)
2. Создай роли (кураторы, эксперты, посетители)
3. Разработай задания по созданию/презентации объектов
4. Свяжи с образовательной целью "{goal}"
5. Включи исследовательский компонент
6. Предусмотри презентацию и обсуждение

СТРУКТУРА ОТВЕТА:
1. Концепция и название экспозиции
2. Роли участников
3. Критерии отбора объектов
4. Задание для создания артефакта
5. Шаблон описания экспоната
6. Формат презентации
7. Критерии оценки
8. Вопросы для обсуждения`,

            en: `Create a "Time Capsule / Museum / Artifacts" game for a lesson.

LESSON PARAMETERS:
• Subject: {subject}
• Topic: {topic}
• Educational Goal: {goal}
• Student Level: {level}
• Number of Students: {students}
• Work Format: {format}
• Teacher Preparation Time: {prepTime} minutes
• Game Duration: {playTime} minutes

GAME FORMAT: Time Capsule / Museum / Artifacts
OBJECTS: {mandatoryField}
{extendedSettings}

GAME REQUIREMENTS:
1. Define the concept (museum, capsule, exhibition)
2. Create roles (curators, experts, visitors)
3. Develop tasks for creating/presenting objects
4. Connect to educational goal "{goal}"
5. Include research component
6. Plan presentation and discussion

RESPONSE STRUCTURE:
1. Exhibition concept and name
2. Participant roles
3. Object selection criteria
4. Artifact creation task
5. Exhibit description template
6. Presentation format
7. Assessment criteria
8. Discussion questions`
        },
        chain: {
            ru: [
                { title: 'Концепция выставки', prompt: `Разработай концепцию выставки/капсулы времени.

Тема: {topic}
Объекты: {mandatoryField}

Определи:
- Формат (музей/капсула/выставка)
- Название экспозиции
- Какие объекты включить
- Целевая аудитория выставки` },
                { title: 'Роли и задания', prompt: `Создай роли и задания для участников.

Концепция: {mandatoryField}
Участники: {students} человек ({format})

Опиши:
- Роли (куратор, эксперт, художник, экскурсовод)
- Задания для каждой роли
- Как распределить объекты между группами` },
                { title: 'Шаблоны экспонатов', prompt: `Подготовь шаблоны для создания экспонатов.

Тема: {mandatoryField}
Уровень: {level}

Создай:
- Шаблон карточки экспоната
- Критерии хорошего описания
- Примеры описаний
- Варианты оформления` },
                { title: 'Презентация и оценка', prompt: `Разработай формат презентации и оценки.

Концепция: {mandatoryField}
Время: {playTime} минут
Цель: {goal}

Включи:
- Формат "экскурсии"
- Вопросы от "посетителей"
- Критерии оценки
- Рефлексия и выводы` }
            ],
            en: [
                { title: 'Exhibition Concept', prompt: `Develop the exhibition/time capsule concept.

Topic: {topic}
Objects: {mandatoryField}

Define:
- Format (museum/capsule/exhibition)
- Exhibition name
- What objects to include
- Exhibition target audience` },
                { title: 'Roles and Tasks', prompt: `Create roles and tasks for participants.

Concept: {mandatoryField}
Participants: {students} people ({format})

Describe:
- Roles (curator, expert, artist, tour guide)
- Tasks for each role
- How to distribute objects among groups` },
                { title: 'Exhibit Templates', prompt: `Prepare templates for creating exhibits.

Topic: {mandatoryField}
Level: {level}

Create:
- Exhibit card template
- Good description criteria
- Description examples
- Design options` },
                { title: 'Presentation and Assessment', prompt: `Develop presentation and assessment format.

Concept: {mandatoryField}
Time: {playTime} minutes
Goal: {goal}

Include:
- "Tour" format
- Questions from "visitors"
- Assessment criteria
- Reflection and conclusions` }
            ]
        }
    },
    
    detective: {
        full: {
            ru: `Создай детективную игру для урока.

ПАРАМЕТРЫ УРОКА:
• Предмет: {subject}
• Тема: {topic}
• Образовательная цель: {goal}
• Уровень учащихся: {level}
• Количество учеников: {students}
• Формат работы: {format}
• Время подготовки учителя: {prepTime} минут
• Время проведения игры: {playTime} минут

ФОРМАТ ИГРЫ: Детективная игра
ЗАГАДКА: {mandatoryField}
{extendedSettings}

ТРЕБОВАНИЯ К ИГРЕ:
1. Создай интригующую загадку, связанную с темой урока
2. Разработай систему улик и подсказок
3. Включи необходимость применения знаний по теме
4. Свяжи с образовательной целью "{goal}"
5. Предусмотри разные пути к разгадке
6. Добавь ложные следы для сложности

СТРУКТУРА ОТВЕТА:
1. Завязка (что произошло)
2. Роли участников (детективы, свидетели, эксперты)
3. Система улик (что нужно найти)
4. Подсказки и их расположение
5. Ложные следы
6. Правильное решение и объяснение
7. Ход расследования (этапы)
8. Как победить (критерии)`,

            en: `Create a detective game for a lesson.

LESSON PARAMETERS:
• Subject: {subject}
• Topic: {topic}
• Educational Goal: {goal}
• Student Level: {level}
• Number of Students: {students}
• Work Format: {format}
• Teacher Preparation Time: {prepTime} minutes
• Game Duration: {playTime} minutes

GAME FORMAT: Detective Game
MYSTERY: {mandatoryField}
{extendedSettings}

GAME REQUIREMENTS:
1. Create an intriguing mystery related to the lesson topic
2. Develop a system of clues and hints
3. Include the need to apply topic knowledge
4. Connect to educational goal "{goal}"
5. Provide different paths to the solution
6. Add red herrings for complexity

RESPONSE STRUCTURE:
1. Setup (what happened)
2. Participant roles (detectives, witnesses, experts)
3. Clue system (what needs to be found)
4. Hints and their locations
5. Red herrings
6. Correct solution and explanation
7. Investigation flow (stages)
8. How to win (criteria)`
        },
        chain: {
            ru: [
                { title: 'Завязка и загадка', prompt: `Создай завязку детективной истории.

Тема урока: {topic}
Загадка: {mandatoryField}

Опиши:
- Что произошло
- Почему это важно
- Какие знания нужны для разгадки
- Начальная информация для игроков` },
                { title: 'Улики и подсказки', prompt: `Разработай систему улик.

Загадка: {mandatoryField}
Количество групп: примерно {students} человек

Создай:
- 5-7 ключевых улик
- Где их найти
- Как они связаны
- 2-3 ложных следа` },
                { title: 'Роли и ход игры', prompt: `Определи роли и ход расследования.

Загадка: {mandatoryField}
Время: {playTime} минут
Формат: {format}

Включи:
- Роли (детективы, свидетели, эксперты)
- Этапы расследования
- Как проверять версии
- Финальное раскрытие` },
                { title: 'Материалы', prompt: `Подготовь материалы для игры.

Загадка: {mandatoryField}
Уровень: {level}

Создай:
- Карточки улик (текст)
- Карточки свидетелей
- Лист расследования для команд
- Правильный ответ с объяснением` }
            ],
            en: [
                { title: 'Setup and Mystery', prompt: `Create the detective story setup.

Lesson topic: {topic}
Mystery: {mandatoryField}

Describe:
- What happened
- Why it's important
- What knowledge is needed to solve it
- Initial information for players` },
                { title: 'Clues and Hints', prompt: `Develop the clue system.

Mystery: {mandatoryField}
Number of groups: approximately {students} people

Create:
- 5-7 key clues
- Where to find them
- How they connect
- 2-3 red herrings` },
                { title: 'Roles and Game Flow', prompt: `Define roles and investigation flow.

Mystery: {mandatoryField}
Time: {playTime} minutes
Format: {format}

Include:
- Roles (detectives, witnesses, experts)
- Investigation stages
- How to test theories
- Final reveal` },
                { title: 'Materials', prompt: `Prepare game materials.

Mystery: {mandatoryField}
Level: {level}

Create:
- Clue cards (text)
- Witness cards
- Investigation sheet for teams
- Correct answer with explanation` }
            ]
        }
    }
};

// Localization Strings
const i18n = {
    ru: {
        // Landing
        'landing.title': 'Создай ролевую игру для урока за 1 минуту',
        'landing.subtitle': 'GENO-GAME генерирует готовые промпты для ИИ, который создаёт образовательные игры под ваши параметры',
        'landing.feature1': 'Быстро',
        'landing.feature2': 'Точно',
        'landing.feature3': 'Гибко',
        'landing.cta': 'Создать игру',
        'landing.hint': 'Не требует регистрации • Работает офлайн',
        
        // Common
        'common.back': 'Назад',
        'common.next': 'Далее',
        'common.select': 'Выбрать',
        'common.examples': 'Примеры:',
        
        // Step 1
        'step1.counter': 'Шаг 1 из 4',
        'step1.title': 'Параметры урока',
        'step1.description': 'Расскажите о вашем уроке — это поможет создать идеальную игру',
        'step1.sectionA': 'Основная информация',
        'step1.sectionB': 'Настройки урока',
        'step1.subject': 'Предмет',
        'step1.subjectPlaceholder': 'Английский язык, Математика, История...',
        'step1.topic': 'Тема урока',
        'step1.topicPlaceholder': 'Present Perfect, Квадратные уравнения...',
        'step1.goal': 'Образовательная цель',
        'step1.goalPlaceholder': 'Выберите цель урока',
        'step1.level': 'Уровень учащихся',
        'step1.levelLanguage': 'Языки (A1-C1)',
        'step1.levelGeneral': 'Другие предметы',
        'step1.levelLow': 'Низкий',
        'step1.levelMedium': 'Средний',
        'step1.levelHigh': 'Высокий',
        'step1.students': 'Количество учеников',
        'step1.format': 'Формат работы',
        'step1.formatIndividual': 'Индивидуально',
        'step1.formatPairs': 'Пары',
        'step1.formatGroups': 'Группы',
        'step1.prepTime': 'Время подготовки учителя',
        'step1.playTime': 'Время проведения игры',
        'step1.min': 'мин',
        
        // Goals
        'goals.vocabulary': 'Отработка лексики',
        'goals.grammar': 'Отработка грамматики / структур',
        'goals.communication': 'Коммуникативная практика (говорение)',
        'goals.analysis': 'Анализ и аргументация',
        'goals.application': 'Применение знаний в новой ситуации',
        'goals.review': 'Обобщение / повторение темы',
        'goals.critical': 'Развитие критического мышления',
        'goals.softskills': 'Развитие soft skills',
        
        // Goal hints
        'goalHints.vocabulary': 'Изучение и закрепление новых слов и выражений',
        'goalHints.grammar': 'Практика грамматических конструкций в контексте',
        'goalHints.communication': 'Развитие навыков устной речи и общения',
        'goalHints.analysis': 'Работа с аргументами, доказательствами, выводами',
        'goalHints.application': 'Перенос знаний на практические задачи',
        'goalHints.review': 'Систематизация и закрепление пройденного',
        'goalHints.critical': 'Оценка информации, поиск альтернатив',
        'goalHints.softskills': 'Командная работа, переговоры, лидерство',
        
        // Step 2
        'step2.counter': 'Шаг 2 из 4',
        'step2.title': 'Выберите формат игры',
        'step2.description': 'Каждый формат подходит для разных образовательных целей',
        
        // Game types
        'gameTypes.situational.name': 'Ситуационная ролевая игра',
        'gameTypes.situational.tag': 'Классика',
        'gameTypes.situational.desc': 'Разыгрывание реальных жизненных ситуаций с распределением ролей',
        'gameTypes.situational.examples': 'В аэропорту, На собеседовании, У врача',
        
        'gameTypes.simulation.name': 'Симуляция / имитационная модель',
        'gameTypes.simulation.tag': 'Погружение',
        'gameTypes.simulation.desc': 'Моделирование сложных систем и процессов в игровой форме',
        'gameTypes.simulation.examples': 'Миссия на Марс, Управление городом, Экосистема',
        
        'gameTypes.debates.name': 'Ролевые дебаты',
        'gameTypes.debates.tag': 'Аргументы',
        'gameTypes.debates.desc': 'Структурированная дискуссия с защитой противоположных позиций',
        'gameTypes.debates.examples': 'Нужны ли роботы?, Город vs деревня, ИИ в образовании',
        
        'gameTypes.reconstruction.name': 'Историческая / научная реконструкция',
        'gameTypes.reconstruction.tag': 'История',
        'gameTypes.reconstruction.desc': 'Воссоздание исторических событий или научных открытий',
        'gameTypes.reconstruction.examples': 'Суд над Сократом, Открытие ДНК, Венский конгресс',
        
        'gameTypes.dilemma.name': 'Социальная дилемма',
        'gameTypes.dilemma.tag': 'Этика',
        'gameTypes.dilemma.desc': 'Решение этических задач без однозначного правильного ответа',
        'gameTypes.dilemma.examples': 'Кого спасать первым?, Проблема вагонетки, Распределение ресурсов',
        
        'gameTypes.timecapsule.name': 'Капсула времени / музей / артефакты',
        'gameTypes.timecapsule.tag': 'Артефакты',
        'gameTypes.timecapsule.desc': 'Создание и презентация объектов, связанных с темой урока',
        'gameTypes.timecapsule.examples': 'Музей эпохи, Капсула для потомков, Выставка идей',
        
        'gameTypes.detective.name': 'Детективная игра',
        'gameTypes.detective.tag': 'Расследование',
        'gameTypes.detective.desc': 'Поиск улик и разгадывание тайн с применением знаний по теме',
        'gameTypes.detective.examples': 'Ошибка в данных, Пропавший артефакт, Загадка формулы',
        
        // Step 3
        'step3.counter': 'Шаг 3 из 4',
        'step3.title': 'Настройка игры',
        'step3.descriptionPrefix': 'Выбран формат:',
        'step3.suggest': 'Предложить варианты',
        'step3.recommendations': 'Рекомендации под ваш класс',
        'step3.extendedSettings': 'Расширенные настройки',
        'step3.optional': '(необязательно)',
        'step3.roles': 'Роли участников',
        'step3.rolesPlaceholder': 'турист, администратор, гид...',
        'step3.conflict': 'Конфликт / проблема',
        'step3.conflictPlaceholder': 'потерян багаж, сорвалась бронь...',
        'step3.constraints': 'Ограничения',
        'step3.constraintsPlaceholder': 'ограниченное время, бюджет...',
        'step3.resources': 'Ресурсы',
        'step3.resourcesPlaceholder': 'карточки с информацией, карта...',
        'step3.resultFormat': 'Формат результата',
        'step3.resultFormatPlaceholder': 'презентация решения, отчёт группы...',
        'step3.generate': 'Сформировать промпт',
        
        // Game fields
        'gameFields.situational.label': 'Контекст игры',
        'gameFields.situational.placeholder': 'в аэропорту / у врача / на собеседовании...',
        'gameFields.simulation.label': 'Что моделируем?',
        'gameFields.simulation.placeholder': 'миссия на Марс / управление городом / экосистема...',
        'gameFields.debates.label': 'Какой вопрос обсуждают?',
        'gameFields.debates.placeholder': 'нужны ли роботы? / город vs деревня...',
        'gameFields.reconstruction.label': 'Какое событие разыгрываем?',
        'gameFields.reconstruction.placeholder': 'Суд над Сократом / Открытие ДНК...',
        'gameFields.dilemma.label': 'В чём дилемма?',
        'gameFields.dilemma.placeholder': 'кого спасать первым? / как распределить ресурсы...',
        'gameFields.timecapsule.label': 'Какие объекты/артефакты?',
        'gameFields.timecapsule.placeholder': 'артефакты эпохи / музей будущего...',
        'gameFields.detective.label': 'Что нужно разгадать?',
        'gameFields.detective.placeholder': 'ошибка в данных / пропавший артефакт...',
        
        // Step 4
        'step4.counter': 'Шаг 4 из 4',
        'step4.title': 'Ваш промпт готов!',
        'step4.description': 'Скопируйте промпт и вставьте в ChatGPT, Claude или другую нейросеть',
        'step4.summary': 'Учтено:',
        'step4.fullPrompt': 'Большой промпт',
        'step4.chainPrompt': 'Цепочка промптов',
        'step4.fullPromptLabel': 'Основной промпт — создаёт игру сразу',
        'step4.chainPromptLabel': 'Пошаговая цепочка — для детальной проработки',
        'step4.copy': 'Скопировать',
        'step4.copyAll': 'Скопировать всё',
        'step4.newGame': 'Создать новую игру',
        
        // Toast
        'toast.copied': 'Скопировано!',
        
        // Recommendations
        'recommendations.groups': '{count} учеников → {groups} групп по {perGroup} человек',
        'recommendations.pairs': '{count} учеников → {pairs} пар',
        'recommendations.debates': 'В дебатах: {speakers} спикеров + {analysts} аналитиков',
        'recommendations.individual': 'Индивидуальная работа: каждый получает свою роль'
    },
    
    en: {
        // Landing
        'landing.title': 'Create a role-playing game for your lesson in 1 minute',
        'landing.subtitle': 'GENO-GAME generates ready-made prompts for AI that creates educational games based on your parameters',
        'landing.feature1': 'Fast',
        'landing.feature2': 'Precise',
        'landing.feature3': 'Flexible',
        'landing.cta': 'Create Game',
        'landing.hint': 'No registration required • Works offline',
        
        // Common
        'common.back': 'Back',
        'common.next': 'Next',
        'common.select': 'Select',
        'common.examples': 'Examples:',
        
        // Step 1
        'step1.counter': 'Step 1 of 4',
        'step1.title': 'Lesson Parameters',
        'step1.description': 'Tell us about your lesson — this will help create the perfect game',
        'step1.sectionA': 'Basic Information',
        'step1.sectionB': 'Lesson Settings',
        'step1.subject': 'Subject',
        'step1.subjectPlaceholder': 'English, Mathematics, History...',
        'step1.topic': 'Lesson Topic',
        'step1.topicPlaceholder': 'Present Perfect, Quadratic equations...',
        'step1.goal': 'Educational Goal',
        'step1.goalPlaceholder': 'Select lesson goal',
        'step1.level': 'Student Level',
        'step1.levelLanguage': 'Languages (A1-C1)',
        'step1.levelGeneral': 'Other Subjects',
        'step1.levelLow': 'Low',
        'step1.levelMedium': 'Medium',
        'step1.levelHigh': 'High',
        'step1.students': 'Number of Students',
        'step1.format': 'Work Format',
        'step1.formatIndividual': 'Individual',
        'step1.formatPairs': 'Pairs',
        'step1.formatGroups': 'Groups',
        'step1.prepTime': 'Teacher Preparation Time',
        'step1.playTime': 'Game Duration',
        'step1.min': 'min',
        
        // Goals
        'goals.vocabulary': 'Vocabulary Practice',
        'goals.grammar': 'Grammar / Structures Practice',
        'goals.communication': 'Communication Practice (Speaking)',
        'goals.analysis': 'Analysis and Argumentation',
        'goals.application': 'Applying Knowledge in New Situations',
        'goals.review': 'Review / Topic Summary',
        'goals.critical': 'Critical Thinking Development',
        'goals.softskills': 'Soft Skills Development',
        
        // Goal hints
        'goalHints.vocabulary': 'Learning and reinforcing new words and expressions',
        'goalHints.grammar': 'Practicing grammatical structures in context',
        'goalHints.communication': 'Developing speaking and communication skills',
        'goalHints.analysis': 'Working with arguments, evidence, conclusions',
        'goalHints.application': 'Transferring knowledge to practical tasks',
        'goalHints.review': 'Systematizing and reinforcing learned material',
        'goalHints.critical': 'Evaluating information, seeking alternatives',
        'goalHints.softskills': 'Teamwork, negotiations, leadership',
        
        // Step 2
        'step2.counter': 'Step 2 of 4',
        'step2.title': 'Choose Game Format',
        'step2.description': 'Each format suits different educational goals',
        
        // Game types
        'gameTypes.situational.name': 'Situational Role Play',
        'gameTypes.situational.tag': 'Classic',
        'gameTypes.situational.desc': 'Acting out real-life situations with role distribution',
        'gameTypes.situational.examples': 'At the airport, Job interview, At the doctor',
        
        'gameTypes.simulation.name': 'Simulation / Model',
        'gameTypes.simulation.tag': 'Immersion',
        'gameTypes.simulation.desc': 'Modeling complex systems and processes in game form',
        'gameTypes.simulation.examples': 'Mars mission, City management, Ecosystem',
        
        'gameTypes.debates.name': 'Role-Play Debates',
        'gameTypes.debates.tag': 'Arguments',
        'gameTypes.debates.desc': 'Structured discussion defending opposing positions',
        'gameTypes.debates.examples': 'Do we need robots?, City vs countryside, AI in education',
        
        'gameTypes.reconstruction.name': 'Historical / Scientific Reconstruction',
        'gameTypes.reconstruction.tag': 'History',
        'gameTypes.reconstruction.desc': 'Recreating historical events or scientific discoveries',
        'gameTypes.reconstruction.examples': 'Trial of Socrates, Discovery of DNA, Congress of Vienna',
        
        'gameTypes.dilemma.name': 'Social Dilemma',
        'gameTypes.dilemma.tag': 'Ethics',
        'gameTypes.dilemma.desc': 'Solving ethical problems without a clear right answer',
        'gameTypes.dilemma.examples': 'Who to save first?, Trolley problem, Resource distribution',
        
        'gameTypes.timecapsule.name': 'Time Capsule / Museum / Artifacts',
        'gameTypes.timecapsule.tag': 'Artifacts',
        'gameTypes.timecapsule.desc': 'Creating and presenting objects related to the lesson topic',
        'gameTypes.timecapsule.examples': 'Era museum, Capsule for descendants, Ideas exhibition',
        
        'gameTypes.detective.name': 'Detective Game',
        'gameTypes.detective.tag': 'Investigation',
        'gameTypes.detective.desc': 'Finding clues and solving mysteries using topic knowledge',
        'gameTypes.detective.examples': 'Error in data, Missing artifact, Formula mystery',
        
        // Step 3
        'step3.counter': 'Step 3 of 4',
        'step3.title': 'Game Settings',
        'step3.descriptionPrefix': 'Selected format:',
        'step3.suggest': 'Suggest options',
        'step3.recommendations': 'Recommendations for your class',
        'step3.extendedSettings': 'Advanced Settings',
        'step3.optional': '(optional)',
        'step3.roles': 'Participant Roles',
        'step3.rolesPlaceholder': 'tourist, administrator, guide...',
        'step3.conflict': 'Conflict / Problem',
        'step3.conflictPlaceholder': 'lost luggage, cancelled booking...',
        'step3.constraints': 'Constraints',
        'step3.constraintsPlaceholder': 'limited time, budget...',
        'step3.resources': 'Resources',
        'step3.resourcesPlaceholder': 'information cards, map...',
        'step3.resultFormat': 'Result Format',
        'step3.resultFormatPlaceholder': 'solution presentation, group report...',
        'step3.generate': 'Generate Prompt',
        
        // Game fields
        'gameFields.situational.label': 'Game Context',
        'gameFields.situational.placeholder': 'at the airport / at the doctor / job interview...',
        'gameFields.simulation.label': 'What are we simulating?',
        'gameFields.simulation.placeholder': 'Mars mission / city management / ecosystem...',
        'gameFields.debates.label': 'What question is being debated?',
        'gameFields.debates.placeholder': 'do we need robots? / city vs countryside...',
        'gameFields.reconstruction.label': 'What event are we recreating?',
        'gameFields.reconstruction.placeholder': 'Trial of Socrates / Discovery of DNA...',
        'gameFields.dilemma.label': 'What is the dilemma?',
        'gameFields.dilemma.placeholder': 'who to save first? / how to distribute resources...',
        'gameFields.timecapsule.label': 'What objects/artifacts?',
        'gameFields.timecapsule.placeholder': 'artifacts of the era / museum of the future...',
        'gameFields.detective.label': 'What needs to be solved?',
        'gameFields.detective.placeholder': 'error in data / missing artifact...',
        
        // Step 4
        'step4.counter': 'Step 4 of 4',
        'step4.title': 'Your Prompt is Ready!',
        'step4.description': 'Copy the prompt and paste it into ChatGPT, Claude, or another AI',
        'step4.summary': 'Included:',
        'step4.fullPrompt': 'Full Prompt',
        'step4.chainPrompt': 'Prompt Chain',
        'step4.fullPromptLabel': 'Main prompt — creates the game immediately',
        'step4.chainPromptLabel': 'Step-by-step chain — for detailed development',
        'step4.copy': 'Copy',
        'step4.copyAll': 'Copy All',
        'step4.newGame': 'Create New Game',
        
        // Toast
        'toast.copied': 'Copied!',
        
        // Recommendations
        'recommendations.groups': '{count} students → {groups} groups of {perGroup} people',
        'recommendations.pairs': '{count} students → {pairs} pairs',
        'recommendations.debates': 'In debates: {speakers} speakers + {analysts} analysts',
        'recommendations.individual': 'Individual work: each person gets their own role'
    }
};

// Export for use in app.js
window.GAME_TYPES = GAME_TYPES;
window.EDUCATIONAL_GOALS = EDUCATIONAL_GOALS;
window.WORK_FORMATS = WORK_FORMATS;
window.LEVELS = LEVELS;
window.PROMPT_TEMPLATES = PROMPT_TEMPLATES;
window.i18n = i18n;


