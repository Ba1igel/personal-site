## Exchange 1 — Planning

**Prompt (author, verbatim; the assignment PDF `Lesson 14 - Software Engineering - TSIS 01.pdf` was attached):**

> софтуар что делать как сделать и какая инфа тебе нкжна что бы сделать эту работу 
> мое имя Chinaliyev Baigel id [student ID]
> отправить надо кибоэмейлу я сам это сделаю короче это задание другого лектора азимханова а мой лектор это алдамуратов крч вот и ниче не путай еасли такое есть и еще

**Answer (AI, verbatim):**

> Я прочитал PDF и запомнил: твой лектор **Алдамуратов**, а Азимханов — автор задания. Везде, где нужно имя преподавателя, пишу Алдамуратова. Письмо на KBTU-почту отправляешь сам.
>
> ## Что нужно сдать (дедлайн: 6 декабря, 23:59, осталось 3 дня)
>
> Нужен личный сайт на казахском, русском и английском, который работает и на компьютере, и на телефоне. Хостинг — бесплатный InfinityFree с адресом вроде `[student-id].freedev.app`. К сайту прилагаются 5 файлов:
>
> | Файл | Что внутри |
> |---|---|
> | **01_Report.pdf** | Требования (минимум 8 функциональных и 6 нефункциональных), 6+ user stories с Given/When/Then, бэклог, этика и приватность, sitemap, wireframes, 2 UML-диаграммы, архитектура, таблица трассировки, 12+ тестов, доказательства запуска, рефлексия на 400–600 слов |
> | **02** | Ссылка на GitHub-репозиторий: код, README.md, AGENTS.md, исходники диаграмм, лицензия |
> | **03_AI_Evidence.pdf** | Минимум 6 диалогов с ИИ: промпт, ответ и твоя оценка. Сюда пойдёт эта сессия (Claude Code, Opus 5.5) |
> | **04_Demo.txt** | HTTPS-ссылка на сайт, хэш финального коммита, ограничения |
> | **05_presentation.pptx** | История разработки, функции, проблемы, краткое содержание отчёта |
>
> ## Кто что делает
>
> **Я:** весь код сайта (обычный HTML/CSS/JS без сборки, чтобы без проблем работал на InfinityFree), все документы, диаграммы, тесты, ревью кода, отчёт, PDF-файлы и pptx.
>
> **Ты:**
> 1. Регистрируешься на InfinityFree и загружаешь файлы через File Manager в папку `htdocs` (я дам инструкцию).
> 2. Создаёшь репозиторий на GitHub и делаешь push.
> 3. Даёшь сайт проверить одному другу. Это требование, и результат нужно записать.
> 4. Проверяешь казахский текст.
> 5. Отправляешь всё на почту.
>
> ## Какая инфа мне нужна
>
> 1. **Имя на кириллице**: как пишется по-русски и по-казахски (Шыналиев Байгел?).
> 2. **Специальность в KBTU** и курс.
> 3. **Школа**: название, город, год выпуска (только то, что не против опубликовать).
> 4. **Пройденные предметы**: только названия, без оценок.
> 5. **Хобби, достижения, внеучебная деятельность**: только реальное, выдумывать нельзя.
> 6. **Проекты**: у тебя есть LMS_System, URL_SHORTENER и MedBase. Какие можно показать и есть ли они публично на GitHub (аккаунт `Ba1igel`)?
> 7. **Планы на будущее**: учёба и карьера.
> 8. **Контакты**: что показать на сайте (GitHub, LinkedIn, Telegram, почта). Телефон и адрес публиковать нельзя.
> 9. **Фото**: ставим или нет.
> 10. **Дизайн**: тёмный или светлый, есть ли любимый цвет или сайт, который нравится.
> 11. **Для отчёта**: группа или секция и инициалы Алдамуратова.
>
> Два момента, чтобы не потерять баллы:
> - **Логин на сайте не делаем.** Он необязательный, а фейковый логин даёт 0 баллов.
> - **Чекпоинты с преподавателем не выдумываем.** Если на них не ходил, в отчёте честно опишем две итерации разработки.
>
> Сообщение обрывается на «и ещё». Что ты хотел добавить? Скинь ответы по списку и сразу начну.

**Evaluation.**
- *Good:* the AI separated what it can do from what only the student can do: create the hosting account, deploy, run the user test, check the Kazakh text, send the e-mail. That is correct, because it must not create accounts or handle passwords. It also kept the two lecturers apart as instructed, warned that a fake login gives 0 points, and said not to invent teacher checkpoints.
- *Wrong 1:* it guessed the Cyrillic spelling of the surname as "Шыналиев". The correct spelling is **Чиналиев**, given in the next prompt. Guessing personal data is risky, but here it was asked as a question, not written into the site.
- *Wrong 2:* it proposed "plain HTML/CSS/JS without a build step". After the author asked for HeroUI, this plan was replaced by Vite + React + HeroUI v3 with a build that outputs static files (DD-01, DD-03). The concern behind the first idea (static files that run on InfinityFree) stayed valid.
- *Unclear point:* the AI noticed that the message ended with "и ещё" (and also…) and asked about it instead of guessing.
