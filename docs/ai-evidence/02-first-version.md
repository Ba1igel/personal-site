## Exchange 2 — Requirements input → first usable version

**Prompt (author, verbatim):**

> Чиналиев Байгел
> Informations Systems 3 year 
> школу закончил в 24 году город тараз 48 школа имени турара рыскулова 
> что за предметы если школьные то напиши базовые и тд если универ то адс датабейсес проогра один прога два сети веб прог клауд компьтинг и тд еще веду блог лайвстайл
> кмс по стритболу двухкратный чемпион кз по стритболу пишу код на голанге 6 лет занимался баскетом 
> да пиши те кто на гитхабе 
> собираюсь строить карьеру в айти попробовать мл точнее комп вижн
> telegram Bakajanaia мой гитхаб 
> темный дизай и используй хиро юай на полный вторник с 4 до 7 вечера лекции 
> используй сваггер юай или хирро юай на свое усмотрение и что будет красивее 
> сделай все сам по братски

**Answer (AI).** The assistant did not answer with text only. It read the author's 13 public GitHub repositories (READMEs and file trees), copied the HeroUI v3 set-up from the author's previous project, then wrote the site and checked it. Its visible progress messages, verbatim:

> Пишу конфигурацию проекта и тексты сайта на трёх языках.
>
> Теперь главное: тексты на трёх языках. Сначала типы, потом английская версия.
>
> Сайт написан, проверка типов прошла. Запускаю его локально и смотрю в браузере.
>
> Сайт запустился. Делаю скриншот, чтобы проверить дизайн.
>
> Проверяю форму на казахском: пустая отправка должна показать ошибки.
>
> Валидация работает. Проверяю мобильную версию.
>
> Мобильное меню работает. Теперь серверная часть: `.htaccess` (HTTPS, роутинг, заголовки безопасности) и `contact.php`.
>
> Все 21 юнит-тест прошли. Теперь сквозные тесты в браузере (Playwright).

Result: all five pages and the 404 page in kk/ru/en, router, language switcher, contact form and `contact.php`. The type check passed on the first run. Screenshots of the first output are in the report, section 4.3.

**Evaluation.**
- *Good:* the content was built only from the author's facts and the READMEs, with no invented achievements. It decided "Swagger UI" was the wrong tool (an API documentation viewer, not a UI kit) and said why.
- *Wrong:* the first output had two defects that a passing type check did not show. **DEF-01:** form fields were invisible on the dark card. **DEF-02:** on a 375 px phone, "ENG" wrapped into "EN G". Both were found on screenshots and fixed (`variant="secondary"`; name hidden visually on small screens with `whitespace-nowrap`).
- *Lesson:* "it compiles" is not "it works". Each iteration now ends with screenshots in three languages, on desktop and mobile.
